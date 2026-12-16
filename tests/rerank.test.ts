import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/server/ai', () => ({ generateJson: vi.fn() }));
vi.mock('../src/server/ai', () => ({ generateJson: vi.fn() }));

import { generateJson } from '../src/server/ai';
import { rerank } from '../src/server/search/rerank';

const candidates = [10, 11, 12].map((order) => ({ order, title: `T${order}`, synopsis: 'Gon asks Biscuit to teach them. They begin their hard training.', kind: 'episode', score: 0.7 }));

describe('rerank', () => {
  beforeEach(() => vi.mocked(generateJson).mockReset());

  it('keeps only real candidates, once each, in model order', async () => {
    vi.mocked(generateJson).mockResolvedValue({
      ranked: [
        { order: 11, confidence: 'high', covers: 'all', alsoFits: [], quote: 'They begin their hard training.' },
        { order: 999, confidence: 'high', covers: 'all', alsoFits: [], quote: 'x' },
        { order: 11, confidence: 'low', covers: 'none', alsoFits: [], quote: 'x' },
        { order: 10, confidence: 'medium', covers: 'part', alsoFits: [], quote: 'x' },
      ],
    });
    const out = await rerank('Show', 'query', candidates);
    expect(out.map((r) => r.order)).toEqual([11, 10]);
  });

  it.each([
    ['high', 'all', [], 'high'],
    ['high', 'all', [11], 'medium'],
    ['high', 'all', [10, 999], 'high'], // itself and an episode that is not a candidate are no rivals
    ['high', 'all', undefined, 'high'],
    ['high', 'part', [], 'medium'],
    ['high', 'none', [], 'low'],
    ['high', 'unknown', [], 'low'],
    ['medium', 'all', [], 'medium'],
    ['low', 'all', [], 'low'],
    ['certain', 'all', [], 'low'],
  ])('rated %s, covering %s, with rivals %j gives %s confidence', async (confidence, covers, alsoFits, expected) => {
    vi.mocked(generateJson).mockResolvedValue({ ranked: [{ order: 10, confidence, covers, alsoFits, quote: 'x' }] });
    expect((await rerank('Show', 'q', candidates))[0].confidence).toBe(expected);
  });

  const reasonFor = async (quote: unknown) => {
    vi.mocked(generateJson).mockResolvedValue({ ranked: [{ order: 10, confidence: 'high', covers: 'all', alsoFits: [], quote }] });
    return (await rerank('Show', 'q', candidates))[0].reason;
  };

  it('keeps a quote from the synopsis, ignoring case, spacing and wrapping quote marks', async () => {
    expect(await reasonFor('“they begin  their hard training.”')).toBe('they begin  their hard training.');
  });

  it('drops text that is not in the synopsis, so the model cannot add spoilers', async () => {
    expect(await reasonFor('Biscuit, whose true form is massive.')).toBeUndefined();
    expect(await reasonFor('They begin their hard training. Her true form is massive.')).toBeUndefined();
    expect(await reasonFor(undefined)).toBeUndefined();
  });

  it('keeps an episode whose quote was left empty', async () => {
    vi.mocked(generateJson).mockResolvedValue({ ranked: [{ order: 10, confidence: 'low', covers: 'none', alsoFits: [], quote: '' }] });
    expect(await rerank('Show', 'q', candidates)).toEqual([{ order: 10, confidence: 'low', reason: undefined }]);
  });

  it('shows the model the end of a long synopsis', async () => {
    vi.mocked(generateJson).mockResolvedValue({ ranked: [] });
    const ending = 'A poison turns him into a child.';
    await rerank('Show', 'q', [{ ...candidates[0], synopsis: `${'He solves a case. '.repeat(60)}${ending}` }]);
    expect(vi.mocked(generateJson).mock.calls[0][1]).toContain(ending);
  });

  it('returns nothing when the model returns nothing', async () => {
    vi.mocked(generateJson).mockResolvedValue({} as never);
    expect(await rerank('Show', 'q', candidates)).toEqual([]);
  });
});

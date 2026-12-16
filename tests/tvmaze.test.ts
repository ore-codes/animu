import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../src/server/sources/http', () => ({ getJson: vi.fn() }));

import { getJson } from '../src/server/sources/http';
import { getEpisodes } from '../src/server/sources/tvmaze';

const episode = (name: string, airstamp: string | null, season: number, number: number, type = 'regular') => ({ name, airstamp, season, number, type, summary: null });
const numbered = async () => (await getEpisodes(1)).map((e) => [e.order, e.title]);

describe('getEpisodes', () => {
  beforeEach(() => vi.mocked(getJson).mockReset());

  it('numbers announced episodes without a date last, so the real ones keep their numbers', async () => {
    vi.mocked(getJson).mockResolvedValue([
      episode('Announced', null, 2, 2),
      episode('Third', '2001-01-01T00:00:00+00:00', 2, 1),
      episode('First', '1999-10-20T00:00:00+00:00', 1, 1),
      episode('Also announced', '', 2, 3),
      episode('Second', '1999-10-27T00:00:00+00:00', 1, 2),
    ]);
    expect(await numbered()).toEqual([[1, 'First'], [2, 'Second'], [3, 'Third'], [4, 'Announced'], [5, 'Also announced']]);
  });

  it('leaves specials out and orders same-time episodes by number', async () => {
    const airstamp = '2001-01-01T00:00:00+00:00';
    vi.mocked(getJson).mockResolvedValue([episode('B', airstamp, 1, 2), episode('Special', airstamp, 1, 0, 'insignificant_special'), episode('A', airstamp, 1, 1)]);
    expect(await numbered()).toEqual([[1, 'A'], [2, 'B']]);
  });
});

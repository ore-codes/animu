import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../src/server/sources/http', () => ({ getJson: vi.fn() }));

import { getJson } from '../src/server/sources/http';
import { getAnime, getEpisodes, searchShows } from '../src/server/sources/tvmaze';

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

describe('which shows count as anime', () => {
  const show = (over: object) => ({ id: 1, name: 'Show', premiered: '2020-01-01', language: 'English', type: 'Animation', genres: [], ...over });
  beforeEach(() => vi.mocked(getJson).mockReset());

  it.each([
    ['Japanese animation', { language: 'Japanese' }, true],
    ['animation tagged as anime in any language', { language: 'Chinese', genres: ['Anime'] }, true],
    ['a listed anime-style show', { id: 51112 }, true],
    ['any other cartoon', { genres: ['Comedy', 'Family'] }, false],
    ['a live-action show', { type: 'Scripted', language: 'Japanese', genres: ['Anime'] }, false],
  ])('%s', async (_, over, accepted) => {
    vi.mocked(getJson).mockResolvedValue(show(over));
    expect((await getAnime(1)) !== null).toBe(accepted);
  });

  it('leaves other cartoons out of search', async () => {
    vi.mocked(getJson).mockResolvedValue([{ show: show({ id: 51112, name: 'Blue Eye Samurai' }) }, { show: show({ id: 83, name: 'The Simpsons' }) }]);
    expect((await searchShows('s')).map((s) => s.title)).toEqual(['Blue Eye Samurai']);
  });
});

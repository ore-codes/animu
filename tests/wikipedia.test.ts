import { describe, expect, it } from 'vitest';
import { articleUrl } from '../src/lib/wikipedia';
import { addPlots, parsePlots } from '../src/server/sources/wikipedia';

const row = (fields: string) => `{{Episode list/sublist|Some show\n${fields}\n}}`;

describe('parsePlots', () => {
  it('reads titles and plots as plain text', () => {
    const text = `Intro {{Infobox|a=b}}
${row("| Title = [[Witchbottle (episode)|Witchbottle]]\n| OriginalAirDate = {{Start date|2017|7|7}}\n| ShortSummary = ''Lisa'' meets [[Dracula|Vlad]].<ref>{{cite web|url=x}}</ref> She is {{nowrap|not}} afraid.<!-- note -->")}
${row('| Title = No plot')}`;
    expect(parsePlots(text)).toEqual([{ title: 'Witchbottle', plot: 'Lisa meets Vlad. She is afraid.' }]);
  });

  it('skips stories in several parts, whose one plot would spoil the later parts', () => {
    expect(parsePlots(row('| NumParts = 2\n| Title_1 = End, Part 1\n| Title_2 = End, Part 2\n| ShortSummary = Everyone wins.'))).toEqual([]);
  });
});

describe('addPlots', () => {
  const ep = (title: string, synopsis = 'Short.') => ({ order: 1, title, synopsis });
  const result = (title: string, plots: { title: string; plot: string }[]) => addPlots([ep(title)], plots)[0].synopsis;

  it('matches titles despite punctuation, "Pt." and chapter names', () => {
    expect(result('The Badge and the Burden, Pt. 2', [{ title: 'The Badge and The Burden, Part 2', plot: 'Plot.' }])).toBe('Short. Plot.');
    expect(result('Book One: Water - Chapter Ten: Jet', [{ title: 'Jet', plot: 'Plot.' }])).toBe('Short. Plot.');
  });

  it('leaves an episode alone without a clear match', () => {
    expect(result("Sozin's Comet, Part 3: Into the Inferno", [{ title: "Sozin's Comet", plot: 'Plot.' }])).toBe('Short.');
    expect(result('Home', [{ title: 'Home', plot: 'A.' }, { title: 'Home', plot: 'B.' }])).toBe('Short.');
  });
});

it('credits the article of a listed show only', () => {
  expect(articleUrl(25242)).toBe('https://en.wikipedia.org/wiki/Castlevania_(TV_series)');
  expect(articleUrl(1505)).toBeNull();
});

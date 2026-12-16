import { describe, expect, it } from 'vitest';
import { withoutSearchText } from '../src/lib/analytics';

const sent = (url: string) => withoutSearchText({ type: 'pageview', url }).url;

describe('withoutSearchText', () => {
  it('never sends what the visitor typed', () => {
    expect(sent('https://www.animu.net/result/1505?q=the%20crew%20burns%20their%20ship')).toBe('https://www.animu.net/result/1505');
    expect(sent('https://www.animu.net/prepare/1505?q=secret&title=One%20Piece#find')).toBe('https://www.animu.net/prepare/1505');
  });

  it('keeps the page', () => {
    expect(sent('https://www.animu.net/shows/1505-one-piece')).toBe('https://www.animu.net/shows/1505-one-piece');
  });
});

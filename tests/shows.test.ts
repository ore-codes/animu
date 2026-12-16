import { describe, expect, it } from 'vitest';
import { idFromSlug, showPath } from '../src/lib/shows';

describe('show links', () => {
  it('puts the id first and the title in plain words', () => {
    expect(showPath({ tvmazeId: 8287, title: 'JoJo’s Bizarre Adventure' })).toBe('/shows/8287-jojos-bizarre-adventure');
    expect(showPath({ tvmazeId: 488, title: 'Naruto: Shippūden' })).toBe('/shows/488-naruto-shippuden');
    expect(showPath({ tvmazeId: 7, title: '銀魂' })).toBe('/shows/7');
  });

  it('reads the id back and rejects anything else', () => {
    expect(idFromSlug('488-naruto-shippuden')).toBe(488);
    expect(idFromSlug('488')).toBe(488);
    for (const bad of ['0', 'naruto', '488naruto', '-1', '99999999999']) expect(idFromSlug(bad)).toBeNull();
  });
});

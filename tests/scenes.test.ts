import { expect, test } from 'vitest';
import { findScene, SCENES, scenesOf } from '../src/lib/scenes';
import { slugify } from '../src/lib/shows';

test('every scene has its own address within its show', () => {
  const paths = SCENES.map((s) => `${s.tvmazeId}/${s.slug}`);
  expect(new Set(paths).size).toBe(paths.length);
  for (const s of SCENES) expect(slugify(s.slug)).toBe(s.slug);
});

test('a season label never hides a number past the count across seasons', () => {
  for (const s of SCENES) {
    const inSeason = Number(/^Season \d+, episode (\d+)$/.exec(s.season ?? 'Season 1, episode 1')?.[1]);
    expect(inSeason).toBeLessThanOrEqual(s.order);
  }
});

test('a scene is only found under its own show', () => {
  expect(findScene(1505, 'ace-dies')?.order).toBe(483);
  expect(findScene(1536, 'ace-dies')).toBeUndefined();
  expect(scenesOf(1505).every((s) => s.tvmazeId === 1505)).toBe(true);
});

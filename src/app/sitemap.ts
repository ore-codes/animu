import type { MetadataRoute } from 'next';
import { scenesOf } from '@/lib/scenes';
import { showPath } from '@/lib/shows';
import { readyShows } from '@/server/shows';

// Shows become ready at any time, and the build has no database to read.
export const dynamic = 'force-dynamic';

const ORIGIN = 'https://www.animu.net';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const shows = await readyShows();
  return [
    { url: ORIGIN },
    { url: `${ORIGIN}/shows` },
    { url: `${ORIGIN}/forgot-what-episode` },
    ...shows.flatMap((s) => [
      { url: ORIGIN + showPath(s), lastModified: s.updatedAt },
      ...scenesOf(s.tvmazeId).map((scene) => ({ url: `${ORIGIN}${showPath(s)}/${scene.slug}` })),
    ]),
  ];
}

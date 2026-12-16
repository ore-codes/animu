import type { MetadataRoute } from 'next';
import { showPath } from '@/lib/shows';
import { readyShows } from '@/server/shows';

// Shows become ready at any time, and the build has no database to read.
export const dynamic = 'force-dynamic';

const ORIGIN = 'https://www.animu.net';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const shows = await readyShows();
  return [{ url: ORIGIN }, { url: `${ORIGIN}/shows` }, ...shows.map((s) => ({ url: ORIGIN + showPath(s), lastModified: s.updatedAt }))];
}

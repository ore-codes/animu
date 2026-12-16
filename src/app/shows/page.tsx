import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer, Header } from '@/components/Logo';
import { showPath } from '@/lib/shows';
import { readyShows } from '@/server/shows';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Anime ready to search | Animu',
  description: 'Every anime Animu can search instantly. Pick one, describe the scene you remember, and find the episode you left off at.',
  alternates: { canonical: '/shows' },
};

export default async function ShowsPage() {
  const shows = await readyShows();
  return (
    <>
      <Header />
      <main className="wrap shows-page">
        <h1 className="display">Ready to search</h1>
        <p className="lede">
          We’ve already read these shows, so finding your episode is instant. Not here? <Link href="/#find">Search for any anime</Link> and we’ll read it in about a minute.
        </p>
        <ul className="show-list">
          {shows.map((s) => (
            <li key={s.tvmazeId}>
              <Link className="panel" href={showPath(s)}>
                <b>{s.title}</b>
                <span className="muted">
                  {s.year ? `${s.year} · ` : ''}
                  {s.episodeCount} episodes
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}

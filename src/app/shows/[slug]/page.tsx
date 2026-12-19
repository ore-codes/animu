import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { cache, Suspense } from 'react';
import { EpisodeMap } from '@/components/EpisodeMap';
import { Finder } from '@/components/Finder';
import { Footer, Header } from '@/components/Logo';
import { SceneList } from '@/components/SceneList';
import { WikipediaCredit } from '@/components/WikipediaCredit';
import { pageMeta } from '@/lib/meta';
import { scenesOf } from '@/lib/scenes';
import { commonTitle, englishTitle, idFromSlug, showPath } from '@/lib/shows';
import { readyShow } from '@/server/shows';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

/** Metadata and the page both need the show, so read it once per request. */
const load = cache(async (slug: string) => {
  const id = idFromSlug(slug);
  const show = id && (await readyShow(id));
  if (!show) notFound();
  return show;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const show = await load((await params).slug);
  return pageMeta({
    title: `What ${commonTitle(show)} episode was I on?`,
    description: `Forgot where you left off in ${commonTitle(show)}, or which episode something happened in? Describe the scene and Animu finds the episode, with no spoilers past it.`,
    path: showPath(show),
  });
}

export default async function ShowPage({ params }: Props) {
  const { slug } = await params;
  const show = await load(slug);
  if (`/shows/${slug}` !== showPath(show)) permanentRedirect(showPath(show));

  return (
    <>
      <Header />
      <main>
        <div className="wrap hero show-hero">
          <p className="kicker note">どこまで見た？</p>
          <h1 className="display">
            What <span className="mark">{commonTitle(show)}</span> episode was I on?
          </h1>
          <p className="lede">
            Describe the last scene you remember. We’ll look through {show.episodeCount} episodes{show.year ? ` of the ${show.year} series` : ''} and find the one you left off at, or the one where it happened, and we’ll never show you anything past it.
          </p>
          <Suspense fallback={<div className="panel panel-pop finder" style={{ minHeight: 360 }} />}>
            <Finder show={{ tvmazeId: show.tvmazeId, title: show.title, englishTitle: englishTitle(show.tvmazeId), year: show.year, status: 'ready', episodeCount: show.episodeCount }} />
          </Suspense>
          <EpisodeMap tvmazeId={show.tvmazeId} title={commonTitle(show)} />
          <SceneList show={show} scenes={scenesOf(show.tvmazeId)} />
          <WikipediaCredit tvmazeId={show.tvmazeId} />
        </div>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { cache, Suspense } from 'react';
import { EpisodeMap } from '@/components/EpisodeMap';
import { Finder } from '@/components/Finder';
import { Footer, Header } from '@/components/Logo';
import { idFromSlug, showPath } from '@/lib/shows';
import { readyShow } from '@/server/shows';

export const dynamic = 'force-dynamic';

const shareAlt = 'Animu: Where did you leave off? Describe the scene, get the episode, no spoilers.';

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
  const title = `What ${show.title} episode was I on?`;
  const description = `Describe a ${show.title} scene you half remember and Animu finds the episode, with no spoilers past it.`;
  // A page's own openGraph replaces the site's, image included, so name the image again.
  return {
    title: `${title} | Animu`,
    description,
    alternates: { canonical: showPath(show) },
    openGraph: { type: 'website', siteName: 'Animu', title, description, url: showPath(show), images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: shareAlt }] },
    twitter: { card: 'summary_large_image', title, description },
  };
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
            What <span className="mark">{show.title}</span> episode was I on?
          </h1>
          <p className="lede">
            Describe the last scene you remember. We’ll look through {show.episodeCount} episodes{show.year ? ` of the ${show.year} series` : ''} and find the one you left off at, and we’ll never show you anything past it.
          </p>
          <Suspense fallback={<div className="panel panel-pop finder" style={{ minHeight: 360 }} />}>
            <Finder show={{ tvmazeId: show.tvmazeId, title: show.title, year: show.year, status: 'ready', episodeCount: show.episodeCount }} />
          </Suspense>
          <EpisodeMap tvmazeId={show.tvmazeId} title={show.title} />
        </div>
      </main>
      <Footer />
    </>
  );
}

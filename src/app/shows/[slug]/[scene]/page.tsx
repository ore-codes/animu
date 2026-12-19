import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { cache, Suspense } from 'react';
import { EpisodeMap } from '@/components/EpisodeMap';
import { Finder } from '@/components/Finder';
import { Footer, Header, Ribbon } from '@/components/Logo';
import { SceneList } from '@/components/SceneList';
import { pageMeta } from '@/lib/meta';
import { findScene, scenesOf } from '@/lib/scenes';
import { commonTitle, englishTitle, idFromSlug, showPath } from '@/lib/shows';
import { episodeTitle, readyShow } from '@/server/shows';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string; scene: string }> };

/** Metadata and the page both need this, so read it once per request. */
const load = cache(async (slug: string, sceneSlug: string) => {
  const id = idFromSlug(slug);
  const scene = id && findScene(id, sceneSlug);
  if (!scene) notFound();
  const [show, title] = await Promise.all([readyShow(id), episodeTitle(id, scene.order)]);
  if (!show || !title) notFound();
  return { show, scene, title, path: `${showPath(show)}/${scene.slug}` };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, scene: sceneSlug } = await params;
  const { show, scene, path } = await load(slug, sceneSlug);
  return pageMeta({
    title: `What episode ${scene.asks} in ${commonTitle(show)}?`,
    description: `${commonTitle(show)} episode ${scene.order}${scene.season ? ` (${scene.season.toLowerCase()})` : ''}. ${scene.answer}`,
    shareDescription: `Find the episode of any ${commonTitle(show)} scene you half remember.`,
    path,
  });
}

export default async function ScenePage({ params }: Props) {
  const { slug, scene: sceneSlug } = await params;
  const { show, scene, title, path } = await load(slug, sceneSlug);
  if (`/shows/${slug}/${sceneSlug}` !== path) permanentRedirect(path);

  return (
    <>
      <Header />
      <main>
        <div className="wrap hero show-hero">
          <h1 className="display">
            What episode {scene.asks} in <span className="mark">{commonTitle(show)}</span>?
          </h1>
          <div className="panel panel-pop best answer">
            <div className="best-head">
              <Ribbon order={scene.order} small />
              <div>
                <div className="eyebrow">{scene.season ?? commonTitle(show)}</div>
                <h2 className="display">Episode {scene.order}</h2>
                <div className="best-title">{title}</div>
              </div>
            </div>
            <p className="best-synopsis">{scene.answer}</p>
            {scene.season && <p className="small">Episode {scene.order} counts every season in one list.</p>}
          </div>
          <EpisodeMap tvmazeId={show.tvmazeId} title={commonTitle(show)} at={scene.order} atLabel="This scene" compact />

          <section className="scene-more" aria-labelledby="more-title">
            <h2 id="more-title" className="display">
              Thinking of another scene?
            </h2>
            <p className="lede">Describe it and we’ll find the episode, or the one you left off at.</p>
            <Suspense fallback={<div className="panel panel-pop finder" style={{ minHeight: 360 }} />}>
              <Finder show={{ tvmazeId: show.tvmazeId, title: show.title, englishTitle: englishTitle(show.tvmazeId), year: show.year, status: 'ready', episodeCount: show.episodeCount }} />
            </Suspense>
          </section>
          <SceneList show={show} scenes={scenesOf(show.tvmazeId).filter((s) => s !== scene)} />
        </div>
      </main>
      <Footer />
    </>
  );
}

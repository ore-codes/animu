import Link from 'next/link';
import { Suspense } from 'react';
import { Finder } from '@/components/Finder';
import { Footer, Header } from '@/components/Logo';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta({
  title: 'Forgot what episode you were on? How to find it',
  description: 'Find the anime episode you left off at. Describe the last scene you remember, or check the watch history of the service you used.',
  path: '/forgot-what-episode',
});

export default function ForgotPage() {
  return (
    <>
      <Header />
      <main>
        <div className="wrap hero show-hero">
          <h1 className="display">Forgot what episode you were on?</h1>
          <p className="lede">Describe the last scene you remember and Animu finds the anime episode you left off at, without spoiling what comes next.</p>
          <Suspense fallback={<div className="panel panel-pop finder" style={{ minHeight: 360 }} />}>
            <Finder />
          </Suspense>

          <section className="guide" aria-labelledby="other-title">
            <h2 id="other-title" className="display">
              Other ways to find your episode
            </h2>
            <h3>Check your watch history</h3>
            <p>
              If you still have the account you watched on, look there first. On Netflix, open your account page in a browser, pick your profile and open its{' '}
              <a href="https://help.netflix.com/en/node/101917">watch history</a>. Other services often keep a history or a “continue watching” row.
            </p>
            <h3>Remember the scene, not the number</h3>
            <p>
              Watched it somewhere else, or years ago? Pick the last thing you are sure you saw: a fight, a new character, someone leaving. One clear detail works better than a summary of the whole story.
            </p>
            <h3>Know the scene, but not the episode?</h3>
            <p>
              That works too. <Link href="/shows">Pick your show</Link> and describe what happened to see which episode it was in.
            </p>
            <h3>Save your place this time</h3>
            <p>When you find it, bookmark the episode on Animu. It stays in your browser, with no account.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

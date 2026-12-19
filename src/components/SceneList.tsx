import Link from 'next/link';
import type { Scene } from '@/lib/scenes';
import { commonTitle, showPath } from '@/lib/shows';

/** Closed until asked for, because the questions themselves give away what happens. */
export function SceneList({ show, scenes }: { show: { tvmazeId: number; title: string }; scenes: Scene[] }) {
  if (scenes.length === 0) return null;
  return (
    <details className="panel scenes">
      <summary>Famous {commonTitle(show)} scenes and their episodes (spoilers)</summary>
      <ul>
        {scenes.map((s) => (
          <li key={s.slug}>
            <Link href={`${showPath(show)}/${s.slug}`}>What episode {s.asks}?</Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

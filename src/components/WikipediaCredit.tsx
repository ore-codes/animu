import { articleUrl } from '@/lib/wikipedia';

export function WikipediaCredit({ tvmazeId }: { tvmazeId: number }) {
  const url = articleUrl(tvmazeId);
  if (!url) return null;
  return (
    <p className="small muted">
      Episode summaries include text from <a href={url}>Wikipedia</a>, shortened or reworded in places, under{' '}
      <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
    </p>
  );
}

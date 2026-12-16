import { pageview, type BeforeSendEvent } from '@vercel/analytics';

/** Result and prepare links hold what the visitor typed, so only the bare page address may leave the browser. */
export function withoutSearchText<T extends BeforeSendEvent>(event: T): T {
  const { origin, pathname } = new URL(event.url);
  return { ...event, url: origin + pathname };
}

/** Counted as a view of a page that does not exist, because custom events need a paid Vercel plan. */
export function countBookmark(tvmazeId: number) {
  pageview({ route: '/bookmarked/[tvmazeId]', path: `/bookmarked/${tvmazeId}` });
}

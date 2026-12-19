/** Plain ASCII words for a URL: "JoJo's Bizarre Adventure" becomes "jojos-bizarre-adventure". */
export function slugify(title: string): string {
  return title
    .normalize('NFKD')
    .replace(/[̀-ͯ'’]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** The id leads, so a link keeps working when a title changes. */
export function showPath(show: { tvmazeId: number; title: string }): string {
  const words = slugify(show.title);
  return `/shows/${show.tvmazeId}${words ? `-${words}` : ''}`;
}

/** Shows listed under a Japanese title that English speakers know by another name. */
const ENGLISH_TITLES: Record<number, string> = { 6605: 'Your Lie in April' };

/** The name to use in headings and search results. Links keep the listed title, so they never change. */
export function commonTitle(show: { tvmazeId: number; title: string }): string {
  return ENGLISH_TITLES[show.tvmazeId] ?? show.title;
}

/** For the finder, which shows both names when there is an English one. */
export function englishTitle(tvmazeId: number): string | undefined {
  return ENGLISH_TITLES[tvmazeId];
}

export function idFromSlug(slug: string): number | null {
  const id = Number(/^(\d{1,9})(?:-|$)/.exec(slug)?.[1]);
  return id > 0 ? id : null;
}

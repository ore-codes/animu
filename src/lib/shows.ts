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

export function idFromSlug(slug: string): number | null {
  const id = Number(/^(\d{1,9})(?:-|$)/.exec(slug)?.[1]);
  return id > 0 ? id : null;
}

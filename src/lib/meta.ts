import type { Metadata } from 'next';

const shareAlt = 'Animu: Where did you leave off? Describe the scene, get the episode, no spoilers.';

/** Titles and link previews for one page. `shareDescription` is for text that must not spoil anything in a chat. */
export function pageMeta({ title, description, shareDescription = description, path }: { title: string; description: string; shareDescription?: string; path: string }): Metadata {
  return {
    title: `${title} | Animu`,
    description,
    alternates: { canonical: path },
    // A page's own openGraph replaces the site's, image included, so name the image again.
    openGraph: { type: 'website', siteName: 'Animu', title, description: shareDescription, url: path, images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: shareAlt }] },
    twitter: { card: 'summary_large_image', title, description: shareDescription },
  };
}

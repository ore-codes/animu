/**
 * Shows whose TVmaze summaries are too short to search well, and the Wikipedia articles that tell each episode in full.
 * `episodes` lists the pages that hold the episode tables, when `article` only includes them from elsewhere.
 */
const ARTICLES: Record<number, { article: string; episodes?: string[] }> = {
  51112: { article: 'Blue Eye Samurai' },
  25242: { article: 'Castlevania (TV series)' },
  62483: { article: 'Castlevania: Nocturne' },
  555: {
    article: 'List of Avatar: The Last Airbender episodes',
    episodes: ['Avatar: The Last Airbender season 1', 'Avatar: The Last Airbender season 2', 'Avatar: The Last Airbender season 3'],
  },
  178: {
    article: 'List of The Legend of Korra episodes',
    episodes: ['The Legend of Korra season 1', 'The Legend of Korra season 2', 'The Legend of Korra season 3', 'The Legend of Korra season 4'],
  },
  55138: { article: 'Arcane (TV series)' },
  4091: { article: 'List of RWBY episodes' },
};

export function episodePages(tvmazeId: number): string[] {
  const a = ARTICLES[tvmazeId];
  return a ? (a.episodes ?? [a.article]) : [];
}

/** Where to send readers for credit, which Wikipedia's licence asks for. */
export function articleUrl(tvmazeId: number): string | null {
  const a = ARTICLES[tvmazeId];
  return a ? `https://en.wikipedia.org/wiki/${encodeURIComponent(a.article.replaceAll(' ', '_'))}` : null;
}

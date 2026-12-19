import { episodePages } from '@/lib/wikipedia';
import { stripHtml } from '../ingest/text';
import { getJson } from './http';
import type { RawEpisode } from './types';

const API = 'https://en.wikipedia.org/w/api.php';
const HEADERS = { 'User-Agent': 'anime-episode-finder/1.0' };

type Pages = { query?: { pages?: { revisions?: { slots: { main: { content: string } } }[] }[] } };
export type Plot = { title: string; plot: string };

/** Splits on `|` outside nested templates and links. */
function splitFields(body: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < body.length; i++) {
    const two = body.slice(i, i + 2);
    if (two === '{{' || two === '[[') (depth++, i++);
    else if (two === '}}' || two === ']]') (depth--, i++);
    else if (body[i] === '|' && depth === 0) {
      parts.push(body.slice(start, i));
      start = i + 1;
    }
  }
  return [...parts, body.slice(start)];
}

/** The inside of every `{{Episode list ...}}` template. */
function episodeTemplates(wikitext: string): string[] {
  const out: string[] = [];
  for (const m of wikitext.matchAll(/\{\{\s*episode list/gi)) {
    let depth = 0;
    for (let i = m.index; i < wikitext.length; i++) {
      const two = wikitext.slice(i, i + 2);
      if (two === '{{') (depth++, i++);
      else if (two === '}}') {
        depth--;
        i++;
        if (depth === 0) {
          out.push(wikitext.slice(m.index + 2, i - 1));
          break;
        }
      }
    }
  }
  return out;
}

function plainText(wikitext: string): string {
  let s = wikitext
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<ref[^>]*\/>/gi, '')
    .replace(/<ref[\s\S]*?<\/ref>/gi, '')
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
    .replace(/'{2,}/g, '');
  for (let before = ''; before !== s; ) {
    before = s;
    s = s.replace(/\{\{[^{}]*\}\}/g, '');
  }
  return stripHtml(s.replace(/&nbsp;/g, ' '));
}

/**
 * Episodes that have a title and a plot of their own. A story in several parts shares one plot under numbered titles.
 * Those rows have no plain Title and are left out, since the plot would give away the later parts.
 */
export function parsePlots(wikitext: string): Plot[] {
  return episodeTemplates(wikitext).flatMap((t) => {
    const fields = new Map(
      splitFields(t)
        .slice(1)
        .filter((p) => p.includes('='))
        .map((p) => [p.slice(0, p.indexOf('=')).trim(), p.slice(p.indexOf('=') + 1).trim()] as const),
    );
    const title = plainText(fields.get('Title') ?? '');
    const plot = plainText(fields.get('ShortSummary') ?? '');
    return title && plot && !fields.has('NumParts') ? [{ title, plot }] : [];
  });
}

/** Empty for shows without a chosen article. */
export async function getPlots(tvmazeId: number): Promise<Plot[]> {
  const pages = episodePages(tvmazeId);
  if (pages.length === 0) return [];
  const params = new URLSearchParams({
    action: 'query',
    prop: 'revisions',
    rvprop: 'content',
    rvslots: 'main',
    redirects: '1',
    format: 'json',
    formatversion: '2',
    titles: pages.join('|'),
  });
  const res = await getJson<Pages>(`${API}?${params}`, HEADERS);
  return (res.query?.pages ?? []).flatMap((p) => parsePlots(p.revisions?.[0]?.slots.main.content ?? ''));
}

const key = (title: string) =>
  title
    .toLowerCase()
    .replace(/\bpt\b/g, 'part')
    .replaceAll('&', 'and')
    .replace(/[^\p{L}\p{N}]/gu, '');

/**
 * Adds each plot after the episode's own summary. Numbers differ between the sites, so episodes are matched by title only.
 * TVmaze may put the book or chapter first ("Book One: Water - Chapter Ten: Jet"), so the end of its title is tried too.
 */
export function addPlots(episodes: RawEpisode[], plots: Plot[]): RawEpisode[] {
  const byTitle = new Map<string, string | null>();
  // Two episodes with one title cannot be told apart, so neither gets a plot.
  for (const p of plots) byTitle.set(key(p.title), byTitle.has(key(p.title)) ? null : p.plot);

  return episodes.map((e) => {
    const parts = e.title.split(': ');
    const plot = parts.map((_, i) => byTitle.get(key(parts.slice(i).join(': ')))).find(Boolean);
    return plot ? { ...e, synopsis: `${e.synopsis} ${plot}`.trim() } : e;
  });
}

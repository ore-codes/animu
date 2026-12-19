import { sql } from '@/lib/db';

export type ReadyShow = { tvmazeId: number; title: string; year: number | null; episodeCount: number; updatedAt: Date };

const columns = () => sql()`tvmaze_id as "tvmazeId", title, year, episode_count as "episodeCount", updated_at as "updatedAt"`;

/** Shows people can search right now, by title. */
export async function readyShows(): Promise<ReadyShow[]> {
  return sql()<ReadyShow[]>`select ${columns()} from franchise where status = 'ready' order by lower(title), year`;
}

export async function readyShow(tvmazeId: number): Promise<ReadyShow | null> {
  const [row] = await sql()<ReadyShow[]>`select ${columns()} from franchise where status = 'ready' and tvmaze_id = ${tvmazeId}`;
  return row ?? null;
}

export async function episodeTitle(tvmazeId: number, order: number): Promise<string | null> {
  const [row] = await sql()<{ title: string }[]>`
    select e.title from episode e join franchise f on f.id = e.franchise_id
    where f.tvmaze_id = ${tvmazeId} and e.global_order = ${order}`;
  return row?.title ?? null;
}

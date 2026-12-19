import { firstSentences } from '@/server/ingest/text';

/** Anything longer pushes the bookmark button off a phone screen. */
const LONG = 600;

/** A long synopsis tells the whole episode, so only its opening shows until asked for. */
export function Synopsis({ text }: { text: string }) {
  const opening = text.length > LONG ? firstSentences(text, 2) : text;
  const rest = text.slice(opening.length).trim();
  return (
    <div>
      <p className="best-synopsis">{opening}</p>
      {rest && (
        <details className="synopsis-more">
          <summary>Read the whole episode</summary>
          <p className="best-synopsis">{rest}</p>
        </details>
      )}
    </div>
  );
}

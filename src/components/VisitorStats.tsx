'use client';

import { Analytics } from '@vercel/analytics/next';
import { withoutSearchText } from '@/lib/analytics';

/** Cookie-free visit counts. A client component because the filter is a function, which a server layout cannot pass on. */
export function VisitorStats() {
  return <Analytics beforeSend={withoutSearchText} />;
}

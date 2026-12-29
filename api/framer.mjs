// Serves the published Framer site on our own domain.
// Runs only for paths that have no matching static file in this repo (see vercel.json).
const FRAMER = 'https://radhikaselement.framer.website';
const SITE = 'https://www.radhikaatolia.website';

export async function GET(request) {
  const path = new URL(request.url).searchParams.get('path') ?? '';
  let upstream;
  try {
    upstream = await fetch(new URL(`${FRAMER}/${path}`), { signal: AbortSignal.timeout(15000) });
  } catch {
    return new Response('Site temporarily unavailable, please refresh.', { status: 502 });
  }

  const type = upstream.headers.get('content-type') ?? 'text/html';
  const headers = {
    'content-type': type,
    // Framer edits appear within about a minute; the last good copy covers short outages.
    'cache-control': upstream.ok
      ? 'public, max-age=0, s-maxage=60, stale-while-revalidate=86400, stale-if-error=86400'
      : 'no-store',
  };
  if (!/text|xml|json/.test(type)) return new Response(upstream.body, { status: upstream.status, headers });

  // Point canonical, og:url and sitemap entries at our domain instead of framer.website.
  const body = (await upstream.text()).replaceAll(FRAMER, SITE);
  return new Response(body, { status: upstream.status, headers });
}

export const HEAD = GET;

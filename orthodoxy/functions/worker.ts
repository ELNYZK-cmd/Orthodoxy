export interface Env {
  ASSETS: Fetcher;
  SUPABASE_URL: string;
  SUPABASE_ANON_KEY: string;
  // سر: يُضاف بـ wrangler secret put ولا يصل إلى المتصفح أبدًا.
  SUPABASE_SERVICE_ROLE_KEY?: string;
}

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...SECURITY_HEADERS },
  });
}

export function handleApi(url: URL, env: Env): Response | null {
  if (url.pathname === '/api/health') {
    return json({ ok: true, service: 'orthodoxy', supabaseConfigured: Boolean(env.SUPABASE_URL && env.SUPABASE_ANON_KEY) });
  }
  if (url.pathname.startsWith('/api/')) {
    return json({ error: 'not_found' }, 404);
  }
  return null;
}

const KATAMEROS_DATE = /^\/api\/katameros\/(\d{2}-\d{2}-\d{4})$/;

/** وسيط لقراءات القطمارس: عربي فان دايك فقط، مع تخزين مؤقت 6 ساعات. */
export async function handleKatameros(url: URL, ctx?: { waitUntil(p: Promise<unknown>): void }): Promise<Response | null> {
  const m = KATAMEROS_DATE.exec(url.pathname);
  if (!m) return null;
  const upstream = `https://api.katameros.app/readings/gregorian/${m[1]}?languageId=3&bibleId=11`;
  const cache = typeof caches !== 'undefined' ? (caches as unknown as { default: Cache }).default : null;
  const key = new Request(upstream);
  const hit = cache ? await cache.match(key) : null;
  if (hit) return hit;
  try {
    const r = await fetch(upstream, { headers: { accept: 'application/json' } });
    if (!r.ok) return json({ error: 'upstream', status: r.status }, 502);
    const res = new Response(r.body, {
      status: 200,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=21600', ...SECURITY_HEADERS },
    });
    if (cache) ctx?.waitUntil(cache.put(key, res.clone()));
    return res;
  } catch {
    return json({ error: 'upstream_unreachable' }, 502);
  }
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    const kat = await handleKatameros(url, ctx);
    if (kat) return kat;

    const api = handleApi(url, env);
    if (api) return api;

    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) out.headers.set(k, v);
    return out;
  },
} satisfies ExportedHandler<Env>;

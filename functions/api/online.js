// Cloudflare Pages Function: GET /api/online
// Отдаёт текущий онлайн ROB RUN в Steam. Кэш 2 минуты, чтобы не долбить Steam API.
const APP_ID = 4262460; // ROB RUN (Steam App ID, см. src/site.config.ts)

export async function onRequestGet(context) {
  const cache = caches.default;
  const cacheKey = new Request(new URL('/api/online', context.request.url).toString(), { method: 'GET' });

  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  let count = null;
  try {
    const r = await fetch(
      `https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=${APP_ID}`,
      { cf: { cacheTtl: 60 } },
    );
    if (r.ok) {
      const j = await r.json();
      if (j && j.response && typeof j.response.player_count === 'number') count = j.response.player_count;
    }
  } catch (_) {
    // Steam недоступен — отдадим null, на сайте счётчик просто не покажется
  }

  const res = new Response(JSON.stringify({ count, at: Date.now() }), {
    status: count === null ? 502 : 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=120',
    },
  });
  if (count !== null) context.waitUntil(cache.put(cacheKey, res.clone()));
  return res;
}

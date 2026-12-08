// Worker Rubino Rosso: serve le pagine (cartella /public) e gestisce /api/menu e /api/save.
// Le variabili SUPABASE_URL, SUPABASE_SERVICE_KEY, ADMIN_PIN si impostano in Cloudflare (Settings → Variables).

function json(o, s) {
  return new Response(JSON.stringify(o), {
    status: s || 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
function checkPin(request, env) {
  const h = request.headers.get('x-admin-pin');
  const q = new URL(request.url).searchParams.get('pin');
  const pin = h || q || '';
  return env.ADMIN_PIN && pin === String(env.ADMIN_PIN);
}

async function apiMenu(env) {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_KEY) return json({ error: 'config' }, 500);
  const url = env.SUPABASE_URL.replace(/\/+$/, '') + '/rest/v1/rubino_menu?id=eq.menu&select=data';
  try {
    const r = await fetch(url, { headers: { apikey: env.SUPABASE_SERVICE_KEY, Authorization: 'Bearer ' + env.SUPABASE_SERVICE_KEY } });
    if (!r.ok) return json({ error: 'db', status: r.status }, 502);
    const rows = await r.json();
    const data = (rows && rows[0] && rows[0].data) ? rows[0].data : {};
    return json(data);
  } catch (e) { return json({ error: 'fetch', detail: String(e) }, 502); }
}

async function apiSave(request, env) {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_KEY) return json({ error: 'config' }, 500);
  if (!checkPin(request, env)) return json({ error: 'PIN errato' }, 401);
  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'json' }, 400); }
  if (!body || typeof body !== 'object') return json({ error: 'dati mancanti' }, 400);
  const url = env.SUPABASE_URL.replace(/\/+$/, '') + '/rest/v1/rubino_menu?id=eq.menu';
  try {
    const r = await fetch(url, {
      method: 'PATCH',
      headers: {
        apikey: env.SUPABASE_SERVICE_KEY,
        Authorization: 'Bearer ' + env.SUPABASE_SERVICE_KEY,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({ data: body, updated_at: new Date().toISOString() }),
    });
    if (!r.ok) { const t = await r.text(); return json({ error: 'db', status: r.status, detail: t }, 502); }
    return json({ ok: true });
  } catch (e) { return json({ error: 'fetch', detail: String(e) }, 502); }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (p === '/api/menu' && request.method === 'GET') return apiMenu(env);
    if (p === '/api/save' && request.method === 'GET') return checkPin(request, env) ? json({ ok: true }) : json({ ok: false }, 401);
    if (p === '/api/save' && request.method === 'POST') return apiSave(request, env);
    // tutto il resto: file statici dalla cartella /public
    return env.ASSETS.fetch(request);
  },
};

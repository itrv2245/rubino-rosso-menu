// POST /api/save  —  scrive il menu (solo con PIN giusto)
// GET  /api/save?pin=...  —  verifica il PIN (per il login del pannello)
function json(o, s) {
  return new Response(JSON.stringify(o), {
    status: s || 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
function checkPin(request, env) {
  const h = request.headers.get('x-admin-pin');
  const q = new URL(request.url).searchParams.get('pin');
  const pin = (h || q || '');
  return env.ADMIN_PIN && pin === String(env.ADMIN_PIN);
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!checkPin(request, env)) return json({ ok: false }, 401);
  return json({ ok: true });
}

export async function onRequestPost(context) {
  const { request, env } = context;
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
  } catch (e) {
    return json({ error: 'fetch', detail: String(e) }, 502);
  }
}

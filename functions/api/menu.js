// GET /api/menu  —  legge il menu dal database Supabase (lettura pubblica)
function json(o, s) {
  return new Response(JSON.stringify(o), {
    status: s || 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

export async function onRequestGet(context) {
  const env = context.env;
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_KEY) return json({ error: 'config' }, 500);
  const url = env.SUPABASE_URL.replace(/\/+$/, '') + '/rest/v1/rubino_menu?id=eq.menu&select=data';
  try {
    const r = await fetch(url, {
      headers: { apikey: env.SUPABASE_SERVICE_KEY, Authorization: 'Bearer ' + env.SUPABASE_SERVICE_KEY },
    });
    if (!r.ok) return json({ error: 'db', status: r.status }, 502);
    const rows = await r.json();
    const data = (rows && rows[0] && rows[0].data) ? rows[0].data : {};
    return json(data);
  } catch (e) {
    return json({ error: 'fetch', detail: String(e) }, 502);
  }
}

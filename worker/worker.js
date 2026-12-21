/* =====================================================================
   Hello Bai — shared like counter
   A Cloudflare Worker backed by one Durable Object.

   GET  /   → { "count": 1234 }
   POST /   → { "n": 3 }  (optional, 1–20)  → { "count": 1237 }

   The Durable Object is what makes the count correct: every request for
   this counter is routed to the same single instance and handled one at
   a time, so two people liking simultaneously cannot overwrite each
   other. (A plain KV read-modify-write would silently drop one of them.)

   Deploy: see README.md → "A real, shared like counter".
   ===================================================================== */

/* Only these origins may call the counter. Add your custom domain here
   if you ever point one at the site. */
const ALLOWED_ORIGINS = [
  'https://hanyuum.github.io',   /* the site lives at hanyuum.github.io/hanyubai.github.io/ */
  'http://localhost:8000',
  'http://127.0.0.1:8000'
];

const MAX_PER_REQUEST = 20;   /* a single POST can add at most this many */

function corsHeaders(origin) {
  const ok = ALLOWED_ORIGINS.includes(origin);
  return {
    'Access-Control-Allow-Origin': ok ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400'
  };
}

function json(body, origin, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      ...corsHeaders(origin)
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (request.method !== 'GET' && request.method !== 'POST') {
      return json({ error: 'method not allowed' }, origin, 405);
    }

    /* Reject writes from origins that are not the site. (Reads stay open —
       the number is public anyway.) */
    if (request.method === 'POST' && !ALLOWED_ORIGINS.includes(origin)) {
      return json({ error: 'forbidden origin' }, origin, 403);
    }

    let n = 0;
    if (request.method === 'POST') {
      let body = {};
      try { body = await request.json(); } catch (e) { body = {}; }
      n = parseInt(body.n, 10);
      if (!Number.isFinite(n) || n < 1) n = 1;
      if (n > MAX_PER_REQUEST) n = MAX_PER_REQUEST;
    }

    /* One counter, one Durable Object instance, serialised access. */
    const id = env.COUNTER.idFromName('hellobai');
    const stub = env.COUNTER.get(id);
    const res = await stub.fetch('https://counter/' + (n ? 'add?n=' + n : 'get'));
    const count = parseInt(await res.text(), 10) || 0;

    return json({ count }, origin);
  }
};

export class Counter {
  constructor(state) {
    this.state = state;
  }

  async fetch(request) {
    const url = new URL(request.url);
    let count = (await this.state.storage.get('count')) || 0;

    if (url.pathname === '/add') {
      const n = parseInt(url.searchParams.get('n'), 10) || 1;
      count += n;
      await this.state.storage.put('count', count);
    }

    return new Response(String(count));
  }
}

const V = '1.2';
const F = {"fonts/LICENSE": [4377, "d0dbf6e88c"], "fonts/barlow-latin-400-normal.woff2": [22096, "1f7a78a811"], "fonts/barlow-latin-500-normal.woff2": [21796, "4d4b532c7c"], "fonts/barlow-latin-600-normal.woff2": [22724, "e9d3da9ae5"], "fonts/barlow-latin-700-normal.woff2": [22704, "6f2f779afe"], "fonts/barlow-semi-condensed-latin-500-normal.woff2": [22356, "10587fd023"], "fonts/barlow-semi-condensed-latin-600-normal.woff2": [23000, "fe00be41fa"], "fonts/fonts.css": [792, "5429426acd"], "icon-180.png": [4348, "6b0dbab71d"], "icon-192.png": [4557, "a3351dc4a3"], "icon-512.png": [9366, "f85a18bfec"], "./": [63061, "c3a6d8ba0e"], "manifest.webmanifest": [522, "48c7a99aa9"], "pwa.js": [10851, "1672579b95"]};
const P = 'dev-table@', C = P + V, IX = '__files';
const tell = async p => { for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage({ pwa: p }); };
async function fill() {
  const c = await caches.open(C), have = {}; // unchanged files are kept from the earlier version
  for (const k of await caches.keys()) if (k.startsWith(P) && k !== C) { const o = await caches.open(k), ix = await o.match(IX); if (ix) for (const [u, [, h]] of Object.entries(await ix.json())) have[u + h] = o; }
  const need = []; for (const u in F) { const o = have[u + F[u][1]], r = o && await o.match(u); if (r) await c.put(u, r); else need.push(u); }
  const all = need.reduce((n, u) => n + F[u][0], 0) || 1; let got = 0, last = -1;
  const step = n => { got += n; const p = Math.min(99, Math.floor(got / all * 100)); if (p !== last) { last = p; tell(p); } };
  tell(0);
  for (const u of need) { const r = await fetch(new Request(u, { cache: 'reload' })); if (!r.ok) throw new Error(u);
    const rd = r.body.getReader(), parts = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; step(value.length); } step(F[u][0] - n);
    await c.put(u, new Response(new Blob(parts), { headers: { 'Content-Type': r.headers.get('Content-Type') || '' } })); }
  await c.put(IX, new Response(JSON.stringify(F))); await tell(100);
}
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(fill()); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(P) && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(C).then(async c => await c.match(r, { ignoreSearch: true }) || (r.mode === 'navigate' && await c.match('./')) || fetch(r))); });

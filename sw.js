// 삼국지택틱스 - 오프라인 보관 (tools/build.py 가 만들어요. 직접 고치지 마세요)
// 게임 파일을 휴대폰에 보관해 두고, 인터넷이 없어도 홈 화면 아이콘으로 실행되게 해요.
// 새 완성본을 올리면 이 파일의 VERSION 이 바뀌고, 다음에 열 때 새 파일로 바뀌어요.
const VERSION = '213aced4178e1b82';
const PREFIX = 'samguk-tactics:' + self.registration.scope + ':';
const CACHE = PREFIX + VERSION;
const PAGE = 'index.html';
const FILES = ["manifest.webmanifest", "icons/apple-touch-icon.png", "icons/favicon-64.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "assets/processed/audio/bgm/\ub2e4\uac00\uc624\ub294 \uadf8\ub9bc\uc790.m4a", "assets/processed/audio/bgm/\ub2ec\ube5b \uc544\ub798 \uad70\ub9c9.m4a", "assets/processed/audio/bgm/\ub3c4\uc6d0\uc758 \ub9f9\uc138.m4a", "assets/processed/audio/bgm/\ub9c8\uc744\uc758 \uc544\uce68.m4a", "assets/processed/audio/bgm/\uc2b9\uc804\ubcf4.m4a", "assets/processed/audio/bgm/\uc774\ubcc4\uc758 \uac15.m4a", "assets/processed/audio/bgm/\uc7a5\ud310\ud30c \ub3cc\ud30c.m4a", "assets/processed/audio/bgm/\uc801\ubcbd\uc758 \ubd88\uae38.m4a", "assets/processed/audio/bgm/\ucc9c\ud558\ubb34\uc30d.m4a", "assets/processed/audio/bgm/\ucd9c\uc9c4.m4a", "assets/processed/audio/bgm/\ud328\ud1f4.m4a", "assets/processed/audio/bgm/\ud55c\uc911\uc655.m4a", "assets/processed/audio/bgm/\ubcc4\uc774 \uc9c0\ub2e4.m4a", "assets/processed/audio/bgm/\uae30\uc0b0\uc758 \ubc14\ub78c.m4a", "assets/processed/audio/bgm/\ub0a8\ub9cc\uc758 \ubd81\uc18c\ub9ac.m4a", "assets/processed/audio/bgm/\ub9e5\uc131\uc758 \ub208\ubcf4\ub77c.m4a", "assets/processed/audio/bgm/\ubc31\uc81c\uc131\uc758 \ub2ec.m4a", "assets/processed/audio/bgm/\uc218\uc5c4\uce60\uad70.m4a", "assets/processed/audio/bgm/\uc5f0\uc601 \uce60\ubc31 \ub9ac.m4a", "assets/processed/audio/bgm/\uc601\uc6c5\uc758 \ub099\uc870.m4a", "assets/processed/audio/bgm/\ucd9c\uc0ac\ud45c.m4a", "assets/processed/audio/bgm/\uac15\uc740 \ud750\ub978\ub2e4.m4a", "assets/processed/audio/bgm/\uac80\uac01.m4a", "assets/processed/audio/bgm/\ub099\uc591\uc73c\ub85c.m4a", "assets/processed/audio/bgm/\ub0a8\uaca8\uc9c4 \ub73b.m4a", "assets/processed/audio/bgm/\uba74\uc8fd\uc758 \ube44\uac00.m4a", "assets/processed/audio/bgm/\ubc30\uc2e0\uc758 \uc794\ub3c4.m4a", "assets/processed/audio/bgm/\uc870\uc218\uc758 \ub300\uc2b9.m4a", "assets/processed/audio/bgm/\ucc9c\ud558\ud1b5\uc77c.m4a", "assets/processed/audio/bgm/\ud765\uc138\uc0b0\uc758 \uae43\ubc1c.m4a", "assets/processed/audio/bgm/\uac15\ub3d9\uc740 \uc9c0\uc9c0 \uc54a\ub294\ub2e4.m4a", "assets/processed/audio/bgm/\uac15\ub3d9\uc758 \ub178\uc744.m4a", "assets/processed/audio/bgm/\uac74\uc5c5\uc758 \ub9c8\uc9c0\ub9c9 \ud574.m4a", "assets/processed/audio/bgm/\uc11c\ub989 \ud3ec\uc704\uc804.m4a", "assets/processed/audio/bgm/\uc1e0\uc0ac\uc2ac \ub04a\uc5b4\uc9c0\ub2e4.m4a", "assets/processed/audio/bgm/\uc591\uc721\uc9c0\uad50.m4a", "assets/processed/audio/bgm/\uc601\uc548\uc131.m4a", "assets/processed/audio/bgm/\uc7a5\uac15\uc740 \ub3d9\ucabd\uc73c\ub85c.m4a", "assets/processed/audio/bgm/\uc7a5\uac15\uc758 \ubd88\uae38.m4a", "assets/processed/audio/bgm/\ud070 \ubcc4 \uac15\ub3d9\uc5d0 \uc9c0\ub2e4.m4a"];

async function sha16(buf) {
  const d = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}

// 게임 본체(index.html)를 받아 내용이 이 버전과 같은지 확인한 뒤 보관
async function fetchPage(firstInstall) {
  const tries = [];
  if (firstInstall) {
    // 처음에는 방금 연 페이지를 브라우저가 이미 받아 두었으니 그것을 그대로 씀 (데이터 절약)
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      const u = w.url.split('#')[0];
      if (u.startsWith(self.registration.scope)) tries.push([u, 'default']);
    }
  }
  tries.push([PAGE, 'no-cache'], [PAGE + '?v=' + VERSION, 'reload']);
  for (const [url, mode] of tries) {
    try {
      const res = await fetch(url, { cache: mode });
      if (!res.ok) continue;
      const buf = await res.arrayBuffer();
      if (await sha16(buf) !== VERSION) continue;     // 아직 예전 파일이 내려오는 중이면 다음 방법으로
      return new Response(buf, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    } catch (e) { /* 다음 방법으로 */ }
  }
  throw new Error('게임 파일을 받지 못했어요');
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    const first = !keys.some(k => k.startsWith(PREFIX));
    const cache = await caches.open(CACHE);
    await cache.put(PAGE, await fetchPage(first));
    // 아이콘·배경음악: 받지 못한 파일이 있어도 설치는 계속 (나중에 게임이 그 곡을 받을 때 보관해요)
    await Promise.all(FILES.map(async f => {
      try {
        const res = await fetch(f, { cache: 'no-cache' });
        if (res.ok) await cache.put(f, res);
      } catch (e) { /* 다음에 */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  const key = req.mode === 'navigate' ? PAGE : req;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(key, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(req);
    // 설치 때 못 받은 배경음악은 지금 받은 것을 보관 (다음부터 인터넷 없이 재생)
    if (res.ok && req.mode !== 'navigate' && /\/audio\//.test(new URL(req.url).pathname)) {
      try { const u = new URL(req.url); u.search = ''; await c.put(u.href, res.clone()); } catch (err) { /* 무시 */ }
    }
    return res;
  }));
});

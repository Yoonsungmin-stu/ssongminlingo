// 오프라인 지원. 앱 파일을 바꿔 배포할 때는 CACHE 버전을 올리세요.
// 새 소단원(data/lessons/*.js)을 추가하면 아래 ASSETS에도 넣어 두면 첫 방문 때 함께 저장됩니다.
// (빠뜨려도 한 번 열어 본 파일은 자동으로 캐시됩니다)
const CACHE = 'a-lingo-v10'; // v10: 인공지능 입문 최종 점검 모의고사(전 범위) 3회
const ASSETS = [
  './',
  'index.html',
  'manifest.json',
  'css/style.css',
  'js/app.js',
  'js/state.js',
  'js/curriculum.js',
  'js/ui.js',
  'js/lessonEngine.js',
  'js/lessonRunner.js',
  'js/codePractice.js',
  'js/sqlSetups.js',
  'js/sync.js',
  'js/firebaseConfig.js',
  'vendor/sql-wasm.js',
  'vendor/sql-wasm.wasm',
  'icons/icon-192.png',
  'icons/icon-512.png',
  // 문제 파일: 새 소단원을 추가하면 여기에 'data/lessons/{id}.js'를 넣으세요.
  // (없는 파일을 넣으면 설치가 실패하니 실제 파일만 적을 것)
  'data/lessons/chWK-1.js',
  'data/lessons/chWK-2.js',
  'data/lessons/chWK-3.js',
  'data/lessons/chWK-4.js',
  'data/lessons/chWK-5.js',
  'data/lessons/chWK-6.js',
  'data/lessons/chWK-7.js',
  'data/lessons/chAI-1.js',
  'data/lessons/chAI-2.js',
  'data/lessons/chAI-3.js',
  'data/lessons/chAI-4.js',
  'data/lessons/chAI-5.js',
  'data/lessons/chAI-6.js',
  'data/lessons/chAI-7.js',
  'data/lessons/chAI-8.js',
  'data/lessons/chAI-R1.js',
  'data/lessons/chAI-R2.js',
  'data/lessons/chAI-R3.js',
  'data/lessons/chAI-R4.js',
  'data/lessons/chAI-M1.js',
  'data/lessons/chAI-M2.js',
  'data/lessons/chAI-M3.js',
  'data/lessons/chAI-H1.js',
  'data/lessons/chAI-H2.js',
  'data/lessons/chAI-H3.js',
  'data/lessons/chAI-H4.js',
  'data/lessons/chAI-H5.js',
  'data/lessons/chAI-F1.js',
  'data/lessons/chAI-F2.js',
  'data/lessons/chAI-F3.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// 같은 출처 파일: 네트워크 우선(최신 내용) → 실패하거나 4초 넘게 걸리면 캐시.
// Firebase 등 다른 출처 요청은 건드리지 않는다.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(networkFirst(req));
});

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  try {
    // cache: 'no-cache' → 브라우저 HTTP 캐시를 그냥 쓰지 않고 서버에 재검증(304)해서 항상 최신 파일을 받는다
    const res = await Promise.race([
      fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' })),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 4000)),
    ]);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (req.mode === 'navigate') return (await cache.match('index.html')) || Response.error();
    return Response.error();
  }
}

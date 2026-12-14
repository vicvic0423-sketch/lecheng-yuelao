/**
 * ============================================================================
 * 月老靈籤閣 — PWA 離線快取引擎（Service Worker）
 * 讓手機安裝到主畫面後，沒網路也能秒開、照常抽籤、播音樂與下載圖卡！
 * （特別支援 iOS Safari 音檔 206 Range 請求，離線播放背景音樂與音效也不會中斷）
 * ============================================================================
 */
const CACHE_NAME = 'yuelao-fortune-pwa-v11';

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './config.js',
  './app.js',
  './fortunes.csv',
  './yuelao-bg.jpg',
  './block-yin.png',
  './block-yang.png',
  './bgm.mp3',
  './sfx-shake.m4a',
  './sfx-cast.m4a',
  './sfx-chime.m4a',
  './manifest.webmanifest',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          CORE_ASSETS.map((url) =>
            cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

/** 針對 iOS Safari 的音檔 Range 請求提供標準 206 Partial Content 回應 */
async function respondWithRange(request, cachedResponse) {
  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) return cachedResponse;

  const buf = await cachedResponse.arrayBuffer();
  const total = buf.byteLength;
  const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
  if (!match) return cachedResponse;

  const start = Math.min(total - 1, Number(match[1]) || 0);
  const end = match[2] ? Math.min(total - 1, Number(match[2])) : total - 1;
  const chunk = buf.slice(start, end + 1);

  const headers = new Headers(cachedResponse.headers);
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + total);
  headers.set('Content-Length', String(chunk.byteLength));
  headers.set('Accept-Ranges', 'bytes');

  return new Response(chunk, {
    status: 206,
    statusText: 'Partial Content',
    headers,
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 忽略版本查詢字串來比對快取（例如 ./bgm.mp3?v=20261214p -> ./bgm.mp3）
  const cleanUrl = url.origin + url.pathname;

  if (req.headers.has('range')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = (await cache.match(req)) || (await cache.match(cleanUrl));
        if (cached) {
          return respondWithRange(req, cached);
        }
        return fetch(req);
      })
    );
    return;
  }

  // HTML / CSS / JS / CSV：有網路優先抓最新版並更新快取；沒網路秒讀離線快取！
  const isCodeOrData = /\.(html|css|js|csv|webmanifest)$/.test(url.pathname) || url.pathname.endsWith('/');
  if (isCodeOrData) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        try {
          const fresh = await fetch(req);
          if (fresh && fresh.ok) {
            cache.put(cleanUrl, fresh.clone());
          }
          return fresh;
        } catch (_) {
          const cached = (await cache.match(req)) || (await cache.match(cleanUrl)) || (await cache.match('./index.html'));
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // 照片、音樂、圖示：快取優先（極速秒載，省流量又離線可用）
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = (await cache.match(req)) || (await cache.match(cleanUrl));
      if (cached) return cached;
      const fresh = await fetch(req);
      if (fresh && fresh.ok) {
        cache.put(cleanUrl, fresh.clone());
      }
      return fresh;
    })
  );
});

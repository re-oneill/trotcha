/* サービスワーカー オフラインでも ひらけるように する
   ファイルを かえて 公開するときは VERSION を ひとつ あげる（ふるい キャッシュが けされる）
   じぶんの ファイルと グーグルフォントは キャッシュを すぐ かえしつつ うらで あたらしく する
   てんき（open-meteo）は キャッシュしない いつも いまの てんきを とりにいく */
const VERSION = 'trotcha-v1';
const CORE = [
  './', 'index.html', 'manifest.webmanifest',
  'js/data.js', 'js/draw.js', 'js/sound.js', 'js/ui.js', 'js/main.js',
  'art/haze.webp', 'art/kisu.webp', 'art/bora.webp', 'art/arakabu.webp',
  'art/kouika.webp', 'art/tako.webp', 'art/jokki.webp',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const mine = url.origin === self.location.origin;
  if (!mine && !FONT_HOSTS.includes(url.hostname)) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: mine }) ||
      (req.mode === 'navigate' ? await cache.match('index.html') : undefined);
    const net = fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
      return res;
    }).catch(() => hit || Response.error());
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});

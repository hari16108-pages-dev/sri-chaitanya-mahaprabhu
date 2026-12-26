/**
 * Sri Chaitanya Mahaprabhu - Offline-First Service Worker
 * Enables Chrome PWA Installability & Instant Offline Bhakti Access
 */
const CACHE_NAME = 'sri-chaitanya-mahaprabhu-v2.15.0';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './maha-mantra-data.js',
  './notebook-archive-data.js',
  './languages-data.js',
  './translations-data.js',
  './vaisnava-reminder-data.js',
  './update-library-data.js',
  './update-texts-data.js',
  './app.js',
  './pwa.js',
  './manifest.webmanifest',
  './manifest.json',
  './og-preview.jpg',
  './og-preview-square.jpg',
  './icons/icon.svg',
  './icons/favicon.svg',
  './icons/icon-72.png',
  './icons/icon-96.png',
  './icons/icon-128.png',
  './icons/icon-144.png',
  './icons/icon-152.png',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-384.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/iskcon-chennai-icon.png',
  './icons/prabhupada-chanting-icon.png',
  './icons/prabhupada-vyasasana-icon.png',
  './icons/tulasi-maharani-icon.png',
  './icons/tulasi-plant-icon.png',
  './icons/radha-krishna-icon.png',
  './icons/chanting-beads-icon.png',
  './icons/bhagavad-gita-icon.png',
  './icons/tulasi-exact-icon.png',
  './icons/iskcon-vrindavan-icon.png',
  './icons/hare-krishna-kirtan-icon.png',
  './icons/lotus-flower-glow.png',
  './images/iskcon-chennai-temple.jpg',
  './images/iskcon-chennai-facade.jpg',
  './images/iskcon-vrindavan.jpg',
  './images/tulasi-japa-beads.jpg',
  './images/tulasi-exact-plant.jpg',
  './images/hare-krishna-kirtan.jpg',
  './images/astaprahar-kirtan.jpg',
  './images/srila-prabhupada-chanting.jpg',
  './images/srila-prabhupada-vyasasana.jpg',
  './images/srila-prabhupada-japa-walk.jpg',
  './images/japa-portraits/prabhupada-chanting.jpg',
  './images/japa-portraits/prabhupada-vyasasana.jpg',
  './images/japa-portraits/aindra.jpg',
  './images/japa-portraits/bhakti-vikas.jpg',
  './images/japa-portraits/radhanath.jpg',
  './images/japa-portraits/gopal-krishna.jpg',
  './images/japa-portraits/romapada.jpg',
  './images/tulasi-maharani-devi.jpg',
  './images/tulasi-maharani-vrindavan.jpg',
  './images/tulasi-maharani-arati-lamp.jpg',
  './images/tulasi-maharani-diya.jpg',
  './images/radha-krishna-vigraha.jpg',
  './images/radha-krishna-classic.jpg',
  './images/chaitanya-mahaprabhu.jpg',
  './images/slideshow/sankirtana-navadvipa.jpg',
  './images/slideshow/pancha-tattva.jpg',
  './images/slideshow/krsna-caitanya-tree.jpg',
  './images/slideshow/radha-bhava-caitanya.jpg',
  './images/vr-nitai-dancing.jpg',
  './images/vr-gaura-dancing.jpg',
  './images/update/altar-art/radha-krishna-animated.gif',
  './images/update/altar-art/aarti_2.png',
  './images/update/altar-art/curtain_front.png',
  './images/update/altar-art/default_bg.png',
  './images/gaur-nitai.jpg',
  './images/radha-madhava-mayapur.jpg',
  './images/radha-madhava.jpg',
  './images/lotus-feet.jpg',
  './images/krishna-chaitanya-lila.jpg',
  './images/bhagavad-gita.jpg',
  './images/flute-krishna.jpg',
  './images/krishna-balarama.jpg',
  './images/puri-jagannath.jpg',
  './images/govardhan-lila.jpg',
  './images/maha-mantra/tamil-howto-chant.jpg',
  './images/maha-mantra/tamil-no-mala.jpg',
  './images/maha-mantra/formidable-foe/page-01.jpg',
  './images/maha-mantra/magic-chant/page-01.jpg',
  './images/maha-mantra/darshan/darshan-01.jpg',
  './images/maha-mantra/banners/banner-34.jpg',
  './images/maha-mantra/banners/banner-120.jpg',
  './images/maha-mantra/banners/banner-122.jpg',
  './images/maha-mantra/banners/banner-123.jpg',
  './audio/prabhupada-japa-by-example.mp3',
  './audio/prabhupada-group-japa.mp3',
  './audio/vr/ekadasi.wav',
  './audio/vr/events.wav',
  './audio/vr/fasting.wav',
  './audio/vr/special.wav',
  './audio/vr/todo.wav',
  './audio/vr/vaisnava.wav',
  './audio/update/japa/aindra-1.mp3',
  './audio/update/japa/bhakti-vikas-1.mp3',
  './audio/update/japa/radhanath-1.mp3',
  './audio/update/japa/gopal-krishna-1.mp3',
  './audio/update/japa/romapada-1.mp3',
  './audio/update/japa/prabhupada-box-1.mp3',
  './audio/update/stotrams/damodarastakam.mp3',
  './audio/update/stotrams/narasimha-arati.mp3',
  './audio/update/stotrams/mahalakshmi-ashtakam.mp3',
  './audio/update/stotrams/brahma-samhita-govindam.mp3'
];

async function resolvePrecacheAudioUrls(assets) {
  let prefix = './';
  try {
    const probe = await fetch('./audio/prabhupada-japa-by-example.mp3', { method: 'HEAD', cache: 'no-store' });
    const ct = (probe.headers.get('content-type') || '').toLowerCase();
    if (!probe.ok || ct.includes('text/html')) {
      const cfProbe = await fetch('./cloudflare-deployment/audio/prabhupada-japa-by-example.mp3', { method: 'HEAD', cache: 'no-store' });
      const cfCt = (cfProbe.headers.get('content-type') || '').toLowerCase();
      if (cfProbe.ok && !cfCt.includes('text/html')) {
        prefix = './cloudflare-deployment/';
      }
    }
  } catch (_) {}
  return assets.map((u) => (u.startsWith('./audio/') && prefix !== './' ? prefix + u.slice(2) : u));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([caches.open(CACHE_NAME), resolvePrecacheAudioUrls(PRECACHE_ASSETS)]).then(([cache, urls]) =>
      Promise.allSettled(urls.map((url) => cache.add(url).catch(() => {})))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : null)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin && url.pathname.includes('/apk-parts/')) {
    return;
  }

  if (url.origin === self.location.origin && url.pathname.endsWith('/Sri_Chaitanya_Mahaprabhu.apk')) {
    event.respondWith((async () => {
      try {
        const directRes = await fetch(req);
        const ct = (directRes.headers.get('content-type') || '').toLowerCase();
        if (directRes.ok && !ct.includes('text/html')) {
          return directRes;
        }
      } catch (_) {}

      const manifestRes = await fetch('./apk-parts/manifest.json?t=' + Date.now(), { cache: 'no-store' });
      if (!manifestRes.ok) {
        return new Response('APK not found', { status: 404 });
      }
      const manifest = await manifestRes.json();
      const parts = Array.isArray(manifest.parts) ? manifest.parts : [];
      const versionSuffix = manifest.buildId ? '?v=' + encodeURIComponent(manifest.buildId) : '';

      const stream = new ReadableStream({
        async start(controller) {
          try {
            for (const part of parts) {
              const partRes = await fetch('./apk-parts/' + part + versionSuffix, { cache: 'no-store' });
              if (!partRes.ok) throw new Error('Missing APK chunk: ' + part);
              const reader = partRes.body.getReader();
              while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                controller.enqueue(value);
              }
            }
            controller.close();
          } catch (err) {
            controller.error(err);
          }
        }
      });

      const headers = new Headers({
        'Content-Type': 'application/vnd.android.package-archive',
        'Content-Disposition': `attachment; filename="${manifest.filename || 'Sri_Chaitanya_Mahaprabhu.apk'}"`
      });
      if (manifest.totalBytes) {
        headers.set('Content-Length', String(manifest.totalBytes));
      }
      return new Response(stream, { status: 200, headers });
    })());
    return;
  }

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(async () => (await caches.match(req)) || (await caches.match('./index.html')))
    );
    return;
  }

  if (url.origin === self.location.origin || url.hostname.includes('fonts.') || url.hostname.includes('cdnjs.cloudflare.com')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const net = fetch(req).then(async (res) => {
          const ct = (res && res.headers.get('content-type') || '').toLowerCase();
          if (res && res.status === 200 && !(url.pathname.includes('/audio/') && ct.includes('text/html'))) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
            return res;
          }
          if (url.origin === self.location.origin && url.pathname.includes('/audio/') && !url.pathname.includes('/cloudflare-deployment/audio/')) {
            const cfUrl = new URL(req.url);
            cfUrl.pathname = cfUrl.pathname.replace('/audio/', '/cloudflare-deployment/audio/');
            const cfRes = await fetch(cfUrl.toString()).catch(() => null);
            const cfCt = (cfRes && cfRes.headers.get('content-type') || '').toLowerCase();
            if (cfRes && cfRes.status === 200 && !cfCt.includes('text/html')) {
              const clone = cfRes.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, clone));
              return cfRes;
            }
          }
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
  }
});

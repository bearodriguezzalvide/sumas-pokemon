const CACHE = 'sumas-v1';
const FILES = [
    './',
    './index.html',
    './pokeball.png',
    './pokemon1.png',
    './pokemon2.png',
    './pokemon3.png',
    './pokemon4.png',
    './pokemon5.png',
    './pokemon6.png',
    './pokemon7.png',
    './pokemon8.png',
    './pokemon9.png',
    './pokemon10.png',
];

self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE).then(c => c.addAll(FILES))
    );
});

self.addEventListener('fetch', e => {
    e.respondWith(
        caches.match(e.request).then(r => r || fetch(e.request))
    );
});

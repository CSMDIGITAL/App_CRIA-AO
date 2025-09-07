const CACHE_NAME = 'job-criacao-cache-v1';
const urlsToCache = [
  '/',
  '/index.html'
];

// Evento de Instalação: Salva os arquivos essenciais em cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache aberto');
        return cache.addAll(urlsToCache);
      })
  );
});

// Evento Fetch: Intercepta as requisições
// Se o recurso estiver no cache, entrega a partir dele.
// Se não, busca na rede.
self.addEventListener('fetch', event => {
  // Nós não queremos cachear as requisições para o Firebase
  if (event.request.url.includes('firestore.googleapis.com')) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response; // Retorna do cache
        }
        return fetch(event.request); // Busca na rede
      }
    )
  );
});

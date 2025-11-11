/*
==========================================================================
🔧 SERVICE WORKER - MAPA HISTÓRICO DO RIO DE JANEIRO
==========================================================================

📝 DESCRIÇÃO:
   Service Worker para funcionamento offline e cache inteligente
   Permite que o aplicativo funcione sem conexão com internet

🎯 FUNCIONALIDADES:
   - Cache de arquivos estáticos (HTML, CSS, JS)
   - Cache de imagens e recursos externos
   - Funcionamento offline
   - Atualizações automáticas de cache
   - Estratégia Network First com fallback

👨‍💻 AUTOR: Carlos Antonio de Oliveira Piquet
🏢 CNPJ: 27.658.099/0001-70
📧 CONTATO: carlospiquet.projetos@gmail.com
📅 CRIAÇÃO: Novembro 2024
⚖️ COPYRIGHT: © 2024 - Todos os direitos reservados

🛡️ OBRA AUTORAL PROTEGIDA POR DIREITOS AUTORAIS

==========================================================================
*/

// Versão do cache - altere para forçar atualização
const CACHE_VERSION = 'mapa-historico-rj-v1.0.1';
const CACHE_NAME = `${CACHE_VERSION}`;

// Arquivos críticos para cache (funcionamento offline básico)
const CRITICAL_ASSETS = [
  '/',
  '/index.html',
  '/css/style.css',
  '/css/galeria-auto-scroll.css',
  '/css/galeria-memoria.css',
  '/css/popup-styles.css',
  '/css/premium-features.css',
  '/js/script.js',
  '/js/premium-features.js',
  '/html/saladeaula.html',
  '/html/galeria-memoria.html',
  '/html/eventos.html',
  '/html/cart.html',
  '/html/login.html',
  '/html/real.html',
  '/html/legal.html',
  '/manifest.json'
];

// URLs externas (bibliotecas CDN)
const EXTERNAL_ASSETS = [
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap'
];

//=============================================================================
// 📦 INSTALAÇÃO DO SERVICE WORKER
//=============================================================================
self.addEventListener('install', (event) => {
  console.log('🔧 Service Worker: Instalando...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('📦 Service Worker: Cache aberto, armazenando arquivos críticos...');
        
        // Cache de arquivos críticos
        return cache.addAll(CRITICAL_ASSETS)
          .then(() => {
            // Tenta fazer cache dos externos, mas não falha se não conseguir
            return Promise.allSettled(
              EXTERNAL_ASSETS.map(url => 
                cache.add(url).catch(err => {
                  console.warn(`⚠️ Não foi possível cachear: ${url}`, err);
                })
              )
            );
          });
      })
      .then(() => {
        console.log('✅ Service Worker: Instalação completa!');
        // Força ativação imediata
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('❌ Service Worker: Erro na instalação:', error);
      })
  );
});

//=============================================================================
// ⚡ ATIVAÇÃO DO SERVICE WORKER
//=============================================================================
self.addEventListener('activate', (event) => {
  console.log('⚡ Service Worker: Ativando...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        // Remove caches antigos
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              console.log('🗑️ Service Worker: Removendo cache antigo:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('✅ Service Worker: Ativado e pronto!');
        // Assume controle imediato de todas as páginas
        return self.clients.claim();
      })
  );
});

//=============================================================================
// 🌐 INTERCEPTAÇÃO DE REQUISIÇÕES (FETCH)
//=============================================================================
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Ignora requisições de outros domínios que não sejam recursos conhecidos
  if (url.origin !== location.origin && 
      !EXTERNAL_ASSETS.some(asset => request.url.includes(asset))) {
    return;
  }
  
  // Estratégia: Network First com Cache Fallback
  event.respondWith(
    fetch(request)
      .then((response) => {
        // Se a resposta for válida, clona e armazena no cache
        if (response && response.status === 200) {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME)
            .then((cache) => {
              cache.put(request, responseToCache);
            });
        }
        return response;
      })
      .catch(() => {
        // Se falhar (offline), busca no cache
        return caches.match(request)
          .then((cachedResponse) => {
            if (cachedResponse) {
              console.log('📦 Servindo do cache:', request.url);
              return cachedResponse;
            }
            
            // Fallback para página offline (se existir)
            if (request.destination === 'document') {
              return caches.match('/index.html');
            }
            
            // Retorna resposta vazia para outros recursos
            return new Response('', {
              status: 404,
              statusText: 'Recurso não encontrado no cache'
            });
          });
      })
  );
});

//=============================================================================
// 📨 MENSAGENS DO CLIENTE
//=============================================================================
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    console.log('⏭️ Service Worker: Pulando espera e ativando...');
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'CLEAR_CACHE') {
    console.log('🗑️ Service Worker: Limpando cache...');
    event.waitUntil(
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => caches.delete(cacheName))
        );
      })
    );
  }
});

//=============================================================================
// 🔄 SINCRONIZAÇÃO EM BACKGROUND (FUTURE FEATURE)
//=============================================================================
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-data') {
    console.log('🔄 Service Worker: Sincronizando dados...');
    // Implementar sincronização futura aqui
  }
});

//=============================================================================
// 🔔 NOTIFICAÇÕES PUSH (FUTURE FEATURE)
//=============================================================================
self.addEventListener('push', (event) => {
  console.log('🔔 Service Worker: Notificação push recebida');
  
  const options = {
    body: event.data ? event.data.text() : 'Nova atualização disponível!',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [200, 100, 200],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    }
  };
  
  event.waitUntil(
    self.registration.showNotification('Mapa Histórico RJ', options)
  );
});

//=============================================================================
// 📊 LOG DE STATUS
//=============================================================================
console.log(`
╔════════════════════════════════════════════════════════════════╗
║  🗺️  MAPA HISTÓRICO DO RIO DE JANEIRO - SERVICE WORKER      ║
║  📦 Versão do Cache: ${CACHE_VERSION}                    ║
║  ✅ Status: Carregado e Pronto                               ║
║  👨‍💻 Autor: Carlos Antonio de Oliveira Piquet                ║
║  ⚖️  Copyright © 2024 - Todos os direitos reservados         ║
╚════════════════════════════════════════════════════════════════╝
`);

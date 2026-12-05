/* Service worker តូច ៗ — ត្រូវការសម្រាប់ឱ្យ browser អនុញ្ញាតដំឡើងជា app។ មិន cache អ្វីទេ ដូច្នេះទិន្នន័យតែងតែថ្មី */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});

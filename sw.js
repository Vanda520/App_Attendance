/* Service worker: OneSignal (push notification) + ដាក់លេខលើ icon app. មិន cache អ្វីទេ ដូច្នេះទិន្នន័យតែងតែថ្មី */
importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');

self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(){});

/* ពេលទទួល push → កំណត់លេខលើ icon (iPhone ត្រូវការផ្នែកនេះ; Android បង្ហាញ badge ដោយខ្លួនឯងពី notification) */
self.addEventListener('push',function(e){
  var n=null;
  try{var j=e.data&&e.data.json();n=j&&j.custom&&j.custom.a&&j.custom.a.badge}catch(x){}
  e.waitUntil((async function(){
    try{
      if(typeof n!=='number'){
        await new Promise(function(r){setTimeout(r,1500)});
        n=(await self.registration.getNotifications()).length;
      }
      if(self.navigator&&navigator.setAppBadge){
        if(n>0)await navigator.setAppBadge(n);else await navigator.clearAppBadge();
      }
    }catch(x){}
  })());
});

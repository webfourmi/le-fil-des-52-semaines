/* De fil en aiguille — cache PWA. Augmenter CACHE_VERSION pour chaque nouvelle version de l'application. */
const CACHE_VERSION = 'fil52-shell-v1.7.7';
const CORE = [
  './assets/cours-06/coudre-les-coulisses.webp','./assets/cours-06/trajet-des-rubans.webp',
  './assets/cours-06/23759.webp','./assets/cours-06/23760.webp','./assets/cours-06/23761.webp','./assets/cours-06/23763.webp','./assets/cours-06/23768.webp','./assets/cours-06/23769.webp',
  './assets/hawai-quilt.js?v=1.7.5','./assets/hawai-quilt-applique.webp','./assets/quatre-coins-pacifique.webp','./assets/techniques/applique-invisible.webp','./assets/patron-quatre-coins-pacifique.pdf',
  './assets/xiii-drafts.js?v=1.6.0','./assets/xiii-planches.html','./assets/De_fil_en_aiguille_MAJ_collection_XIIIe_V10.pdf','./assets/xiii-grading.js?v=1.7.0','./assets/medieval-collection.js?v=1.7.0',
  './assets/pochettes.js?v=1.4.0','./assets/chef/33.webp','./assets/chef/34.webp','./assets/chef/35.webp','./assets/chef/36.webp','./assets/Pochette_couture_A4.pdf','./assets/Pochette_enroulable_A4.pdf',
  './assets/broderie-machine-cours6.js', './assets/broderie-cours6-gabarit-a4.html',
  './assets/broderie-machine-projets.js', './assets/broderie-projet0-patron-a4.html', './assets/broderie-projet1-fiche-a4.html', './assets/broderie-projet2-patron-a4.html', './assets/broderie-projet4-patron-a4.html',
  './assets/broderie-machine-cours5.js', './assets/broderie-cours5-patron-a4.html',
  './assets/broderie-machine-cours4.js',
  './assets/broderie-machine-cours3.js', './assets/broderie-cours3-gabarit-a4.html',
  './assets/broderie-machine-cours2.js',
  './assets/broderie-machine-couleurs.js',
  './assets/broderie-machine-cours1.js',
  './assets/broderie-machine-cours0.js',
  './assets/nav-embroidery-machine.svg','./assets/kyoto-projects.js','./assets/hp-phone-project.js?v=1.7.1','./assets/hp-phone/22430.webp','./assets/hp-phone/22431.webp','./assets/hp-phone/22432.webp','./assets/hp-phone/22433.webp','./assets/hp-phone/22434.webp','./assets/hp-phone/22435.webp','./assets/hp-phone/22436.webp','./assets/hp-phone/22437.webp','./assets/broderie-machine-prototypes.js','./assets/broderie-machine-atelier.js',
  './assets/herisson-pique-epingles.js?v=1.3.72', './assets/herisson/apercu.png',
  './assets/herisson/flanc.png', './assets/herisson/ventre.png', './assets/herisson/gabarits.svg', './assets/herisson/patron-a4.pdf',
  './assets/thanksgiving/01-pieces-decoupees.webp', './assets/thanksgiving/02-eventail.webp',
  './assets/thanksgiving/03-corps-et-aile.webp', './assets/thanksgiving/04-details-brodes.webp',
  './assets/thanksgiving/05-housse-a-plat.webp', './assets/thanksgiving/06-coussin-termine.webp',
  './assets/cours-04/20566.webp','./assets/cours-04/20567.webp','./assets/cours-04/20571.webp','./assets/cours-04/20572.webp','./assets/cours-04/20579.webp','./assets/cours-04/20580.webp',
  './','./index.html','./manifest.webmanifest','./data/editions.json','./data/changelog.json',
  './assets/history-patents.js','./assets/history-patents.css','./assets/history-thimonnier.js','./assets/thimonnier/prototype.jpg','./assets/thimonnier/detail.jpg','./assets/thimonnier/musee.jpg',
  './assets/history-houses.js','./assets/history-houses.css',
  './assets/history-medieval.js','./assets/history-medieval.css','./assets/aumoniere-medievale.js','./assets/aumoniere-medievale-patron.html','./assets/aumoniere-fleur.svg','./assets/aumoniere-points.svg','./assets/medieval-tailleur.svg',
  './assets/history-antiquity.js','./assets/history-antiquity.css','./assets/patron-toge-romaine.svg','./assets/patron-tunique-romaine.svg','./assets/patrons-romains.html',
  './assets/medieval-shirt.js?v=1.7.0','./assets/measurements.js?v=1.3.80','./assets/backup.js?v=1.3.67','./assets/nav-sewing-courses.svg','./assets/nav-sewing-techniques.svg','./assets/nav-sewing-bonus.svg','./assets/gallery.js','./assets/personal-gallery.js','./assets/journal-photos.js?v=1.3.67','./assets/mercerie.js?v=1.3.89','./assets/nav-supply-add.svg','./assets/journal-album.js?v=1.3.67','./assets/halloween-voyage.js','./assets/halloween-patrons.html','./assets/cours-02-patron-arrondis.html','./assets/cours-04-patron-chouchou.html','./assets/cours-04-patron-chouchou.pdf','./assets/cours-03-patron-mouchoirs.html','./assets/cours-03/photo-1.jpg','./assets/cours-03/photo-2.jpg','./assets/cours-03/photo-3.jpg','./assets/cours-03/photo-4.jpg','./assets/cours-03/photo-5.jpg','./assets/thanksgiving-dindon.js?v=1.3.71','./assets/thanksgiving-dindon-patron.html','./assets/noel-bonus.js','./assets/noel-bonus.css','./assets/noel-botte-patron.html','./assets/noel-etoiles-patron.html','./assets/noel-pochon-patron.html','./assets/cours-02/photo-1.jpg','./assets/cours-02/photo-2.jpg','./assets/cours-02/photo-3.jpg','./assets/cours-02/photo-4.jpg','./assets/cours-02/photo-5.jpg','./assets/cours-02/photo-6.jpg','./assets/textile-travel.js?v=1.7.5','./assets/english-flower.js?v=1.3.84','./assets/une-fleur-de-jardin-anglais-a4.pdf','./assets/patchwork-britannique.webp','./assets/fleur-de-jardin-anglais.webp','./assets/vietnam-nord.js?v=1.3.55','./assets/vietnam-marque-page.svg','./assets/vietnam-marque-page-aquarelle.png','./assets/vietnam-photos/hmong-indigo.jpg','./assets/vietnam-photos/hmong-jupe.jpg','./assets/vietnam-photos/dao-rouges.jpg','./assets/kantha-etui.js?v=1.3.56','./assets/kantha-etui.css','./assets/patron-kantha-etui.svg','./assets/patchwork-04-gabarit.html','./assets/patchwork-04-gabarit.pdf','./assets/patchwork-03/bloc-03-reel.jpg','./assets/patchwork-03-gabarit.html','./assets/patchwork-02-gabarit.html','./assets/patchwork-02/bloc-02-reel.jpg','./assets/patchwork-02/illustration-bloc.webp','./assets/patchwork-02/etape-1-decoupe.webp','./assets/patchwork-02/etape-2-disposition.webp','./assets/patchwork-02/etape-3-superposition.webp','./assets/patchwork-02/etape-4-couture.webp','./assets/patchwork-02/etape-5-repassage.webp','./assets/patchwork-02/etape-6-controle.webp','./assets/lesson-guides.js?v=1.3.56','./assets/patchwork-courses.js?v=1.3.56','./assets/patchwork-courses.css','./assets/machine-intro.js','./assets/lesson-photos.js?v=1.7.7','./assets/lesson-photos.css','./assets/sewing-techniques.js?v=1.7.5','./assets/projet-cale-porte-chien.js','./assets/projet-boudin-porte.js','./assets/patron-boudin-porte.html','./assets/projet-cale-porte-chien.css','./assets/patron-cale-porte-chien.html','./assets/techniques/sous-doublure.webp','./assets/techniques/doublure.jpg','./assets/techniques/ourlet-invisible-v2.webp',
  './assets/cours-01/01-materiel.webp','./assets/cours-01/02-epinglage.webp','./assets/cours-01/03-coins-degarnis.webp','./assets/cours-01/04-surpiqure.webp','./assets/cours-01/05-marque-page-termine.webp','./assets/travel-updates.css?v=1.3.55','./assets/atelier.webp',
  './assets/romantic-theme.css','./assets/toolbar-layout.css?v=1.3.64','./assets/course-layout.css?v=1.3.66','./assets/atelier-unified.css?v=1.3.67','./assets/romantic-botanical.svg','./assets/nav-history.svg','./assets/nav-home-simple.svg','./assets/nav-sewing-simple.svg','./assets/nav-patch-simple.svg','./assets/pwa-icon.svg','./assets/icon-app.svg','./assets/icon-couture.svg','./assets/icon-dico-couture.svg','./assets/icon-couverture.svg','./assets/icon-patchwork.svg','./assets/nav-world.svg','./assets/nav-travel-search.svg','./assets/nav-travel-choice.svg','./assets/nav-journal.svg','./assets/nav-print.svg','./assets/nav-backup.svg','./assets/nav-mercerie.svg','./assets/nav-personal.svg','./assets/pwa-icon-192.png','./assets/pwa-icon-512.png','./assets/pwa-icon-180.png','./assets/nav-embroidery.svg','./assets/nav-crochet.svg','./assets/broderie-cours1-patron-a4.svg','./assets/broderie-cours1-patron-diagrammes-a4.html','./assets/pwa.js?v=1.7.7'
];
const base = self.registration.scope;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(cache => cache.addAll(CORE.map(url => new Request(url, {cache: 'no-cache'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith('fil52-shell-') && k!==CACHE_VERSION).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('message', event => {
  if(event.data && event.data.type==='SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', event => {
  if(event.request.method!=='GET') return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin || !url.href.startsWith(base)) return;
  if(event.request.mode==='navigate' || url.pathname.endsWith('/data/editions.json') || url.pathname.endsWith('/data/changelog.json')){
    event.respondWith((async () => {
      try {
        const response=await fetch(event.request, {cache:'no-store'});
        if(response.ok) {
          const key=url.searchParams.has('check') && url.pathname.endsWith('.json') ? url.origin+url.pathname : event.request;
          try {const cache=await caches.open(CACHE_VERSION); await cache.put(key,response.clone())} catch (_) {}
        }
        return response;
      } catch (_) {
        if(url.searchParams.has("check") && url.pathname.endsWith(".json"))throw _;
        const cached=await caches.match(event.request);
        return cached || (event.request.mode==='navigate'?await caches.match(new URL('./index.html',base)):Response.error());
      }
    })());
    return;
  }
  event.respondWith((async()=>{
    const cached=await caches.match(event.request);
    if(cached) return cached;
    try {
      const response=await fetch(event.request);
      if(response.ok){const cache=await caches.open(CACHE_VERSION);await cache.put(event.request,response.clone())}
      return response;
    }catch(_){return Response.error()}
  })());
});


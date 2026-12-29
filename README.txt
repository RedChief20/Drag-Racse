DRAG RACSE 2.0 – ALAPVERZIÓ

A csomag tartalma:
- index.html: a játék
- manifest.webmanifest: telepíthető webapp beállításai
- sw.js: offline gyorsítótár / service worker
- icons/: alkalmazásikonok

TELEPÍTÉS A GITHUB PAGES REPOBA (RedChief20/Drag-Racse):
1. Csomagold ki ezt a ZIP-et az iPhone Fájlok alkalmazásában.
2. Nyisd meg a GitHub repót Safari-ban.
3. A repository gyökérkönyvtárában cseréld le a régi index.html, manifest.webmanifest és sw.js fájlokat az újakra.
4. Töltsd fel az icons mappában lévő két PNG-t is azonos néven (icons/icon-192.png és icons/icon-512.png).
5. Várd meg a GitHub Pages frissítését, majd nyisd meg a weboldalt.
6. Ha a régi verziót mutatja, zárd be a webappot/Safarit, majd nyisd meg újra. A service worker cache neve v20-ra változott.

A játék helyi mentést használ (localStorage). Ez a mentés az adott böngészőhöz/eszközhöz kötődik.

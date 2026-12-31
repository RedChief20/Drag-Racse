# Drag Racse fejlesztési napló

A 6.3 után a bbef3c0 és e61db55 javította a Ducktail és GT szárnyakat és a gyári spoiler eltakarását. Chromium alatt 100 modell gyári képe változatlan maradt. A vásárlás, visszaszerelés, újratöltés és egy teljes futam tesztje sikerült. Fizikai mobilteszt még nem történt.

## Következő lépések
1. Készíts újrafuttatható tesztet a spoilercseréhez. Ellenőrizd a hátsó ablak szélét mobilméretben is.
2. Vizsgáld meg a tuning mentését autóváltáskor és a grafikák offline betöltését.
3. Ellenőrizd az érintéses versenyvezérlést.

## Tuningáruház és tornák

Elkészült a három kategóriás kosár és a négy meglévő táv mellé három kieséses kupa. A körök és trófeák a játékmentésben maradnak. A tests/cups.cjs Playwright és Chromium mellett a projekt gyökeréből futtatható a node tests/cups.cjs paranccsal. 390 px szélességen sikerült a vásárlás, újratöltés, négy sima táv, kiesés és három kupagyőzelem gyorsított tesztje. A döntőkhöz fejlesztett tesztautót használtunk. Következő feladat a nehézség és az érintős kezelés ellenőrzése valós időben.

## Fekvő mobilnézet

Álló telefonon forgatási útmutató, fekvő nézetben rögzített menü és teljes képernyő gomb. Álló helyzetbe fordításkor a folyamatban lévő futam visszaáll a rajthoz. Chromium érintésemulációval 568×320, 667×375 és 844×390 méreten ellenőrizve (node tests/landscape.cjs), a tests/cups.cjs is sikerült. Következő ellenőrzés a fizikai telefonok biztonsági margója és az iOS főképernyős indítás.

## Versenyvezérlés
A pedálok a menüben és eredményhirdetéskor rejtettek, a rajtlámpáknál csak a gáz érhető el. A folyamatos gázadást érintésemulációval teszteltük. Az eredménylap a megtett távot, sebességet és időt mutatja. A Pixel Car Racer kézi váltása és a DynoRacer rajtja és időlapja alapján későbbi lehetőség a reakcióidő és a részidők mérése.

## Részidők
Az eredménylap a cél előtt elért 60 lábas, ⅛, ¼ és ½ mérföldes pontok áthaladási idejét mutatja, a két szimulációs lépés között interpolálva. A mentés formátuma változatlan. A tests/cups.cjs és tests/landscape.cjs Chromium alatt sikeres volt, beleértve a részidők számát, sorrendjét, új futamnál törlését, a három kupát és az érintésvezérlést. Következő lépés a zöld jelzés utáni reakcióidő mérése, külön kezelve az előre nyomott gázt.

## Rajtreakció
A zöld jelzéstől az első gázadásig eltelt idő azonnal és a célban is látható. Az előre nyomott gázt külön jelzi a játék. A mentések és a versenyfizika változatlanok. Chromium alatt a tests/landscape.cjs ellenőrizte az előre nyomott érintőpedált, az új rajtot, a késleltetett szóközt, az első mérés megőrzését és az eredménylapot. A tests/cups.cjs is sikeres volt. Következő lépés az egyéni legjobb reakcióidő mentése és kijelzése.

## Egyéni reakciórekord
A befejezett futamok legjobb mért reakciója ezredmásodpercben mentődik, a garázsban és az eredménylapon látható. Az előre nyomott gáz nem számít rekordnak. A tests/landscape.cjs és tests/cups.cjs Chromium alatt sikeres, az újratöltést és a lassabb eredmény kizárását is ellenőriztük. A részidőteszt állandó ellenfélerőt használ. Az iPhone tanúsítványhibája ezen a hálózaton nem reprodukálható. Következő lépés a távonkénti meglévő időrekordok megjelenítése.

## Győztes időrekordok
A garázs a meglévő bestTimes adataiból megjeleníti mind a négy táv legjobb győztes idejét. A mentési szabály változatlan. A tests/cups.cjs ellenőrizte az üres és kitöltött táblát, az újratöltést, vereséget és a kupákat. A győzelmekhez csak a tesztben csökkent az ellenfél ereje. A tests/landscape.cjs három mobilméretben sikeres. Következő lépés az új rekord jelzése a futam eredménylapján.

## Rekordjelzés az eredménylapon
Az első győztes idő külön jelzést kap. A további győzelmeknél az eredménylap századmásodpercre mutatja a javulást. Azonos időnél és vereségnél nincs rekordjelzés. A bestTimes formátuma változatlan. A tests/cups.cjs és tests/landscape.cjs sikeres volt Chromium alatt, beleértve a négy távot, három kupát, újratöltést és érintésvezérlést. Következő lépés az adott táv rekordjának kijelzése a rajt előtt.

## Rekord a rajt előtt
A pálya jobb felső sarkában a kiválasztott táv és legjobb győztes idő látszik. A kupában a következő forduló távját követi, rajtkor eltűnik. A mentési formátum változatlan. Chromium alatt sikerült a tests/cups.cjs és tests/landscape.cjs, beleértve az üres rekordot, távváltást, újratöltést, kupafordulót és rajtot. Az 568×320-as nézetet képen is ellenőriztük. Következő lépés a rekordtól való lemaradás kijelzése lassabb győzelemnél.

## Lemaradás és vezérlés
Lassabb győzelemnél az eredménylap századmásodpercben mutatja a rekordtól mért különbséget, a rekord változatlan. Fókuszvesztéskor és háttérbe lépéskor a játék felengedi a pedálokat. A billentyűismétlés nem vált több fokozatot. A tests/cups.cjs és tests/landscape.cjs sikeres Chromium alatt. Ellenőriztük a lassabb győzelmet, a rekord megőrzését, a szimulált fókuszvesztést, a váltást, a kupákat és három mobilméretet. Következő lépés a célsebesség és a futamidő pontosítása a célvonal átlépésekor.

## Célfotó és befutási különbség
Az első célba érés pillanatára interpoláljuk a futamidőt, a sebességet és mindkét autó helyét. Az eredménylap ezredmásodpercet, tized km/h-t és méterben mért különbséget mutat. A mentett rekordok továbbra is századmásodpercesek. Chromium alatt a tests/cups.cjs és tests/landscape.cjs sikeres, azonos képkockán belüli mindkét befutási sorrenddel, álló játékossal, négy távval, három tornával és mobilos kezeléssel. Következő lépés a pontos holtverseny önálló kezelése, mert az eddigi szabály ilyenkor az ellenfélnek adja a győzelmet.

## Holtverseny és karriercél
Azonos áthaladási időnél a futam beleszámít a versenyszámba, kredit és győzelem nélkül. A kupaforduló megmarad, újra lehet futni. A garázs a következő szinthez hiányzó hírnévpontokat mutatja. A tests/cups.cjs és tests/landscape.cjs Chromium alatt sikeres. Ellenőriztük a valódi és közel azonos befutást, a döntetlen utáni mentést és újratöltést, a karrierszintet, a négy távot, a három tornát és az érintésvezérlést. Következő lépés a kupák trófeáinak összesítése a garázsban.

## Garázs és trófeák
A profil a mentett trófeákat összesítve és tornánként mutatja. Egy érintéssel megnyitható a rajtképernyő az elért fordulónál. Új karakter megerősítésekor a kezdőautó, tuning, rekordok és kupák adatszerkezete is létrejön. A tests/cups.cjs és tests/landscape.cjs Chromium alatt sikeres. Három kupagyőzelmet, újratöltést, folytatást, a törlés elutasítását és jóváhagyását külön tesztmentéssel ellenőriztük. Következő lépés a kupák fődíjának és következő távjának megjelenítése a trófeák mellett.

## Kupák a garázsban
A kártyákon látható a fődíj, a következő táv és a döntő. A sáv türkizzel mutatja a teljesített fordulókat, arannyal az aktuálisat. Érvénytelen fordulószámnál a garázs és a rajt az első futamot mutatja. A mentés formátuma változatlan. A tests/cups.cjs és tests/landscape.cjs sikeres Chromium alatt. Ellenőriztük mindhárom kupa minden fordulóját, az újratöltést, kiesést, kupagyőzelmet, három képernyőméretet és az érintéses indítást. Következő lépés a kupagyőzelemkor kapott futamdíj és fődíj összesítése az eredménylapon.

## Nyeremény és szintlépés
Az eredménylap külön mutatja a döntő futamdíját, a kupa fődíját és a két összegből képzett egyszeri jóváírást. Minden futam után megjelenik a szerzett hírnév és szintlépéskor az új szint. A díjszabás és a mentési formátum változatlan. A tests/cups.cjs és tests/landscape.cjs Chromium alatt sikeres. Mindhárom torna minden fordulójánál ellenőriztük az egyenlegváltozást és a szintjelzést, továbbá a holtverseny elszámolását és a mobilos kezelést. Következő lépés a garázsban a következő karrierszinthez tartozó haladás grafikus megjelenítése.

## Karrierhaladás
A profilban az aktuális szinten gyűjtött pontokat sáv és számláló mutatja, mellette a következő szint és a győzelmek aránya látható. Az eredménylapon is szerepel a hátralévő pontszám. A mentési formátum és a pontozás változatlan. A tests/cups.cjs és tests/landscape.cjs Chromium alatt sikeres. Ellenőriztük a kezdőállapotot, a pontosan 500 pontnál történő szintlépést, a kupákat, az újratöltést, a karaktertörlést és a mobilos vezérlést. Következő lépés a garázsban az aktív autó tuningjának rövid összefoglalása.

## Felszerelt tuning a garázsban
A lenyitható lista autónként mutatja az aktív módosításokat és a gyárihoz képesti LE/Nm eltérést. Közvetlenül megnyitható az áruház. A garázs motorcsere után a beépített motor nevét mutatja. A mentés változatlan. Chromium alatt a tests/cups.cjs és tests/landscape.cjs sikeres. Ellenőriztük az előnézetet, a vásárlást, az újratöltést, a futóművet, a szimulált autóváltást, a kupákat és a mobilos kezelést. Következő lépés az alkatrészlistából az adott áruházi kategória közvetlen megnyitása.

## Alkatrészek és kosár
A garázs alkatrészlistája közvetlenül a megfelelő beállításhoz vezet. A teljesítménytuning kosarából egyenként kivehetők a tételek, a korábban felszerelt alkatrész visszaáll az előnézetben. Chromium alatt a tests/cups.cjs és tests/landscape.cjs sikeres. Ellenőriztük a turbó, ECU, futómű és spoiler elérését, a kosár megőrzését navigációkor, az ár és a vásárlási gomb frissítését, a mentést, versenyeket és mobilnézetet. Következő lépés a külső tuning tételes kosara.

## Külső tuning kosara
A külső módosítások külön kosárban egyenként törölhetők. Mindkét kosár a beszámítás utáni tételárat jelzi, a fényezés színmintát kapott. A mentési formátum változatlan. A tests/cups.cjs és tests/landscape.cjs Chromium alatt sikeres. Ellenőriztük az öt külső tételt, a két kosár függetlenségét, az ingyenes színcserét jelző árat, a spoiler beszámítását, a fedezethiányt, az előnézet visszaállítását, az újratöltést és a kupákat. Következő lépés a már megvett színek jelölése a fényezés kiválasztásakor.

## Fényezési paletta
A hét szín mintával és állapotjelzéssel választható. Az arany keret az előnézetet jelöli. A gyári szín autónként ingyen visszaállítható, a korábbi színek és a mentési formátum megmaradtak. Chromium alatt a tests/cups.cjs és tests/landscape.cjs sikeres. Ellenőriztük a színválasztást, visszavonást, másik modell gyári színét, a megvett szín újratöltés utáni díjmentes felszerelését, kupákat és mobilos vezérlést. Következő lépés a saját és megvásárolható felnik vizuális választója.

## Vizuális felniválasztó és beszámítás
- Négy választható felnikép, szinkronizált legördülő lista és autóelőnézet. A gyári ikon jelképes, az autón a saját gyári kerék látható.
- A külső tuning listái és a kosár ugyanazzal a beszámítással számolnak. A felszerelt és ingyenesen választható elemek külön jelölést kaptak.
- Sikeres Chromium-tesztek (tests/cups.cjs, tests/landscape.cjs). Négy eltérő előnézet, visszavonás, két vásárlás, újratöltés, ingyenes visszaváltás, tornák és három fekvő képernyőméret. Fizikai iPhone-on még ellenőrizendő.
- Következő lépés a spoilerek képes kiválasztása és a gyári spoiler eltűnésének ellenőrzése.

## Képes spoilerválasztó
- A gyári, Ducktail és GT gomb a kiválasztott autó hátulját mutatja a próbált színnel. A felnivel közös gombkezelés követi az árakat, a választást és a visszavonást.
- Chromium alatt a tests/landscape.cjs és a tesztbe kötött drawBody javítása után a tests/cups.cjs is sikeres. Három eltérő minta és előnézet, vásárlás, újratöltés, ingyenes cserelehetőség, visszavonás, tornák és három fekvő méret ellenőrizve. Szintetikus képen mindkét rögzítésnél eltűnt a felső gyári rész és megmaradt az alsó karosszéria.
- Következő lépés a spoilerkivágások képi ellenőrzése további valódi autómodelleken.

## Spoilerek ellenőrzése a játék autóképein
- Tíz modell három változatát hasonlítottam össze. A 80-as gyári szárnyának maradványát eltávolítottam, a 4-es, 11-es és 91-es hátsó vonalán a lépcsős kivágást ferdére igazítottam.
- Chromium alatt a tests/spoilers.cjs, tests/cups.cjs és tests/landscape.cjs sikeres. Az új teszt 30 képet rajzol, a 80-asnál a szárny, tartó és lámpa képpontjait is ellenőrzi. A vásárlás, mentés, torna és három fekvő méret tesztje is lefutott.
- Következő lépés a tetőspoileres modellek ellenőrzésének bővítése.

## Tetőspoiler és hátsó üveg
- A kivágás az autókép ablakvonalához igazodik. Az üveg kitölti a réseket, a mért pontot képenként eltároljuk. A 68-as mélyebb kivágást kapott. A 38-asnál talált egyképpontos peremeltérést a vágóhatár bővítése javította.
- A tests/spoilers.cjs 30 modell három változatát és a gyári kép pontos visszaállítását ellenőrzi. A 22 tetőspoileres modellen a képkivágás alsó 37 sora változatlan. Chromium alatt ez és a tests/cups.cjs, tests/landscape.cjs is sikeres.
- Következő lépés a spoiler-előnézet ellenőrzése ültetett autókon és eltérő fényezésekkel.

## Futóműpróba a külső tuningnál
- Gyári, sport és ültetett futómű próbálható a fényezéssel és spoilerrel együtt. A kosárból külön kivehető, csak felszereléskor mentődik, továbbra is ingyenes. A garázs közvetlen beállítása megmaradt.
- Chromium alatt sikeres a tests/spoilers.cjs (30 modellen 270 kép és a gyári spoiler visszaállítása), tests/cups.cjs (előnézet, fedezethiány, visszavonás, díjmentes mentés, újratöltés és torna), tests/landscape.cjs (három fekvő méret). Fizikai iPhone-on nem teszteltük.
- Következő lépés a matricák kipróbálása a tuningmenüben, a meglévő garázsbeállítás megtartásával.

## Matricapróba és Grafit minta
- A külső tuningban négy képes választás érhető el (matrica nélkül, Naplemente, Sarki fény, Grafit). A garázsban azonnali maradt a csere, a boltban ingyenes és visszavonható a próba. A korábbi minták azonosítói változatlanok.
- Chromium alatt a tests/cups.cjs a felszerelt alkatrészek paneljének megnyitásával sikeres. Ellenőrizve a négy előnézet, külön kosártörlés, futómű megőrzése, mentés, díjmentesség, garázs és torna. A tests/landscape.cjs párhuzamos betöltési időtúllépés után külön futtatva mindhárom méreten sikeres. A tests/spoilers.cjs is sikeres.
- Következő lépés a matricák elhelyezésének ellenőrzése eltérő karosszériákon.

## Matricák illesztése
- A csíkok helyét és méretét a kerékközéppontok és a keréksugár határozzák meg. Enyhe áttetszőség engedi át a karosszéria árnyalatait. Tizenkét modell képét összehasonlítottam.
- A tests/decals.cjs az összes modellen ellenőrzi a három minta láthatóságát, eltérését és a karosszéria körvonalát gyári és ültetett futóművel, a képkockákból rajzolt modelleken a középre igazítást is. Chromium alatt sikeres, akárcsak a tests/spoilers.cjs, tests/landscape.cjs és tests/cups.cjs.
- Következő lépés a matricaikonok megjelenítése az autó saját ajtóján a kiválasztott fényezéssel.

## Ajtóközelik és összehasonlítás
- A négy matricaminta az aktív autó ajtaját mutatja a próbált fényezéssel és futóművel. A jelenlegi és a tervezett külső között a kosár megtartásával lehet váltani. Új választáskor az előnézet tér vissza.
- Chromium alatt sikeres a tests/decals.cjs (minden modellen eltérő minták gyári és ültetett futóművel, az első csíkozás széleinek vizsgálata), tests/cups.cjs (fényezés, visszavonás, összehasonlítás, vásárlás, mentés, torna), tests/spoilers.cjs és tests/landscape.cjs (három fekvő méret).
- Következő lépés a gyári felnik megjelenítése a saját autó kerékkivágásával a jelképes ikon helyett.

## Felnik az autó saját kerekén
- A választó mind a négy mintát az autó első kerekén mutatja. A kezdőautó gyári, ültetett és drag képéhez külön kerékközéppont tartozik. Ültetéskor a tuningfelni kör alakú marad.
- Chromium alatt sikeres a tests/wheels.cjs (minden modell gyári és ültetett futóművel, a kezdőautón további karosszériacsomagok, eltérő képek, a módosított terület középpontja és arányai), tests/decals.cjs, tests/spoilers.cjs, tests/landscape.cjs és tests/cups.cjs. Hat modell előnézeteit képen is ellenőriztem.
- Következő lépés a motorháztető-választó képes előnézete és illeszkedésének ellenőrzése.

## Motorháztető-próba
- A képes választó a saját autón mutatja a gyári, kiemelt és légbeömlős változatot. A rajzolás az autókép két pontján mért lejtéshez igazodik, a mérést képenként eltároljuk.
- Chromium alatt sikeres a tests/hoods.cjs (mindegyik modellen három eltérő kép, gyári és ültetett futómű, a módosítás nem ér a kép széléhez), tests/cups.cjs (gombok, árak, visszavonás, kosár, mentés és torna), tests/wheels.cjs, tests/spoilers.cjs, tests/decals.cjs és tests/landscape.cjs. Hat modell képeit külön is ellenőriztem.
- Következő lépés a karosszériacsomagok képes összehasonlítása.

## Karosszériacsomagok összehasonlítása
- Négy teljes oldalnézeti minta a tuningboltban. A kezdőautó Street és Widebody változata küszöböt és első toldatot kapott, így ültetve is megkülönböztethető a gyáritól.
- A motorháztető rajzolásakor jelentkező hibát a részben betöltött képek kihagyásával javítottam. A tests/wheels.cjs szimulálja ezt, minden modellen ellenőrzi a négy különböző képet, a széleket, az ültetést és a minták törlését.
- Chromium alatt a javítás után mind a hat csomag sikeres (wheels, cups, hoods, spoilers, decals, landscape). A kosár, fedezethiány, összehasonlítás, visszavonás és három fekvő méret is ellenőrizve.
- Következő lépés a tuningbolt görgetésének és a teljes autó előnézete elérhetőségének ellenőrzése kis fekvő kijelzőn.

## Külső tuning kis fekvő képernyőn
- A görgethető alkatrészek mellett látható marad a teljes autó, az összehasonlítás, az egyenleg és a vásárlás. Gyorsugrás a motor és a külső tuning között, kiegyensúlyozott ártördelés.
- Chromium érintésemulációval a tests/landscape.cjs sikeres 568×320, 667×375 és 844×390 méreten. A legkisebb méreten képen is ellenőriztem az elrendezést, a 300 ₡ vásárlást és az ingyenes visszaállítást érintéssel teszteltem. A tests/cups.cjs is sikeres. Fizikai iPhone-on nem teszteltem.
- Következő lépés a teljesítménytuning kosarának és teljesítményadatainak elérhetővé tétele görgetés közben.

## Motortuning kis fekvő kijelzőn
- A motoralkatrészek mellett görgetéskor látható marad a teljesítmény, a nyomaték, a kosár és a vásárlás. A tervezett változás külön sorban jelenik meg LE és Nm egységben. A hosszú tétellista külön görgethető.
- A tests/landscape.cjs Chromium érintésemulációval 568×320, 667×375 és 844×390 méreten sikeres. Kategóriaváltás, két tétel, összeg, törlés, visszavonás, külső tuning és verseny ellenőrizve. A tests/cups.cjs is sikeres. Az 568×320-as elrendezést képen ellenőriztem, fizikai iPhone-on nem.
- Következő lépés a tapadást és váltási időt módosító alkatrészek hatásának megjelenítése.

## Hajtás előnézete és váltási idő
- A kosár a gumi és kuplung folyamatos tapadási szorzóját a gyárihoz viszonyítva jelzi, a rövid rajtbónusz nélkül. A pontos váltás gyári, rövid és versenyváltóval 80, 60 és 40 ms. Hibás váltásnál maradt 350 ms. A váltás végén csak a képkocka fennmaradó idejében gyorsul az autó, így a korábbi időeredmények kissé eltérhetnek.
- Chromium alatt a tests/cups.cjs és tests/landscape.cjs sikeres. Három váltó, négy fordulatszám-határérték, 25/60/120 képkocka másodpercenként, három fekvő méret, kosár, visszavonás, vásárlás és torna. Az 568×320-as nézetet képen is ellenőriztem.
- Következő lépés a kuplung külön rajtbónuszának megjelenítése.

## Kuplung rajtbónusza
- A Hajtás részben a kuplung cseréjekor külön látszik az első 1,2 s rajtszorzójához adott érték. A verseny ugyanazt a bónuszt használja. A határt átlépő képkockán csak az időablakba eső, váltással meg nem szakított rész kapja a rajtszorzót. Ez kissé módosíthatja a futamidőket.
- Chromium alatt sikeres a tests/cups.cjs és a tests/landscape.cjs. A rajtszámítás külön tesztje négy kuplungszintet, három rajtszorzót, 24/25/60/120 időlépést másodpercenként és a határra eső váltást ellenőrizte. A vásárlás, visszavonás, torna és három fekvő méret is rendben volt.
- Következő lépés a nitró gyorsítási bónuszának és időkeretének előnézete.

## Nitró előnézete és fogyasztása
- A bolt a három másodperces keretet és a kapcsolható gyorsítási bónuszt (+22%, +38%, +55%) mutatja. A korábbi LE-számítás megmaradt. Gázelvétel és váltási szünet alatt nem fogy nitró. Az utolsó képkockán csak a maradék időre jár a bónusz, így a nitrós futamidők változhatnak.
- Chromium alatt a tests/cups.cjs és tests/landscape.cjs sikeres. Nitró nélküli és három felszerelt szint 25/60/120 időlépéssel másodpercenként, váltás, rajtbónusz, részleges kifogyás, kosár, fedezethiány, tornák és három fekvő méret ellenőrizve. Az 568×320-as nézetet képen is ellenőriztem.
- Következő lépés a verseny közbeni nitrókészlet grafikus kijelzése.

## Nitrószintjelző verseny közben
- A nitrógombon tíz szegmens, hátralévő idő és tényleges fogyást jelző fény látszik. Az utolsó másodpercben sárga a sáv. A hiányzó és az üres tartály külön jelzést kap. Új futamkor azonnal frissül a kijelzés és a gomb állapota.
- Chromium alatt a tests/cups.cjs és tests/landscape.cjs sikeres. Ellenőrizve a hiányzó, teli, fél-, negyed- és üres készlet, újratöltés, vásárlás, torna és három fekvő méret. 568×320-on két érintéssel egyszerre használtam a gázt és a nitrót kifogyásig, képen is ellenőriztem a sárga jelzést. Fizikai iPhone-on nem teszteltem.
- Következő lépés a felhasznált nitró idejének megjelenítése a futam eredménylapján.

## Nitró a futam eredménylapján
- Felszerelt nitrónál az eredménylap századmásodpercben jelzi a felhasznált és a megmaradt időt. A célba érés képkockájában a váltással töltött és a futam lezárása utáni idő nem fogyaszt nitrót.
- Chromium alatt sikeres a tests/landscape.cjs és tests/cups.cjs. Nitró nélküli és teljesen kiürített futam, újratöltés, részleges képkocka, váltás és kifogyás, torna és három fekvő méret ellenőrizve. Az eredménylapot 568×320 képen is ellenőriztem.
- Következő lépés a pontos és elhibázott váltások összesítése az eredménylapon.

## Váltások a futam eredménylapján
- A pontos, korai és késői váltások darabszáma alatt lenyitható a fokozat, a fordulatszám és a váltási idő. A játék a kijelzett egész fordulatszám alapján értékel. Váltás közben a második érintést figyelmen kívül hagyja. Az adatok futamonként nullázódnak.
- Chromium alatt sikeres a tests/cups.cjs és tests/landscape.cjs. Ellenőrizve 5899, 5900, 6800 és 6801 RPM, dupla váltás, ötödik fokozat, új futam, váltás nélküli eredmény, érintéses lenyitás, nitró, tornák és három fekvő méret.
- Következő lépés a váltási tartományba érkezés jól látható jelzése a váltógombon.

## Váltó- és rajtjelzés a pedálokon
- 5900–6800 RPM között zöld MOST jelzés, fölötte narancssárga figyelmeztetés, váltáskor és ötödikben külön felirat. A rajtnál a gázpedál jelzi a 3200–4600-as tartományt. A rajt értékelése is a kijelzett egész fordulatszámot használja.
- Chromium alatt sikeres a tests/cups.cjs és tests/landscape.cjs. Ellenőrizve a határok, kerekítés, váltási szünet, ötödik fokozat, nullázás, tornák, nitró és három fekvő képernyőméret. Fizikai telefonon nem teszteltem.
- Következő lépés a rajtfordulat és a rajt minőségének megjelenítése az eredménylapon.

## Rajtértékelés az eredménylapon
- A zöld lámpánál rögzített fordulatszám és a rajt minősítése a reakcióidő mellett látható. A 3200–4600 RPM tartományon kívül a legközelebbi határig szükséges korrekció is megjelenik. Új futamnál a mérés nullázódik.
- Chromium alatt sikeres a tests/cups.cjs és tests/landscape.cjs. Ellenőrizve a kerekítés, a két határérték, a rajtszorzók, az előző mérés törlése, a tornák, váltások, nitró és három fekvő méret. Fizikai iPhone-on nem teszteltem.
- Következő lépés a 60 lábas részidő összehasonlítása a korábbi legjobb rajttal autónként.

## Autónkénti 60 lábas rekord
- A garázs az aktív modell legjobb részidejét mutatja. Az eredménylap ezredmásodperces összehasonlítást ad. Bármely lezárt futam számít, ha az autó elérte a 18,288 méteres pontot. Megszakításkor nincs rekordmentés.
- A tests/cups.cjs és tests/landscape.cjs sikeres Chromium alatt. Ellenőrizve két modell, a kezdőautó két azonosítója, interpoláció, javítás, azonos és lassabb idő, hiányzó részidő, újratöltés, négy táv, tornák és három fekvő méret.
- Következő lépés a 60 lábas rekordhoz tartozó rajtfordulat megőrzése és megjelenítése.

## A 60 lábas rekord rajtfordulata
- Az első és a javított rekordhoz modellenként mentjük a zöld lámpánál mért fordulatot. A garázs és az eredménylap kiírja, a rajt előtt arany háromszög jelzi. Azonos vagy lassabb idő nem írja felül. Régi mentésnél az idő megmarad, mért fordulat nélkül nincs jelölő.
- Chromium alatt a tests/cups.cjs és tests/landscape.cjs sikeres. Két modell, eltérő és azonos idők, régi és nem egyező adatok, újratöltés, jelölő megjelenése és eltűnése, tornák, nitró és három fekvő képernyőméret ellenőrizve.
- Következő lépés az aktuális és rekordrajt fordulatszám-különbségének kijelzése az eredménylapon.

## Rajtfordulat összehasonlítása
- Visszaszámlálás alatt az autó 60 lábas rekordjához mért előjeles RPM-eltérés látszik. A célban rekordjavításkor is a korábbi rekordhoz viszonyítunk. Hiányzó rajtfordulat esetén nincs összehasonlítás.
- Chromium alatt a tests/cups.cjs és tests/landscape.cjs sikeres. Pozitív, negatív és nulla eltérés, rekordjavítás, azonos idő, régi mentés, autóváltás, újratöltés, gázadás és zöld lámpa ellenőrizve. Az 568×320-as képen a 900-as rekordhoz 1080 RPM mellett +180 RPM jelent meg.
- Következő lépés a 60 lábas részidő élő visszajelzése a mérési pont átlépésekor.

## Élő részidő
- A 60 lábas mérési pontnál futam közben megjelenik az idő és az autó korábbi saját rekordjához mért előny vagy hátrány. Hosszabb távokon a következő mérési pont ideje váltja. A célban és új rajtnál eltűnik.
- Chromium alatt a tests/cups.cjs és tests/landscape.cjs sikeres. Első, gyorsabb, azonos és lassabb részidő, autóváltás, négy táv, tornák és három fekvő méret ellenőrizve. Az 568×320-as tesztben az élő idő megegyezett az eredménylappal.
- Következő lépés a mérési pontok jelölése a verseny folyamatjelzőjén.

## Mérési pontok a versenysávon
- Távval arányos jelek mutatják a köztes méréseket. A következő aranyszínű, az elhagyott sötét. A sáv legfeljebb 100%-ig telik.
- A tests/cups.cjs ellenőrzi a pozíciókat és a kiemelést rajtkor és futam közben. Mindkét Chromium-teszt (cups és landscape) sikeres, három fekvő méretben sem volt túlcsordulás.
- Következő lépés a célig hátralévő méterek kijelzése.

## Hátralévő táv
- A Célig műszer egész métereket mutat, az utolsó 100 méteren aranyszínű. Csak a saját célba éréskor mutat nullát.
- Mindkét Chromium-teszt sikeres (cups és landscape). A szimuláció ellenőrizte a visszaszámlálást és a kiemelést, a fekvő nézet három méreten is elfért. 568×320-on mind a négy műszer tartalma elfért.
- Következő lépés az ellenfél célba érésekor fennmaradó távolság megjelenítése az eredménylapon.

## Célkülönbség és teljesített táv
- Vereségnél külön felirat jelöli az ellenfél idejét. A meglévő hátrány mellett látható a teljesített százalék, és a szín jelzi az eredményt.
- A cups és landscape Chromium-tesztek sikeresek. Álló autó, 75%, milliméteres különbség, holtverseny, tornák és három fekvő képernyőméret ellenőrizve.
- Következő lépés a célkülönbség grafikus ábrázolása az eredménylapon.

## Grafikus befutó
- Az eredménylapon két sáv mutatja a befutó pillanatát. A célkülönbség alapján nagyít, és felirattal jelzi a megjelenített szakaszt.
- A cups és landscape Chromium-tesztek sikeresek. Győzelem, vereség, holtverseny, négy eltérő célkülönbség és három fekvő méret ellenőrizve. A grafikon 568×320 méreten is elfért.
- Következő lépés a célfotóhoz az autók típusának feltüntetése az eredménylapon.

## Fekvő vezérlés és befutó
- Rajtindítástól mind a négy gomb látszik. Zöldig csak a gáz használható. A befutó sávjai mellett megjelennek a modellek.
- Chromium cups és landscape sikeres. A nitróteszt elsőre korán indult, zöld jelzéshez igazítva sikeres. Gombok mérete és takarás ellenőrizve 844×320, 667×280 és 568×250 nézetben.
- Pages még main. Következő lépés valódi iPhone-on ellenőrizni az elfordítást a javított verzióval.

## Többujjas pedálkezelés
- A gáz, fék és nitró külön követi az érintéseket. Az utolsó érintés vagy billentyű felengedése állítja le a vezérlést. Oldalelhagyás és új rajt törli az állapotot.
- Chromium cups és landscape sikeres. Kétujjas gáz, megszakított érintés, billentyűzet, oldalelhagyás, elfordítás és gáz+nitró együtt ellenőrizve.
- Következő lépés valódi iPhone-os próba, különösen Safari háttérbe küldése után. Pages továbbra is main.

## Megszakított futam
- Háttérbe kerüléskor és álló helyzetre váltáskor a visszaszámlálás vagy futam leáll. Új rajt indítható büntetés nélkül. A befejezett eredménylap megmarad.
- Chromium cups és landscape sikeres. Szimulált lapelrejtés kupában, ismételt pagehide, megszakítás menet közben, újraindítás, eredménymegőrzés és elfordítás ellenőrizve.
- Következő lépés a rajt előtti fordulatszám-visszajelzés javítása kis kijelzőn. Valódi iPhone-os próba még szükséges, Pages továbbra is main.

## Rajtfordulat kis kijelzőn
- A visszaszámlálás alatt nagyobb számokkal látható a fordulat. Szín és nyíl mutatja az irányt, a szám a zöld sávig hátralévő eltérést. Zöld lámpánál eltűnik.
- Chromium cups és landscape sikeres. Hat fordulatszám 900 és 7800 között, a határok, a zöld jelzés és az 568×320-as elrendezés ellenőrizve.
- Következő lépés a váltásjelző olvashatósága kis képernyőn. Valódi iPhone-os próba még szükséges. Pages forrása main.

## Váltásjelző
- Hat fény 4400 RPM-től, zöld 5900–6800 között, utána narancs. Nagyobb váltási utasítás, külön felirat váltáskor és ötödikben.
- Chromium cups és landscape sikeres. Határértékek, visszaeső fordulat, váltás, ötödik fokozat, befutó és három csökkentett magasságú fekvő nézet ellenőrizve.
- Következő lépés a váltás pontosságának rövid visszajelzése a futam közben. Valódi iPhone-os ellenőrzés még szükséges. Pages forrása main.

## Azonnali váltásértékelés
- Fokozatpár, színes minősítés és a megfelelő sávhoz mért eltérés jelenik meg. Pontos váltásnál a tényleges fordulat látszik. 1,5 másodperc után a pontos váltások aránya következik.
- Chromium cups és landscape sikeres. Határértékek, dupla érintés, ötödik fokozat, összesítés, reakcióidő és három fekvő méret ellenőrizve.
- Következő lépés a váltásonkénti eltérések hozzáadása a részletes eredménylaphoz. Pages forrása main, valódi iPhone-on még nincs tesztelve.

## Részletes váltási statisztikák
- A színezett sorok az élő kijelzővel azonos módon mutatják a fordulatszám-eltérést. A váltóhoz képest beállított többletkésleltetések összege is látható, hibátlan váltásoknál külön üzenet jelenik meg.
- Chromium cups és landscape sikeres. Mindhárom váltószint, ideális tartomány szélei, ±1 RPM, 540 ms összesített többlet, váltás nélküli futam és mobilos elrendezés ellenőrizve.
- Következő lépés a legnagyobb fordulatszám-eltéréshez célzott gyakorlási tipp. Pages továbbra is main, valódi iPhone-os próba még szükséges.

## Váltási tanács a befutónál
- A lenyitott váltási jelentés kiemeli a zöld sávtól legmesszebb eső váltást. Fokozatpár, korábbi vagy későbbi váltás és célfordulat segíti a következő próbát.
- Chromium cups és landscape sikeres. Korai, késői, azonos eltérés, hibátlan és váltás nélküli futam, mobilos kiemelés és elrendezés ellenőrizve.
- Következő lépés a legutóbbi futam rajtidejének összevetése az előző próbával ugyanazon autón és távon. Pages forrása main, valódi iPhone-os próba még szükséges.

## Előző mért rajt
- Autó és táv szerint mentjük a legutóbbi befejezett futam 60 lábas részidejét és a reakciót, ha mérhető volt. Az eredménylap mindkét változást külön mutatja. A rekordok változatlanul külön maradnak.
- Chromium cups és landscape sikeres. Újratöltés, kupa, autó- és távváltás, javulás, lemaradás, egyezés, hiányzó mérés és három fekvő méret ellenőrizve.
- Következő lépés az előző rajt fordulatszámának feltüntetése az összehasonlítás mellett. Pages továbbra is main. Valódi iPhone-os próba még szükséges.

## Rajtfordulat összehasonlítása
- Az előző mért rajt fordulatszáma, az előjeles eltérés és a két rajt tartománya is megjelenik azonos autón és távon. Hiányzó vagy hibás fordulatnál az időadatok továbbra is összevethetők.
- Chromium cups és landscape sikeres. Pozitív, negatív és nulla eltérés, határértékek, érvénytelen adatok, régi mentés, autó- és távváltás, három fekvő méret ellenőrizve.
- Következő lépés az előző rajt adatainak megjelenítése a távválasztásnál. Pages továbbra is main. Valódi iPhone-os próba még szükséges.

## Rajtelőzmény a távválasztásnál
- A kiválasztott autó és táv utolsó mért 60 lábas ideje mellett megjelenik a rendelkezésre álló reakcióidő és a rajtfordulat színnel és szöveggel jelölt tartománya. A kártya rajtkor eltűnik.
- Chromium cups és landscape sikeres. Újratöltés, távváltás, előzmény nélküli táv, rajtgomb és rekordfelirat 568×320 méreten is ellenőrizve.
- Következő lépés a rajtelőzmény és a saját rekord közti különbség kijelzése. Pages továbbra is main, valódi iPhone-os teszt még szükséges.

## Rajtelőzmény és rekordok
- A távválasztáskor látható az előző rajt eltérése az autó 60 lábas rekordjától és a játékos legjobb reakcióidejétől. Azonos időnél rekordjelzés, hiányos vagy ellentmondásos adatoknál csak a mért idő jelenik meg.
- Chromium cups és landscape sikeres. Rekord, lemaradás, hiányos adatok, távváltás, újratöltés, három fekvő méret és a kártya pályán belüli elhelyezése 568×320-on ellenőrizve.
- Következő lépés a rajtelőzmény összecsukhatóvá tétele, hogy a pálya teljesen látszódjon. Pages továbbra is main. Valódi iPhone-os teszt még szükséges.

## Összecsukható rajtelőzmény
- Az Előző rajt gomb csak elérhető mérésnél látható. Érintéssel és billentyűzettel nyitható, Escape-pel bezárható. Távváltáskor bezárul, rajtkor a gomb is eltűnik.
- Chromium cups és landscape sikeres. Három fekvő méret, 568×320-on távváltás, újratöltés, érintés, billentyűzet, rekordfelirat és rajtgomb ellenőrizve.
- Következő lépés a versenymenüben a legutóbb választott szabad táv megőrzése újratöltéskor. Pages továbbra is main. Valódi iPhone-os próba szükséges.

## Sima verseny távjának megjegyzése
- A távválasztás azonnal mentődik. A kupa nem írja felül. Hiányzó vagy érvénytelen távnál a negyedmérföld az alapérték. A garázs rekordlistájában nyíl jelöli a választást.
- Chromium cups és landscape sikeres. Futam nélküli újratöltés, kupaváltás, garázsjelölés, törlés megszakítása és új játék, három fekvő méret ellenőrizve.
- Következő lépés a versenytáv kiválasztása közvetlenül a garázs rekordlistájából. Pages továbbra is main, valódi iPhone-os teszt még szükséges.

## Távválasztás a garázsból
- A rekordlista sorai érintéssel és billentyűzettel megnyitják a kiválasztott sima versenyt. A táv mentődik, a rajt külön indítható. A kupák és a sima versenyek közös megnyitási logikát használnak.
- Chromium cups és landscape sikeres. Mind a négy táv, változatlan rekordok és kupafordulók, három fekvő méreten érintés és legalább 44 px magas gomb ellenőrizve.
- Következő lépés a garázsban a rekordhoz tartozó autó megjelenítése új győztes rekordoknál. Pages továbbra is main. Valódi iPhone-os próba szükséges.

## Rekordtartó autók
- A garázs az új győztes rekordokhoz elmenti és kiírja a modell nevét az azonosító alapján. Azonos időnél megmarad a korábbi autó. Régi vagy hibás adatból nem következtetünk a modellre.
- Chromium cups és landscape sikeres. Négy táv, modellváltás, azonos, jobb és rosszabb idő, hibás azonosító, újratöltés, új játék és három fekvő méret ellenőrizve.
- Következő lépés az új rekordhoz tartozó teljesítmény megőrzése a garázsban. Pages továbbra is main, valódi iPhone-os ellenőrzés szükséges.

## Rekordkori teljesítmény
- A garázs az új győztes rekordok mellett megőrzi az akkori lóerőt és nyomatékot. A régi mentések hiányzó értékeit nem pótolja az aktuális tuningból.
- Chromium cups és landscape sikeres. Négy táv, motorcsere, lassabb győzelem, újratöltés, hiányos adatok, új játék és három fekvő méret ellenőrizve.
- Következő lépés az azonos autó aktuális és rekordkori teljesítményének összevetése. Pages továbbra is main. Valódi iPhone-os teszt szükséges.

## Teljesítményváltozás a rekord óta
- A garázs ugyanazon autó rekordkori értékei mellett előjellel és színnel mutatja a jelenlegi lóerő és nyomaték eltérését. A hiányos adatokból csak az összevethető értékeket használja.
- Chromium cups és landscape sikeres. Eltérő autó, vegyes előjelek, egyezés, hiányos adat, motorcsere, újratöltés, 568×320-as rekordlista és három fekvő nézet ellenőrizve.
- Következő lépés a kiválasztott táv rekordjának összevetése a tuningkosár tervezett teljesítményével. Pages továbbra is main. Valódi iPhone-os próba szükséges.

## Rekord és tervezett tuning
- A kosár a kiválasztott sima versenytávon ugyanazzal az autóval elért rekordhoz is mutatja a tervezett LE és Nm eltérését. Az utolsó módosítás törlésekor eltűnik. Frissült az offline gyorsítótár verziója.
- Chromium landscape és cups sikeres. Az új tesztben javítottam az újratöltés utáni menüválasztást. Azonos és gyengébb motor, kosárból törlés és a rekord megőrzése ellenőrizve.
- Következő lépés a rekordidő feltüntetése az összehasonlítás mellett és a kosár ellenőrzése kis fekvő kijelzőn. Valódi iPhone-os próba szükséges.

## Rekordidő a tuningkosárban
- A táv mellett látszik a rekordidő. A módosított terv összehasonlításakor a kosár visszagördül a tetejére, az értékek együtt maradnak a mértékegységgel.
- A Chromium cups és landscape tesztek sikeresek. 568×320-as nézetben ellenőrizve a rekordidő, a görgetés utáni motorcsere, a fejléc alatti láthatóság és a vízszintes túlcsordulás.
- Következő lépés több alkatrész együttes cseréjénél a vásárlás és a kosár kezelhetőségének vizsgálata alacsony fekvő nézetben. Valódi iPhone-os próba még szükséges.

## Több alkatrész a tuningkosárban
- A fejléc jelzi a tételszámot és az árat. Törléskor a lista megőrzi a görgetési helyet a rövidebb lista határáig.
- Chromium cups és landscape sikeres. Három fekvő méretben ellenőrizve az 1–4 tétel, a fedezethiány, a lista végéről törlés, a vízszintes túlcsordulás és a visszaállítás. Az 568×320-as képen a vásárlási gomb is látszik.
- Következő lépés a külső tuning kosarában is jelezni a tételszámot és tesztelni a festés és spoiler együttes vásárlását. Valódi iPhone-os próba szükséges.

## Külső tuning kosara
- A kosár fejlécében megjelenik a tételszám, a végösszeg és az esetleges ingyenes cserék száma.
- Chromium cups és landscape sikeres. Festés és spoiler együtt 650 ₡, festés törlése után 400 ₡ három fekvő méretben. Ellenőrizve a közös vásárlás, egyenleg, ingyenes csere és a későbbi spoilerfrissítés utáni újratöltés.
- Következő lépés a külső tuning fedezethiányának és az olcsóbb csomagra váltásnak a tesztelése. Valódi iPhone-os próba szükséges.

## Segítség kevés kreditnél
- Mindkét tuningkosárban megjelenik az új végösszeg azoknál a tételeknél, amelyek egyenkénti elhagyásával már megvehető a többi alkatrész. A játék nem töröl automatikusan.
- Chromium cups és landscape sikeres. Tesztelve a turbó kivétele, a külső tuning 600 kredites hiánya, az olcsóbb csomag és a pontosan elegendő egyenleg.
- Következő lépés több lehetséges tétel elhagyásakor a legkevesebb kiadást feladó választás kiemelése és a mobilos olvashatóság vizsgálata. Valódi iPhone-os próba szükséges.

## Kosárjavaslatok összehasonlítása
- Több lehetőségnél csillag és arany keret jelöli a kerethez legközelebbi megfizethető végösszeget adó törlést. Rövidebb, külön soros feliratok mindkét kosárban.
- Chromium cups és landscape sikeres. Ellenőrizve öt külső tétel, több és egyetlen törlési lehetőség, kiemelés eltűnése, egysoros árak három fekvő méreten.
- Következő lépés az azonos árú javaslatok és a kredithiány több tétel törlésével történő megoldásának tesztelése. Valódi iPhone-os próba szükséges.

## Több tétel együttes kihagyása
- Ha egy törlés kevés, mindkét kosár javaslatot ad a lehető legtöbb tétel megtartásával, majd a kerethez legközelebbi végösszeggel. Az ingyenes tételek maradnak. Nincs automatikus törlés.
- Chromium cups és landscape sikeres. Azonos árú javaslatok, több tétel, újraszámítás és három fekvő nézet ellenőrizve. Külön 903 esetben teljes kombinációkereséssel is egyezett a darabszám és összeg.
- Következő lépés a javasolt összeállítás egyérintéses előnézete visszavonással. Valódi iPhone-os próba szükséges.

## Visszavonható kosárelőnézet
- Mindkét kosárban megérinthető a több tétel kihagyására vonatkozó javaslat. Az Eredeti kosár gomb a következő kosármódosításig visszaállítja a tervet. A vásárlás külön művelet.
- A Chromium cups és landscape sikeres. Három fekvő méreten 5600-ról 2000 kreditre váltás és visszavonás, külső tuningnál pontosan 1050 kredites keret, változatlan egyenleg és a festés visszaállítása ellenőrizve.
- Következő lépés az előnézetből indított vásárlás, újratöltés és autóváltás tesztelése. Fizikai iPhone-os próba szükséges.

## Kosárelőnézet és mentés
- A visszavonás megmarad az azonos előnézet újrarajzolásakor. A két kosár külön kezeli az eredeti összeállítást, amely csak memóriában él. Vásárlás és autóváltás után a korábbi terv nem állítható vissza az adott kosárban.
- Chromium cups és landscape sikeres. Külső előnézet újrarajzolása, 2000 kredites váltó és kuplung vásárlása, 500 kredit maradvány, újratöltés és autóváltás ellenőrizve. A teszt új karakter után újratölti az oldalt a friss állapothoz.
- Következő lépés két párhuzamos kosár előnézetének és vásárlás utáni fedezetének ellenőrzése. Fizikai iPhone-os próba szükséges.

## Két aktív tuningkosár
- A másik kosár vásárlása után a már csökkentett tervhez is kérhető új előnézet, ha több tételt kell elhagyni. A visszavonás a legelső összeállítást hozza vissza.
- Chromium cups és landscape sikeres. Ellenőrizve a 7100 → 2300 → 700 kredites előnézet és teljes visszavonás, két párhuzamos előnézet, mindkét vásárlási irány, fedezethiány, mentés és újratöltés.
- Következő lépés a két kosár együttes árának és a közös keret hiányának jelzése vásárlás előtt. Valódi iPhone-os próba szükséges.

## Közös tuningkeret
- Két nem üres kosár esetén mindkettőben látszik az együttes ár és a maradék vagy hiányzó kredit. A külön megfizethető kosár továbbra is megvásárolható.
- Chromium cups és landscape sikeres. Ellenőrizve 400 kredit hiány, pontos fedezet, 1150 kredit maradvány, vásárlás és visszaállítás utáni eltűnés, három fekvő méretben a sorok szélessége.
- Következő lépés a két kosár közötti gyors váltás a közös összeg megérintésével. Valódi iPhone-os próba szükséges.

## Gyors váltás a kosarak között
- A közös ár gombként a másik tuningkosárhoz görget, és oda helyezi a fókuszt. Nyíl jelzi az irányt, a felolvasott címke tartalmazza a célt és az összegeket.
- Chromium cups és landscape sikeres. Három fekvő méretben mindkét irányban ellenőrizve a fókusz, a legalább 44 px magas gomb érinthetősége, a külső kosár összege és az egyenleg.
- Következő lépés a kosárváltás tesztelése hosszú listával és aktív költségkeret-előnézettel. Fizikai iPhone-os próba szükséges.

## Hosszú kosarak közötti váltás
- A váltógomb mutatja a célkosár tételszámát, a felolvasott címke az aktív előnézetet is jelzi. Váltás után a belső lista az elejére áll, hogy a rögzített összeg alatt látható maradjon a gomb.
- Chromium cups és landscape sikeres. Három fekvő méretben öt külső tétel, aktív teljesítmény-előnézet, görgetés utáni oda-vissza váltás, gombszélek, fókusz, egyenleg és visszavonás ellenőrizve.
- Következő lépés a kosárváltás és az előnézet ellenőrzése képernyőfordítás után. Fizikai iPhone-os próba szükséges.

## Képernyőfordítás és visszatérés
- Fekvő nézetbe visszatérve a kijelölt kosárváltó gomb visszakapja a fókuszt. Álló nézetben a játék jelzi a megmaradt előnézetet vagy a futam büntetés nélküli újraindítását. A rejtett rajtgomb nem indíthat futamot.
- Chromium cups és landscape sikeres. Három fekvő méreten összesen kilenc oda-vissza fordítás aktív előnézettel, kosárváltás, vezérlők láthatósága, megszakítás és új rajt ellenőrizve.
- Következő lépés a gáz és fék felengedésének vizsgálata elfordítás közben, többujjas vezérléssel. Fizikai iPhone-os próba szükséges.

## Gáz és fék többujjas használata
- A lenyomott gáz és fék világos belső keretet kap. A jelzés az utolsó aktív érintés vagy billentyű felengedésekor, illetve megszakításkor törlődik.
- Chromium cups és landscape sikeres. Két egyidejű érintés, megszakítás nyomva tartott szóközzel, képernyőfordítás mindkét pedál lenyomásakor, majd új rajt 0 km/h-val ellenőrizve.
- Következő lépés a nitró visszajelzésének és kifogyásának ellenőrzése nyomva tartott gáz mellett. Fizikai iPhone-os próba szükséges.

## Nitró és gáz összehangolása
- Gáz nélkül nyomott nitrónál a gomb sárga kerettel és GÁZT! felirattal jelez. Kifogyáskor a nitró bemenete törlődik, a gáz aktív marad.
- Chromium cups és landscape sikeres. Ellenőrizve a teljes 3,0 másodperces töltet gáz nélkül, a második ujjal indított gyorsítás, az alacsony szint, a kifogyás, a lenyomott gáz és a futam utáni jelentés.
- Következő lépés a nitró szakaszos használatának ellenőrzése gázfelengedés és újragyorsítás közben. Fizikai iPhone-os próba szükséges.

## Szakaszos nitróhasználat
- Aktív nitrónál a gomb a felszerelt rendszer százalékos többletét jelzi. Az utolsó másodpercben a hátralévő idő is sárga. A felolvasott címke követi az állapotot.
- Chromium cups és landscape sikeres. Nyomva tartott nitró mellett billentyűs gázfelengedés után 250 ms alatt változatlan maradt a töltet, érintéses újragyorsításkor folytatódott a fogyasztás. Kifogyás és futamjelentés ellenőrizve. 568×320-as képen a +22% és 0,9 s olvasható.
- Következő lépés a magasabb nitrófokozatok és a váltás közbeni kijelzés vizsgálata. Fizikai iPhone-os próba szükséges.

## Nitró sebességváltás közben
- A nyomva tartott nitró és gáz mellett a váltás kezdetén azonnal megjelenik a VÁLTÁS felirat. A felolvasott címke is jelzi a szünetet. A gyorsítás visszatérésekor újra a felszerelt fokozat százaléka látszik.
- Chromium cups és landscape sikeres. Mindhárom fokozatnál (+22%, +38%, +55%) ellenőrizve a kijelzés, a váltás alatt megmaradó 3 s töltet, a váltást követő 0,01 s fogyasztás és az alapállapot visszaállása.
- Következő lépés a váltás alatt felengedett nitró és a töltet utolsó pillanatában végzett váltás vizsgálata. Fizikai iPhone-os próba szükséges.

## Nitró felengedése váltáskor
- A nitrógomb az első lenyomáskor és az utolsó érintés felengedésekor azonnal frissül. Váltás alatt felengedve a VÁLTÁS jelzés rögtön eltűnik.
- Chromium cups és landscape sikeres. Mindhárom fokozaton 5 ms maradék töltet felengedve megmarad, nyomva tartva csak váltás után fogy el. Ellenőrizve a gyorsítás mértéke, a gáz és az üres tartály jelzése.
- Következő lépés a nitró újbóli lenyomása ugyanazon váltáson belül, több érintéssel és megszakítással. Fizikai iPhone-os próba szükséges.

## Nitró ismételt aktiválása
- A nitró jelzése gázfelengedéskor és váltás alatti újragyorsításkor azonnal frissül. Futam közben az N billentyű nyomva tartása is aktiválja a felszerelt nitrót.
- Chromium cups és landscape sikeres. Mindhárom fokozaton szimulált megszakítás, ismételt lenyomás, két érintés, érintés és billentyű együttes használata, Ctrl+N mellőzése, váltás alatti töltet és utána 0,01 s fogyás ellenőrizve.
- Következő lépés a verseny előtti irányítási súgó frissítése az új billentyűvel és érintéses tippekkel. Fizikai iPhone-os próba szükséges.

## Irányítási súgó
- A rajt melletti kérdőjel megnyitja az érintéses és billentyűzetes útmutatót. A nitró erejét és időtartamát az autó alapján mutatja, felszerelés nélkül a Hajtás részhez irányít. A pedálok billentyűparancsait a képernyőolvasó is elérheti.
- Chromium cups és landscape sikeres. A kis nézetben rejtett bezárógomb javítása után három fekvő méreten ellenőrizve a nyitás és bezárás, nitróval a +22% és 3 s, Escape és a súgógomb elrejtése rajtkor.
- Következő lépés az útmutató ellenőrzése elfordításkor és erősebb nitróval. Fizikai iPhone-os próba szükséges.

## Súgó visszaállítása fordítás után
- Fekvő nézetbe visszatérve újra megnyílik az előzőleg nyitott útmutató a korábbi görgetési helyen. A Bezárás gomb görgetéskor is elérhető. A rajt és a váltás fordulatszámai a játék beállításaiból érkeznek.
- Chromium cups és landscape sikeres. A +38% és +55% nitró, a két fordulatszám-tartomány, három szélességen 220 px magas nézetben a visszagörgetés, a megmaradt táv és a bezárás ellenőrizve.
- Következő lépés a rajt előtti súgó kiegészítése a felszerelt váltó pontos váltási idejével. Fizikai iPhone-os próba szükséges.

## Váltási idő a rajt előtti súgóban
- A felszerelt váltó neve mellett a játék számításából látható a pontos váltás ideje és a korai vagy késői váltás többletideje.
- Chromium cups és landscape sikeres. Mindhárom váltó (80, 60, 40 ms), 350 ms hibás váltás, eltérő bolti kiválasztás és elfordítás után három szélességen 220 px magas nézetben ellenőrizve.
- Következő lépés a futam végén az elvesztett váltási idő és a rajt előtti útmutató összekapcsolása. Fizikai iPhone-os próba szükséges.

## Futam utáni váltási útmutató
- A hibás váltást tartalmazó jelentésből közvetlenül megnyitható az útmutató. A súgó elején szerepel az aktuális futam váltási többletideje és a legnagyobb fordulatszám-eltéréshez tartozó tanács. Pontos váltásoknál pozitív visszajelzést ad.
- Chromium cups és landscape sikeres. Ellenőrizve a 270 ms többlet, a jelentéssel egyező tipp, a jelentés nyitva maradása és a korábbi összegzés hiánya újratöltés vagy váltás nélküli futam után.
- Következő lépés több hibás és kizárólag pontos váltást tartalmazó futamok súgójának tesztelése. Fizikai iPhone-os próba szükséges.

## Részletes váltási visszajelzés
- Hibátlan váltások után is megnyitható az útmutató a jelentésből. A súgó mutatja a pontos, korai és késői váltások számát, hibánál pedig a legnagyobb eltéréshez tartozó fokozatot, fordulatot és váltási időt.
- Chromium cups és landscape sikeres. Három hibás váltásnál 810 ms többlet és a 7300 RPM-es 3→4 váltás kiemelése ellenőrizve. A következő négy pontos váltás után az előző tipp eltűnt.
- Következő lépés a részletes összegzés ellenőrzése kis fekvő nézetben képernyőfordítás után. Fizikai iPhone-os próba szükséges.

## Visszatérés a futamértékeléshez
- A súgó rögzített fejlécéből az Értékelés gombbal vissza lehet ugrani a váltási összegzéshez. A gomb csak értékelés esetén látható. Alacsony kijelzőn tömörebb az összegzés.
- Chromium cups és landscape sikeres. 568×220 képernyőn elfordítás után a görgetési hely, változatlan szöveg, fókusz, a teljes értékelés láthatósága és a vízszintes túlcsordulás ellenőrizve.
- Következő lépés a rajt fordulatszámának és reakcióidejének összekapcsolása a futam utáni vezetéstechnikai tanácsokkal. Fizikai iPhone-os próba szükséges.

## Rajttanács a futamjelentésben
- Fordulatszámhoz igazított tipp és reakcióhátrány ezredmásodpercben. Előre nyomott gáznál és kimaradt gázadásnál külön útmutatás.
- Chromium cups és landscape sikeres. A 230 ms eltérés, rekord, két mérés nélküli eset, törlés és túlcsordulás ellenőrizve. Az első futásban a részidő helyett a tanácsot találta meg a teszt, külön aside elemre váltva javítva.
- Következő lépés a rajttipp megjelenítése az útmutatóban és próba valódi iPhone-on.

## Rajtértékelés az irányítási útmutatóban
- Külön blokk mutatja a rajtfordulatot, a reakciót és a futamjelentés tanácsát. Váltás nélküli futam után az Értékelés gomb a rajthoz ugrik.
- Chromium cups és landscape sikeres. Ellenőrizve a szövegegyezés, az 568×220-as nézet elfordítás után, a vízszintes túlcsordulás, a fókusz és az értékelés elrejtése újratöltés után.
- Következő lépés a nitró kihasználtságának értékelése a futamjelentésben. Fizikai iPhone-os próba még szükséges.

## Nitróhasználat értékelése
- A futamjelentés és a súgó százalékos értékelést és használati tanácsot mutat. A felhasznált és a maradék idő ugyanabból a századmásodpercre kerekített értékből számolódik.
- Chromium cups és landscape sikeres. Ellenőrizve a 0%, 50%, 99,7%, 100%, a kerekítés, a súgó egyezése, a túlcsordulás és a visszaállítás.
- Következő lépés az első nitróhasználat idejének kijelzése a jelentésben. Fizikai iPhone-os próba még szükséges.

## Az első nitróhasználat
- A jelentés és a súgó mutatja az első tényleges fogyasztás futamidejét és fokozatát. A mérés figyelembe veszi a váltási szünetet és a célvonalat.
- Chromium cups és landscape sikeres. Ellenőrizve a rajtkori 0 ms, váltás után 1,020 s második fokozatban, ismételt használat, cél előtti megszakítás, új futam és a fekvő nézet.
- Következő lépés a nitró kifogyási idejének jelzése. Valódi iPhone-os próba szükséges.

## A nitró kifogyása
- A jelentés és a súgó mutatja a kifogyás időpontját és fokozatát. A százalék a tényleges fogyasztást követi, így az 1–4 ms maradék sem számít üres tartálynak.
- Chromium cups és landscape kétszer sikeres. Ellenőrizve a váltás utáni kifogyás (5,025 s, harmadik fokozat), a célvonal, a kerekítés, az új futam és a fekvő nézet.
- Következő lépés a futam közbeni nitrómérő kerekítésének ellenőrzése és próba valódi iPhone-on.

## Nitrómérő az utolsó másodpercben
- A mérő az utolsó másodpercben századokat mutat, 0,01 s alatt külön jelzést ad. A képernyőolvasó címkéje jelzi az alacsony szintet. A gomb csak kifogyáskor tilt le felszerelt nitrónál.
- Chromium cups és landscape sikeres. Az 1, 5 és 10 ms értékek, az egy másodperces határ, az akadálymentes címke és a felirat elférése ellenőrizve.
- Következő lépés a váltásjelző olvashatóságának ellenőrzése a legkisebb fekvő nézetben. Valódi iPhone-os próba még szükséges.

## Váltásjelző kis fekvő kijelzőn
- Nagyobb váltógombfelirat és tömörebb fordulatszámjelzés. Az ideális és késői váltást eltérő háttér és szöveg jelzi. A képernyőolvasó címkéje a fokozatot is tartalmazza.
- Chromium cups és landscape sikeres. 568×220 méretben képen is ellenőrizve az egysoros kijelzés és a négy kezelőgomb. Mindegyik legalább 44×44 képpont, középen érinthető.
- Következő lépés a kis magasságnál összemenő versenypálya nagyítása a kezelőszervek megtartásával. Valódi iPhone-os próba szükséges.

## Nagyobb versenypálya kis fekvő kijelzőn
- Legfeljebb 320 px magasságnál futam közben tömörebb fejléc és egysoros műszerek, külön RPM jelöléssel. A teljes képernyő ikonja középre került.
- Chromium cups és landscape kétszer sikeres. 568×220-as képen a pálya 51 helyett 86 px magas, mind a négy gomb érinthető. A teszt ellenőrzi a műszerek és a pálya elférését.
- Következő lépés a kijelzőkivágás és az alsó biztonsági sáv szimulációja kis fekvő nézetben. Valódi iPhone-os próba szükséges.

## Kijelzőkivágás és alsó biztonsági sáv
- Fekvő nézetben a súgó és az autóelőnézet a biztonságos területen belül marad. Az előnézet lapozó- és bezárógombjai görgetéskor is láthatók, legalább 44 px magasak.
- Chromium cups és landscape sikeres. CDP-szimuláció 47 px bal, jobb és kétoldali margóval, 21 px alsó sávval. Ellenőrizve a négy versenygomb, a váltásjelzés, az előnézet lapozása és a súgó.
- Következő lépés a tuningkosár és a vásárlás ellenőrzése ugyanezekkel a margókkal. Valódi iPhone-os próba szükséges.

## Motortuning vásárlása alacsony kijelzőn
- 568×250-es nézetben a gomb 25 px-rel túlnyúlt a használható területen. A műszaki összesítő görgethető, a vásárlás és visszaállítás gombjai legalább 44 px magasak. 240 px magasságig a végösszeg együtt görgethető a tételekkel.
- Chromium cups és landscape sikeres. 568×220 és 568×250 képernyőn 47 px bal, jobb és kétoldali margó, 21 px alsó sáv mellett ellenőrizve a gombok elérése. Nitróvásárlás és verseny sikeres.
- Következő lépés a külső tuning kosarának hasonló ellenőrzése. Valódi iPhone-os próba még szükséges.

## Külső tuning kis fekvő nézetben
- 568×220-as nézetben a vásárlás gombja kilógott. Az összehasonlítás az előnézet mellé került, a gombok legalább 44 px magasak.
- Chromium cups és landscape sikeres. 568×220 és 568×250 képernyőn háromféle oldalmargó és 21 px alsó sáv mellett ellenőrizve a gombok elérése, az összehasonlítás, a motorháztető vásárlása és a gyári elem díjmentes visszaszerelése.
- Az első pedálpróba túl korán ellenőrizhette a féket. A teszt legfeljebb egy másodpercig vár a felengedésre, utána csak a billentyűzettel tartott gáz maradt aktív. A pedálkód változatlan.
- Következő lépés a spoilerek előnézetének és vásárlásának ellenőrzése ugyanezekkel a margókkal. Valódi iPhone-os próba szükséges.

## Spoilerválasztás és vásárlás
- A három minta kis fekvő kijelzőn egy sorban látszik. Kiemelt ár és magyarázat jelzi a gyári spoiler cseréjét.
- Chromium cups és landscape sikeres. A spoilers teszt a margók beállását megvárva kétszer sikerült. 568×220, három margóbeállítás, GT vásárlás 700 ₡, újratöltés, ingyenes visszaszerelés, 30 modell képi összehasonlítása és a 80-as modell gyári szárnyának eltűnése ellenőrizve.
- Következő lépés a felniminták és az ingyenes visszaváltás ellenőrzése kis kijelzőn. Valódi iPhone-os próba szükséges.

## Felniválasztás kis kijelzőn
- Alacsony fekvő nézetben két sorban látható a négy minta, kiemelt árral és az árkülönbség magyarázatával. Választáskor szükség esetén középre gördül a mintarács.
- Chromium wheels sikeres az automatikus igazítással, 568×220-as nézetben három margóbeállítással. Turbina 350 ₡, Drag wheelie további 400 ₡, újratöltés és négy díjmentes visszaváltás ellenőrizve. A spoilers, cups és landscape tesztek az igazítás előtt sikerültek.
- Következő lépés a matricaminták ellenőrzése kis kijelzőn. Valódi iPhone-os próba még szükséges.

## Matricák kis fekvő kijelzőn
- Két sorban látható a három matrica és a Nincs lehetőség. Kiválasztáskor szükség esetén középre gördül a rács. A felület jelzi, hogy a csere és az eltávolítás ingyenes.
- Chromium decals, wheels, spoilers, cups, hoods és landscape sikeres. 568×220-as nézetben három margóbeállítással ellenőrizve a gombok elérése, négy eltérő előnézet, összehasonlítás, Grafit felszerelése, eltávolítása és újratöltés után a változatlan egyenleg.
- Következő lépés a karosszériacsomagok előnézetének és vásárlásának vizsgálata kis kijelzőn. Valódi iPhone-os próba még szükséges.

## Karosszériacsomagok kis fekvő kijelzőn
- Két sorban látszik mind a négy minta. Kiválasztáskor szükség esetén középre gördül a rács, kiemelt az ár és külön szöveg magyarázza a beszámítást.
- Mind a hét Chromium-teszt sikeres. Az új kits teszt 568×220-as nézetben három margóbeállítással ellenőrzi az elérést, négy előnézetet, a fedezethiányt, a Street kit és Widebody vásárlását, újratöltést és díjmentes visszaváltást.
- Következő lépés a motorháztetők összehasonlítása ugyanezen a kis kijelzőn. Fizikai iPhone-os próba még szükséges.

## Motorháztetők kis fekvő nézetben
- A három minta egy sorban látszik, kiemelt árral. A motorháztető és a spoiler választója is középre gördül, ha kiválasztáskor kilógna.
- Mind a hét Chromium-teszt sikeres. 568×220-as nézetben három margóbeállítás mellett ellenőrizve az elérés és a három előnézet. A 300 ₡-es változat után a szellőzős további 200 ₡, újratöltés után is megmarad, a visszaszerelés ingyenes.
- Következő lépés a fényezés színmintáinak és a megvett színek visszaállításának vizsgálata. Valódi iPhone-os próba továbbra is szükséges.

## Fényezés kis fekvő nézetben
- A hét színminta 568×220-as nézetben két sorban elfér. A kiválasztott szín neve és ára vagy állapota külön sorba került. A paletta és az alkatrészminták közös görgetési logikát használnak.
- Mind a nyolc Chromium-teszt sikeres. Az új paint teszt három margóbeállítással ellenőrzi a gombok elérését, a hét különböző előnézetet, a visszavonást, az összehasonlítást, a 250 ₡-es vásárlást, az újratöltést és a díjmentes színcserét.
- Következő lépés a futóműállások előnézetének és mentésének ellenőrzése kis kijelzőn. Fizikai iPhone-os próba még szükséges.

## Futóműállások összehasonlítása
- A tuningáruházban a Gyári, Sport és Ültetett állás azonos kivágású kerékjárati előnézettel, közvetlenül választható. A minták és a legördülő lista együtt frissülnek.
- Mind a kilenc Chromium-teszt sikeres. Az új stance teszt 568×220-as nézetben három margóbeállítással ellenőrzi az elérést, az eltérő mintákat, az összehasonlítást, a visszavonást és a díjmentes felszerelés és gyári visszaállítás mentését.
- Következő lépés a futóműminták ellenőrzése eltérő karosszériákon, felnikkel és fényezéssel. Fizikai iPhone-os próba még szükséges.

## Futóműminták igazítása
- A kivágás minden futóműállásnál az adott modell tényleges kerékközéppontját követi. A gumi alján több hely marad, a korábbi minták törlődnek, ha nincs előnézet.
- Mind a kilenc Chromium-teszt sikeres. A wheels teszt minden modellnél 12 különböző képet ellenőriz három futóműállással és négy karosszéria-, felni- és színkombinációval. Az alsó képszél és a minták törlése is ellenőrizve.
- Következő lépés a garázsból végzett futómű- és matricacsere ellenőrzése függőben lévő tuningkosárral. Valódi iPhone-os próba még szükséges.

## Garázs és függőben lévő kosarak
- A garázsban végzett azonnali matrica- és futóműcsere megtartja mindkét kosarat. Az eredeti kosár visszaállítása is tiszteletben tartja az új beállítást.
- Mind a kilenc Chromium-teszt sikerült. A cups két kerethez igazított kosárral ellenőrzi a cseréket, a vásárlást, a visszaállítást, az egyenleget és az újratöltést.
- Következő lépés az autóváltás tesztelése függőben lévő kosarakkal. Valódi iPhone-on még szükséges a próba.

## Autóváltás és kosarak
- Az aktuális játékmeneten belül autónként megmarad a két kosár és a kerethez igazítás visszavonása. Eladáskor az eladott autó kosara törlődik. A mentésbe nem kerülnek ki nem fizetett tételek.
- Csak a kereskedés autógombjai kapnak kiválasztási eseménykezelőt, a garázs alkatrészlistája kimarad.
- Mind a tíz Chromium-teszt sikerült. A kezdeti kétértelmű elemválasztás javítása után a cups és a car-carts újra lefutott. Ellenőrizve a kétirányú váltás, vásárlás, eladás, visszavásárlás és újratöltés.
- Következő lépés a félretett kosarak jelzése a kereskedésben. Valódi iPhone-os próba még szükséges.

## Tuningkosarak a kereskedésben
- Az aktív és félretett kosarak tételszáma és teljes ára az autók kártyáján látszik. A díjmentes cseréket is megtalálja az új Tuningkosarak szűrő.
- A car-carts teszt ellenőrzi az üres listát, a vegyes és ingyenes kosarat, a keresést, az eladást és az újratöltést. Mind a tíz Chromium-teszt sikerült. A paint és a kits párhuzamos betöltési időtúllépés után külön futott le sikeresen.
- Következő lépés a tuningkosár közvetlen megnyitása a kereskedésből. Valódi iPhone-os ellenőrzés még szükséges.

## Kosár megnyitása a kereskedésből
- A kosárgomb kiválasztja az autót és a tuningbolt megfelelő kosarához görget. Vegyes kosárnál a teljesítmény az első. Az üres kosárlista és a sikertelen keresés külön üzenetet kapott.
- Mind a tíz Chromium-teszt sikeres. A car-carts 568 × 220 méreten ellenőrzi az aktív és félretett kosarakat, a fókuszt, a láthatóságot, az egyenleget és a keresés megőrzését.
- Következő lépés a két kosár közötti gyors váltás vegyes rendelésnél. Valódi iPhone-on még szükséges a próba.

## Közvetlen kosárválasztás
- A kereskedésben az Erő és Külső gombok külön mutatják a nem üres kosarak tételszámát és a megfelelő kosarat nyitják meg. A közös ár mellett megjelenik a hiányzó kredit is.
- Mind a tíz Chromium-teszt sikeres. A car-carts 568 × 220 méreten vizsgálja a gombméretet, a két célpontot, a bolton belüli váltást, az egyenleget és a 600 kredites hiány kijelzését.
- Következő lépés a kosarankénti részösszegek megjelenítése vegyes rendelésnél. Valódi iPhone-os ellenőrzés még szükséges.

## Kosarankénti árak
- A kereskedésben az Erő és Külső gomb az adott kosár árát is mutatja. Közös fedezethiány esetén a fizetős kosarak külön jelzik, melyik fér bele az egyenlegbe.
- Mind a tíz Chromium-teszt sikerült. A car-carts ellenőrizte a félretett és ingyenes tételeket, az árak elférését, a pontosan fedezett vásárlást és a másik kosár megmaradását.
- Következő lépés a kereskedésben a megfizethető kosarak szűrése. Fizikai iPhone-os próba még szükséges.

## Megfizethető kosarak
- A kereskedés szűrője külön vizsgálja a két kosár árát. Csak a látható tételeket összesíti, a drágább kosár tartalma megmarad. Ha egyik sem fér bele, kiírja a legkisebb hiányzó összeget.
- Mind a tíz Chromium-teszt sikerült a megszakadt feltöltés előtt. A car-carts ellenőrizte a keresést, a félretett kosarat, a pontos fedezetet, a vásárlás utáni frissítést és az ingyenes matricát nulla kreditnél.
- Következő lépés a versenyválasztó díjazásának ellenőrzése mind a négy távon. Fizikai iPhone-os próba még szükséges.

## Futamdíjak
- Sima futam előtt láthatók a díjak, az eredménylap külön jelzi a futamdíjban foglalt időbónuszt. A jóváírás szabálya változatlan. A tornákon az előnézet rejtett, így a korábbi 31 px túlcsordulás megszűnt.
- A cups és landscape Chromium-tesztek sikerültek. Ellenőrizve a négy táv győzelmi díja, az egyenleg, a vereség, a holtverseny és a tornadíj. A sima verseny rajtgombja 568×320, 667×375 és 844×390 méreten is elfér.
- Következő lépés az időbónusz határértékeinek tesztelése és a futam utáni egyenleg feltüntetése. Valódi iPhone-os próba még szükséges.

## Futam utáni egyenleg
- Az eredménylap a fődíjjal együtt jóváírt új egyenleget mutatja. Győzelemnél a nulla kredites időbónusz is látható. A díjszabás változatlan.
- A cups és a landscape Chromium-teszt sikerült. A kijelzett és mentett egyenleg egyezett a négy táv győzelmeinél, vereségnél, holtversenynél és a tornákon. Hét időértékkel ellenőriztük a kerekítést és a 22 mp-es határt.
- Következő lépés a rajt előtti időbónusz magyarázatának pontosítása és a kis kijelzős eredménylap ellenőrzése hosszú egyenlegekkel. Valódi iPhone-os próba még szükséges.

## Időbónusz és hosszú egyenleg
- Rajt előtt pontosabb bónuszleírás látható. Az irányítási súgó a kerekítést és a 20,5 mp-es győzelem díját is bemutatja. A hosszú egyenleg külön sorba kerül.
- A cups és landscape Chromium-teszt sikerült. 568 × 220 méreten a 12 számjegyű egyenleg elfért és egyezett a mentéssel. A rajtgomb 568 × 320, 667 × 375 és 844 × 390 méreten görgetés nélkül látszott.
- Következő lépés a tornadöntők fődíjának előzetes kijelzése a rajtnál. Fizikai iPhone-os próba még szükséges.

## Tornadöntők előnézete
- A döntő előtt a fődíj mellett megjelenik a futamdíjjal együtt járó minimális győzelmi összeg. Korábban a még szükséges győzelmek száma látszik.
- A cups és landscape Chromium-teszt sikerült. Mindhárom kupánál egyezik a minimum és az időbónusz összege a jóváírással. A három döntő három fekvő méreten is elfér a rajtgombbal együtt.
- Következő lépés a döntőbeli holtverseny és az újrafutás díjazásának külön tesztje. Valódi iPhone-os próba még szükséges.

## Holtverseny a döntőben
- Holtverseny után a cím újrafutást jelez. A döntő üzenete pontosítja, hogy a fődíj még megszerezhető. A már lezárt futam ismételt elszámolását a játék figyelmen kívül hagyja.
- A cups és landscape Chromium-tesztek sikerültek. Mindhárom döntőnél megmaradt a táv és a mentett forduló, holtversenyért nulla kredit járt, majd a győztes újrafutás után egyszer íródott jóvá a fődíj. Az ismételt elszámolási kísérlet nem módosította az állapotot.
- Következő lépés az újratöltést követő döntő és a vesztes újrafutás tesztelése. Fizikai iPhone-os próba még szükséges.

## Döntő folytatása újratöltés után
- A mentés kupánként jelzi a holtversenyes döntőt. A garázs, a versenycím és a rajtgomb újratöltés után is újrafutást jelez. Győzelem vagy vereség után a jelzés törlődik.
- A cups és landscape Chromium-tesztek sikerültek. Három egyszerre függő döntőt külön újratöltés után folytattunk. A vesztes újrafutások 180 kreditet adtak fődíj és trófea nélkül, az érintett kupa az első fordulóra állt vissza.
- Következő lépés a félbeszakított döntő újrafutásának ellenőrzése háttérbe váltáskor. Fizikai iPhone-os próba még szükséges.

## Megszakított döntők
- A holtversenyes döntő megszakításakor megmarad az ÚJRAFUTÁS felirat. A játék visszatéréskor a rajtgombhoz görget, és külön jelzi a döntő büntetés nélküli újraindítását.
- A cups és landscape Chromium-tesztek sikerültek. Három kupában szimuláltuk a háttérbe váltást visszaszámláláskor és zöld jelzés után. Az állapot és a mentés változatlan maradt, a pedálok eltűntek, az újrafutás gombja 568 × 220 méreten elérhető volt.
- Következő lépés a háttérbe váltás és a telefon elfordításának együttes ellenőrzése. Valódi iPhone-os próba még szükséges.

## Háttérbe váltás és elfordítás
- Az álló nézet akkor is jelzi a megszakítást, ha a játék már az elfordítás előtt háttérbe került. A holtversenyes döntőnél külön jelzi a fődíj megmaradását. Rejtett oldalon nem indul új futam.
- A cups és landscape Chromium-teszt sikerült. Szimuláltuk mindkét eseménysorrendet visszaszámláláskor és zöld után. A mentés változatlan maradt, a gáz felengedett, a rajtgomb 568 × 220 méreten is elérhető volt.
- Következő lépés a többujjas gáz- és nitróhasználat ellenőrzése megszakítás és újrarajtolás után. Fizikai iPhone-os próba még szükséges.

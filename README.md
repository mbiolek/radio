# Rádio

Česká internetová rádia jako instalovatelná webová aplikace. [Otevřít přehrávač](https://mbiolek.github.io/radio/).

## Použití

- Vyberte stanici a spusťte poslech. Srdíčko přidá ikonu stanice do spodní lišty.
- Android a tablet s Chrome používají nabídku **Instalovat aplikaci**. Na iPhonu nebo iPadu použijte v Safari **Sdílet → Přidat na plochu**.
- V nastavení **Auto a zvuk** lze nastavit kvalitu, náhradní streamy a udržení rozsvíceného displeje. Zámek displeje vyžaduje HTTPS a podporu v popředí.
- Interpret a skladba se zobrazí, pokud je stream poskytne přes Icecast nebo ICY a prohlížeč k nim získá přístup. Sloupce jsou dekorativní animace.

## Vývoj

Statické soubory v kořeni, bez závislostí a sestavování. Pro úplný lokální provoz použijte HTTP server na localhostu. GitHub Pages používají větev main a kořen repozitáře. Při změně souborů aplikace zvyšte verzi mezipaměti v sw.js. Service worker ukládá prostředí aplikace, živý zvuk vyžaduje internet.

## Změny ve verzi 1.4.1

- Nahrazeny dvě nefunkční adresy Rádia Impuls adresou z oficiálního přehrávače. Staré adresy se odfiltrují i z uloženého katalogu.
- Oblíbené stanice se zobrazují jako ikony při běžném poslechu. Tlačítka pro přístup k seznamům zůstávají dostupná a lišta se na nízkých displejích zmenší.
- Po návratu připojení se znovu zkouší první stream podle nastavené kvality. Přepnutí stanice zastaví animaci před navázáním nového přehrávání.
- Zpřesněno zpracování metadat, obnovení po vadné uložené hodnotě oblíbených a aktualizace mezipaměti PWA.
- Základ vzhledu, barevné motivy a instalační ikony pocházejí z dodané verze 1.4.

## Testy 10. prosince 2026

| Kontrola | Výsledek |
| --- | --- |
| Integrita vstupního ZIP | SHA-256 odpovídá metadatům Google Disku. |
| 25 původních streamů | 23 odpovědí 200 se zvukovými daty, dvě adresy Impulsu vracely 404. |
| Nová adresa Impulsu | HTTP 200, audio/mpeg, přes 180 kB za osm sekund. |
| JavaScript | Syntaktická kontrola skriptu přehrávače a service workeru prošla. |
| Simulace v Node.js | Prošlo načtení 13 předvoleb, oprava poškozených oblíbených, spodní lišta, volba streamu Impuls, přechod offline/online, skladba a interpret a pozastavení. |
| Mobil a tablet | Fyzické zařízení nebylo součástí tohoto ověření. Je třeba ověřit instalaci v Safari/Chrome a chování zámku displeje při změně aplikace. |

Streamy a loga poskytují externí zdroje, jejich dostupnost se může měnit.


### Ověření veřejné verze

- GitHub Pages vrátily HTTP 200 pro přehrávač, manifest, service worker a obě ikony. Kontrolní součet nasazeného HTML odpovídal ověřenému souboru.
- V Chrome se Evropa 2 připojila k živému MP3 streamu (128 kb/s). Po přidání mezi oblíbené se její ikona zobrazila ve spodní liště.
- [První běh GitHub Pages](https://github.com/mbiolek/radio/actions/runs/48606060729)

## Změny ve verzi 1.5.0

- Spodní navigaci nahrazují samotné ikony oblíbených stanic. Delší řada se posouvá vodorovně.
- Ozubené kolečko obsahuje záložky Pozadí a Rádia. V Rádiích lze otevřít vlastní seznam, přidávat stanice a tlačítky Dříve a Později měnit pořadí oblíbených. Pořadí se ukládá v prohlížeči.
- Loga v přehrávači, seznamu i oblíbených mají prostorové dlaždice. Barevná dlaždice s názvem se používá také jako náhrada nedostupného loga.
- Kontrola syntaxe a simulace v Node.js ověřily skrytí prázdné spodní lišty, posun oblíbených v obou směrech, uložení pořadí, volbu streamu, výpadek a metadata.

## Změny ve verzi 1.6.0

- Světlé keramické ikony používají typografické značky stanic. Klíče stanic a oblíbené zůstávají kompatibilní se staršími verzemi.
- Pulzující prstenec využívá frekvence skutečného zvuku u podporovaných streamů. Při nepovolené analýze se přehrává přímý stream a prstenec zůstává klidný.
- Evropa 2 a Frekvence 1 používají aktuální titul a interpreta z rozhraní Active Radio. U ostatních stanic se používají dostupná metadata Icecast a ICY.
- Rozložení se přizpůsobuje šířce, výšce a orientaci displeje. Nabídka Instalace popisuje postup pro počítač, Android, iPhone a iPad.
- Kontroly syntaxe přehrávače a service workeru a simulace oblíbených, návratu připojení a metadat prošly. Aktuální skladbu jsme ověřili v odpovědích rozhraní obou stanic. Instalace na fyzickém telefonu a tabletu nebyla součástí tohoto ověření.

## Změny ve verzi 1.7.0

- Hlavní přehrávač, seznam a oblíbené používají 11 schválených 3D ikon. Obrázky 512 × 512 px jsou uložené v assets/stations a zahrnuté do mezipaměti PWA. Pro ostatní stanice se používá dostupné logo nebo typografická dlaždice.
- Zvýraznění aktuálně hrající stanice se objeví při živém přehrávání. Pořadí oblíbených a uložené stanice používají stejné klíče.
- Rádio Čas je ve vestavěném seznamu samostatně. Rádio Čas Rock používá ověřený náhradní stream po chybě 404 na původní adrese. Oba streamy při kontrole vracely HTTP 200 s audio/mpeg a samostatnými názvy stanic v hlavičkách Icecast.
- Testy ověřily 14 předvoleb, odlišné klíče, ikony a streamy obou stanic Čas, uložení pořadí oblíbených, návrat připojení a zpracování metadat. Všech 11 PNG má 512 × 512 px a shodný obsah s balíčkem. Instalace na fyzickém telefonu a tabletu nebyla součástí ověření.

## Verze 1.8.0

- Nastavení odděluje **Pozadí** a **Styl ikon**. Chrom, Neonový, Klasický 3D a Prostorové 3D mají živý náhled zvolené stanice. Styl se ukládá v prohlížeči a změna znovu nenavazuje stream.
- Použito 54 dodaných ikon v průhledném WebP (512 × 512 px, celkem přibližně 3,4 MB). Základní pokrytí je Chrom 14/14, Neonový 11/14, Klasický 3D 7/14 a Prostorové 3D 14/14. Prostorové 3D má také všech osm rozšíření. Náhrady používají grafiku téže stanice a v náhledu jsou označené.
- Katalog obsahuje ověřené volitelné stanice Rádio Spin, Hitrádio Zlín, Hitrádio Vysočina, Rádio Jih, Rock Radio, ČRo Vltava, ČRo Plus a ČRo D-Dur. Základních předvoleb zůstává 14.
- Prstenec obklopuje hlavní ikonu. Tvoří ho dvě kružnice, radiální spektrum, záře a jemné částice. Při dostupné analýze reaguje na frekvence zvuku. Při přímém přehrávání běží klidný dekorativní pohyb. Pozastavení, skrytá karta a omezení pohybu plynulou animaci vypínají.
- Ověřeno stažení zvukových dat z HTTPS streamů osmi volitelných stanic. Kontrola JavaScriptu a regresní simulace oblíbených, návratu připojení a metadat prošly. Výkon na fyzickém telefonu nebyl měřen.

### Doplnění ikon

Přidejte průhledný soubor WebP nebo PNG do assets/station-icons a jeho relativní cestu pod zvolený styl u stanice v station-artwork.json. Klíče stanic zůstávají stejné jako při ukládání oblíbených. Pro nové obrázky použijte unikátní název souboru, aby je dříve nainstalovaná aplikace načetla bez staré cache. Programový kód se kvůli doplnění ikon měnit nemusí.

V místním prohlížeči byl ověřen přechod z Chromu na Neonový styl během živého vysílání Evropy 2. Pozadí i přehrávání zůstaly aktivní. Rozložení prstence a ovládání se vešlo do emulace 390 × 844, 844 × 390 a 1024 × 768 bez svislého posuvu.

## Verze 1.8.1

- Spodní oblast je dostupná i v nové mobilní instalaci bez oblíbených. Tlačítko **Přidat oblíbené** otevře seznam stanic. Uložené stanice se zobrazují v dosavadním pořadí a řada se posouvá vodorovně.
- Při přehrávání je prstenec jasnější a jeho vnější spektrum má delší paprsky. Slabší frekvence jsou lépe viditelné.

## Změny ve verzi 1.8.2

- V nabídce **Nastavení → Pozadí** přibyla Zima se sněhem, Vánoce a Silvestr. Volba se ukládá stejně jako u stávajících pozadí.
- Obrázky jsou uložené v repozitáři a service worker je ukládá pro zobrazení bez internetu.

## Změny ve verzi 1.8.3

- Zimní pozadí doplnil padající sníh, vánoční motiv blikající světýlka a silvestrovskou oblohu animovaný ohňostroj.
- Animace lze vypnout v nabídce **Nastavení → Pozadí → Animace pozadí**. Pozastaví se také na skryté kartě a při systémovém omezení pohybu.

## Změny ve verzi 1.9.0

- V nastavení přibyla záložka **Vizualizace** se živými náhledy. Na výběr je Prstenec, Sněhová vločka, Vánoční věnec, Ohňostroj, Vlnky, Zvuková vlna a Hvězdný vír.
- Volba **Podle pozadí** (výchozí) přepíná efekt podle zvoleného pozadí: Zima → sněhová vločka, Vánoce → věnec se světýlky a hvězdou, Silvestr → ohňostroj. Ostatní pozadí používají prstenec.
- Všechny efekty reagují na frekvence zvuku u podporovaných streamů, jinak běží klidný dekorativní pohyb. Ohňostroj a vlnky odpalují na basové údery. Vypnutá hudební animace, skrytá karta a systémové omezení pohybu animaci zastaví.
- Volba vizualizace se ukládá v prohlížeči a je součástí zálohy nastavení.

## Verze 1.9.1

- Automatická volba ročního období používá datum v zařízení. Vánoce se zobrazují 24.–26. prosince a Silvestr 31. prosince a 1. ledna.
- Pozadí z galerie zůstává v úložišti prohlížeče v daném zařízení. Samotná fotografie není součástí exportu nastavení.
- V záložce Instalace je celá obrazovka a sdílení odkazu. Pro zrcadlení na TV použijte funkci telefonu nebo prohlížeče. Přístup k neveřejné aplikaci se ověřuje i na novém zařízení.
- Ověřena syntaxe přehrávače a service workeru a výběr pozadí na hranicích denních a svátečních režimů.

## Verze 1.9.2

- Přidáno Studiové spektrum, Světelné pásy, Oběžné dráhy a Stupnice tuneru. Původní Prstenec zůstává na výběr. Staré uložené volby se převedou i při obnově zálohy.
- Kontrola syntaxe a simulace vykreslení všech efektů s analyzovaným zvukem, bez analýzy a při zastavení prošly.

## Verze 1.9.3

- Vánoční prstenec se světelným řetězem a silvestrovský prstenec s ohňostrojem jsou dostupné ručně i automaticky podle pozadí.
- V režimu Podle slunce začíná úsvit při ranním občanském svítání, den při východu slunce, stmívání při západu a noc po večerním občanském soumraku. Časy jsou orientační, bez vlivu terénu.
- Oblíbené stanice se zalamují. Při větším počtu se posouvají jen uvnitř spodní lišty.
- Časové hranice a vykreslování obou prstenců ověřila simulace.

## Verze 1.9.4 – pracovní návrh

- V režimu na šířku využívá přehrávač celou dostupnou plochu, bez předchozího limitu 1200 px/90 %. Nastavení obsahuje stávající volbu celé obrazovky; podporované prohlížeče ji mají také v záhlaví při otočení na šířku.
- Jaro, Léto a Podzim: nové panoramatické podklady, doplněné animacemi okvětních lístků, světlušek a listů. Původní tři zimní a sváteční obrázky zůstávají.
- Denní atmosféra se řídí sluncem i při ručně vybraném sezónním motivu. Výchozím místem je střed ČR. Po klepnutí na Použít moji polohu se jednorázově zjistí místo a uloží se zaokrouhlené na desetiny stupně pouze v zařízení. Při cestování použij Aktualizovat polohu. Ruční volby úsvit, den, stmívání a noc zůstávají pevné.
- Automatický výběr sezóny podle data je volitelný. Předchozí nastavení, záloha a grafické styly ikon zůstávají kompatibilní.
- Nové efekty: Prstenec Plus, Pulzující segmenty, 3D spektrum a Světelné částice. Zachována analýza dostupných streamů a dekorativní režim tam, kde ji server nepovolí.
- Chybějících 34 speciálních ikon není součástí tohoto kandidáta; zachováno dosavadní mapování 54 ikon a náhrady téže stanice.
- Nové tři panoramatické tapety jsou pracovní grafické podklady vyříznuté z vygenerovaného triptychu; doporučena výměna za plnohodnotné samostatné fotografie po vizuálním schválení.


## 1.9.5 – kandidát aktualizace
- Přidáno 34 samostatných stylizovaných ikon WebP, všech 22 stanic má nyní čtyři varianty. Původních 54 ikon je beze změny. Nová grafika není kopií oficiálních log a vyžaduje vizuální schválení.
- Všech šest sezón má samostatná pozadí pro úsvit, den, stmívání a noc. Zima, podzim, Vánoce a Silvestr používají 16 generovaných fotorealistických snímků JPEG 619 × 619 px. Aplikace přizpůsobí výřez orientaci displeje a uloží snímky pro offline použití.
- Zimní námraza a rampouchy, vánoční větvičky a ozdoby na krajích displeje; Vánoce také sněžení.
- Na nízkém displeji na šířku se oblíbené stanice posouvají vodorovně, změna stylu ikon aktualizuje i oblíbené.
- Lokální testy Chromium bez živého streamu; před nasazením ověřit aktualizaci PWA a živý zvuk.

## Další motivy a vizualizace 1.9.5

- Zima – hory a Vánoce u jezera se vybírají ručně. Denní atmosféra u obou respektuje nastavení Podle slunce. Osm obrázků WebP má rozměr 828 × 462 px.
- Neonové vizualizace zahrnují Prstenec Plus, 3D spektrum, Vlny, Částice, Oběžné dráhy, Tunel, Studio a Tuner. Stupnice FM je dekorativní. Pokud není dostupná analýza zvuku, běží ilustrační pohyb.

## 1.9.7

Osm krajin má samostatné svislé i vodorovné záběry pro čtyři denní doby. Pro jednotlivé tapety a orientace lze uložit velikost a doostření. Volba Celá fotka může ponechat okraje. Velikost ikon oblíbených se řídí dostupným prostorem. Další stránky se ovládají šipkami nebo přejetím prstem.

## 1.9.8

Oblíbené stanice jsou v jedné vodorovné řadě. Na telefonu přejeď prstem do stran, na počítači můžeš použít i šipky. Klepnutí na ikonu vybere stanici.

Tlačítko Systém u posuvníku zapíná režim bez dalšího zeslabení přehrávače. Před zapnutím zkontroluj hlasitost médií. Hlasitost pak měň na zařízení. Webová aplikace nemění systémové nastavení. Volba Posuvník vrátí původní úroveň rádia. Ztlumení v přehrávači funguje v obou režimech.


## Rádio 1.9.9

V Nastavení → Vizualizace přibyla skupina Světelné vizualizace. Skleněná koule obklopí logo paprsky, Polární závoj vytvoří světelnou korunu, Hranol otáčí vrstvy šestiúhelníku a Zvuková krajina kreslí prostorové vlny. Pokud prohlížeč zpřístupní spektrum stanice, efekty reagují na zvuk. Jinak používají plynulý náhradní pohyb. Při pauze nebo omezení pohybu je hlavní obraz statický.


## Rádio 1.9.10

Světelná koule 3D je samostatná volba v Nastavení → Vizualizace. Na fotografických tapetách počítá lom obrazu podle povrchu koule. Výřez se ukládá jen do paměti po dobu zobrazení efektu. Na barevném pozadí zůstává sklo průhledné bez lomu. Původní Skleněná koule i uložené volby zůstávají dostupné.


## Rádio 1.9.11

V Nastavení → Vizualizace jsou čtyři další možnosti. Křišťálová koule obrací fotografickou tapetu uvnitř skla a ponechává logo vzpřímené. Na jednobarevných a gradientních pozadích zůstává průsvitná. Nekonečno, Gramofon a Fraktální sféra využívají stejný zdroj spektra jako dosavadní efekty. Při nedostupné analýze zvuku animují samostatně.


## Rádio 1.9.12

Na výšku má Křišťálová koule o 12 % menší průměr. Velikost loga stanice i zobrazení na šířku zůstávají stejné.


## Rádio 1.9.13

Křišťálová koule je v obou orientacích o 12 % menší v klidu. Při přehrávání reaguje na nástup basů, zatímco logo zůstává stejné. Pokud stanice neumožňuje analýzu zvuku, používá se samostatné plynulé pulzování. Při pauze nebo vypnutých animacích je koule v klidu.


## Rádio 1.9.14

Nová vizualizace „Mlhovinová koule“ přidává světelnou, pomalu se vířící kouli s hvězdným pozadím a jemným odrazem. Její velikost pulzuje při přehrávání do rytmu hudby; dosavadní vizualizace i uložená nastavení zůstávají zachované.


## Rádio 1.9.15

Oprava vykreslování Mlhovinové koule a izolace chyb jednotlivých náhledů. Pokud chybí soubor pro konkrétní orientaci, přehrávač zkusí základní fotografii stejného prostředí a denní fáze. Názvy místních ikon jsou dostupné i při výpadku souboru station-artwork.json. Service worker instaluje nezbytné soubory odděleně od obrázků a opakuje neúspěšné načítání na vyžádání. Uložená data uživatelů se nemění.


## Rádio 1.9.16

Osm fotografických náhledů je přímo v HTML. Lišta má o něco větší loga a aktivní stanice je zvýrazněná. V krátkém zobrazení na šířku zabírá logo uvnitř Křišťálové a Mlhovinové koule 35 % kratší strany vizualizace. Velikost koulí a pulzování se nemění.

Zimní noc na šířku používá novou rekonstrukci stejné scény v rozlišení 1774 × 887. Původní fotografie zůstává jako záloha. Na šířku se při zapnuté volbě Jemné doostření více zvýrazní hrany. Výslednou kvalitu při zrcadlení ovlivňuje i rozlišení a komprese přenosu do televize.

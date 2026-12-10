# Aktuálne udalosti v okolí

## Účel

Stránka dopĺňa stále tipy na výlety o overené podujatia vhodné na spojenie s pobytom v Pallovom Dvore. Aktuálne obdobie je **december 2026 a sviatky do 5. januára 2027**, posledné overenie **10. decembra 2026**. Keďže mesiac už prebieha, obsahuje zostávajúci program od 11. decembra, medzisviatkové podujatia a výstavy otvorené v tomto období. Ide o výber, nie úplný register všetkých akcií v regióne.

Trasa: `/aktualne-udalosti`. Stránka je dostupná v podmenu položky `Atrakcie` a odkazuje na letné a zimné atrakcie. Vzhľad kariet, hero fotografia a CTA zostávajú podľa spoločného zadania. Dlhšie dátumové rozsahy majú menšie písmo v existujúcom dátumovom štítku, aby sa zmestili aj na mobile; štítok má najviac 7 znakov (napr. `11.–23.`), jednotlivé termíny sú v poli `time`.

## Obsah stránky

- Nadpis: `Aktuálne udalosti v okolí`.
- Časové označenie: `December 2026 – január 2027`.
- CTA: `Overiť dostupnosť termínu` a `Pozrieť atrakcie`.
- Kalendár: 25 kariet v Žiline, Strečne, Čadci, Krásne nad Kysucou, Zborove nad Bystricou, Kysuckom Novom Meste, Rajci, Terchovej, Oščadnici a vo Vychylovke. Na začiatku sú dve prebiehajúce akcie so štítkom `do` (Vianočná Žilina, Vianočné ľadové mestečko v Čadci), ostatné sú zoradené podľa začiatku. Opakované termíny alebo program jedného organizátora sú na jednej karte (koncerty v Dome odborov, decembrový program Mestského divadla, Rajecké Vianoce, Perinbaba).
- Samostatná sekcia: 10 výstav otvorených v tomto období, zoradených podľa konca. Štítok `do` označuje posledný deň výstavy, nie vernisáž.
- Praktický tip: Vrátna je v dennej prevádzke od 11. 12. (Paseky a kabínka Chleb 8:30 – 15:30, podľa počasia; [vratna.sk](https://www.vratna.sk/)), Snowparadise Veľká Rača plánuje otvoriť 19. 12. podľa snehu, Kysucké múzeum je cez sviatky väčšinou zatvorené a skanzen vo Vychylovke otvára 27. – 30. 12. a 2. – 5. 1.
- Dátum aktualizácie, upozornenie na možnú zmenu programu a odkazy na oficiálne kalendáre (Kysucké múzeum, Dom kultúry v Čadci, TIK Žilina).

Dáta sú centralizované v `lib/events-data.ts`: `decemberEvents` a `ongoingExhibitions`. Karty vykresľuje existujúci `components/event-card.tsx`; dátový typ `LocalEvent` sa nemení.

Každá karta obsahuje `date`, `month`, `dateTime`, voliteľný `time`, `title`, `description`, `location`, `category`, `url` a `source`. V kalendári `dateTime` označuje začiatok (pri viacerých termínoch prvý); pri prebiehajúcich akciách so štítkom `do` a pri výstavách zodpovedá koncu. Neoverené časy sa neuvádzajú. Decembrové a januárové časy používajú +01:00.

## Overený program (11. 12. 2026 – 5. 1. 2027)

| Termín | Podujatie | Čas | Oficiálny zdroj |
| --- | --- | --- | --- |
| do 31. DEC | Vianočná Žilina: trhy a program (Mariánske nám., Sad SNP), 31. 12. Silvester v Žiline | program 15:00 – 20:00 podľa dňa, Silvester 20:00 | [Mestská kultúra Žilina](https://www.kulturazilina.sk/vianocne-trhy/) (program je obrázok [PROGRAM_KOMPLET_VT26](https://www.kulturazilina.sk/wp-content/uploads/2026/11/PROGRAM_KOMPLET_VT26-scaled.png)) |
| do 10. JAN | Vianočné ľadové mestečko v Čadci | denne 10:00 – 22:00, 24. 12., 25. 12. a 1. 1. zatvorené | [Mesto Čadca](https://www.mestocadca.sk/mesto/2026/kysucke-vianoce-rozziaria-cadcu-uz-po-36-raz.html) (hodiny a program z plagátu v prílohe článku) |
| 11.–12. DEC | Vianočná Paseka pod hradom Strečno | Pi 15:00 – 21:00, So 9:00 – 21:00 | [Považské múzeum](https://pmza.sk/podujatia/2026/vianocna-paseka/) |
| 11. DEC | Vianočné puto Bystrickej doliny | trhy 16:00 – 20:00, program 18:00 – 20:00 | [Obec Zborov nad Bystricou](https://www.zborovnadbystricou.sk/sk/aktualne-dianie/3929-vianocne-puto-bystrickej-doliny) (časy z plagátu) |
| 11. a 18. DEC | Adventné katakomby | 17:00 | [TIK mesta Žilina](https://www.tikzilina.eu/novinky/737-adventne-katakomby/) |
| 11. a 18. DEC | Vianočné trhy a koncert Vianočná Janais, Krásno nad Kysucou | trhy 18:00, koncert 11. 12. 19:00 | [Mesto Krásno nad Kysucou](https://www.mestokrasno.sk/novinky-z-mesta/2026/advent-a-vianoce-v-krasne-nad-kysucou-cakaju-nas-trhy-mikulas-koncerty-aj-puncovy-stanok.html), [Janais](https://www.mestokrasno.sk/novinky-z-kultury/2026/pozvanka-na-koncert-vianocna-janais-zazite-caro-vianoc-v-krasne-nad-kysucou.html) |
| 11.–20. DEC | Vianočné koncerty v Dome odborov (Mauréry, Hollý, Jančík, Fragile & Opatovský, Kollárovci) | 14:00 – 20:30 podľa koncertu | [Dom odborov](https://www.domodborov.sk/podujatia.php) |
| 11.–31. DEC | Mestské divadlo: Coco Chanel 11. 12., Status quo 12. a 31. 12., Triky, fet a makači 16. 12., Anna Karenina 18. 12., Škorpión 30. 12. | 19:00, 31. 12. o 18:00 | [Mestské divadlo Žilina](https://divadlozilina.eu/program/december-2026/) (termíny z detailov predstavení) |
| 11.–20. DEC | Rajecké Vianoce | 11., 12., 18. 12. o 17:00; 19. 12. o 16:00 a 18:00; 20. 12. o 19:00 | [Mesto Rajec](https://www.rajec.sk/news/aktuality/rajecke-vianoce-2026) |
| 11.–23. DEC | Vianoce v našom meste, Kysucké Nové Mesto | program 17:00 | [Mesto Kysucké Nové Mesto](https://www.kysuckenovemesto.sk/mid/520009/akcia/vianoce-v-nasom-meste-2.html) |
| 13. DEC | Vianočný Malý trh | 10:00 – 18:00 | [Stanica / Nová synagóga](https://www.stanica.sk/event-detail/6abe36ef504189a5a5fda7ce/) |
| 13., 18., 20. DEC | Perinbaba | 13. 12. 16:00; 18. 12. 18:00; 20. 12. 14:00 a 16:00 | [Bábkové divadlo Žilina](https://bdz.sk/inscenacia/perinbaba) |
| 13. DEC | Večer s Katarínou Nádaskou | 18:30 | [Dom kultúry v Čadci](https://kultura.mestocadca.sk/kulturne-podujatia/vecer-s-katarinou-nadaskou) |
| 16. DEC | Vianoce na hrade (Budatín) | 15:00 a 16:00 | [TIK mesta Žilina](https://www.tikzilina.eu/novinky/743-vianoce-na-hrade/) |
| 17.–18. DEC | Adventné trhy a primátorská kapustnica, Čadca | 9:00 – 17:00, kapustnica 18. 12. o 11:00 | [Mesto Čadca](https://www.mestocadca.sk/mesto/2026/na-adventne-trhy-aj-na-primatorsku-kapustnicu-pridte-si-uzit-predvianocnu-cadcu.html) |
| 18. DEC | Vianoce s Kelčovanom | 17:30 | [Dom kultúry v Čadci](https://kultura.mestocadca.sk/kulturne-podujatia/vianoce-s-kelcovanom) |
| 19. DEC | Otvorenie zimnej sezóny na Veľkej Rači (25. 12. kapustnica, 26. 12. Marguškina slalomová paráda) | 8:30 | [Snowparadise Veľká Rača](https://snowparadise.sk/otvorenie-zimnej-sezony-2026-2027/) |
| 19. DEC | Aby sme v hanbe neostali (premiéra TND) | 19:00 | [Obec Terchová](https://www.terchova.sk/podujatia/ostatne/2026/tnd-vas-pozyva-na-inscenaciu-aby-sme-v-hanbe-neostali) |
| 20. DEC | Vianoce Kandráčovci | 15:00 a 18:00 | [Dom kultúry v Čadci](https://kultura.mestocadca.sk/kulturne-podujatia/vianoce-kandracovci) |
| 23. DEC | viaNOCný beh v Krásne | 17:00 | [Mesto Krásno nad Kysucou](https://www.mestokrasno.sk/novinky-zo-sportu/2026/pozvanka-na-vianocny-beh-v-krasne-nad-kysucou.html) |
| 26. DEC | 45. Štefanský výstup na Vreteň | registrácia od 8:00 | [Mesto Kysucké Nové Mesto](https://www.kysuckenovemesto.sk/mid/520009/akcia/vianoce-v-nasom-meste-2.html) |
| 27.–30. DEC a 2.–5. JAN | Vianoce a ich tajomstvá vo Vychylovke | 10:00 – 15:00; 30. 12. a 5. 1. do 18:00 | [Kysucké múzeum](https://www.kysuckemuzeum.sk/sk/muzeum-kysuckej-dediny/2981-kuzlo-minulosti-medzi-sviatkami-objavte-tajomstva-kysuckych-vianoc) |
| 31. DEC | Silvestrovský pochod na Hladký vrch | štart 9:00 | [Mesto Krásno nad Kysucou](https://www.mestokrasno.sk/novinky-z-mesta/2026/silvestrovsky-turisticky-pochod-na-hladky-vrch-rozlucme-sa-s-rokom-2026-v-prirode.html) |
| 31. DEC | Silvester v Čadci | program 16:00, ohňostroj 18:00 | [Mesto Čadca](https://www.mestocadca.sk/mesto/2026/kysucke-vianoce-rozziaria-cadcu-uz-po-36-raz.html) |
| 5. JAN | Novoročný trojkráľový koncert a Osobnosť Kysúc 2026 | 18:00 | [Dom kultúry v Čadci](https://kultura.mestocadca.sk/kulturne-podujatia/novorocny-trojkralovy-koncert-a-osobnost-kysuc-2026) |

## Výstavy otvorené v tomto období

| Výstava | Koniec | Oficiálny zdroj |
| --- | --- | --- |
| Harmonické kontrasty | do 31. DEC 2026 | [Mesto Čadca / Galéria Čadca](https://www.mestocadca.sk/kulturne-podujatia/harmonicke-kontrasty-vystava-veroniky-mikulasovej-a-marosa-meska) |
| Oči, ktoré rozprávajú | do 17. JAN 2027 (kaštieľ zatvorený 24. 12. – 6. 1.) | [Kysucké múzeum](https://www.kysuckemuzeum.sk/sk/kastiel-radola/2971-pozvanka-na-vystavu-oci-ktore-rozpravaju) |
| Pionieri grafického dizajnu | do 24. JAN 2027 | [Rosenfeldov palác](https://rosenfeldovpalac.sk/pionieri-grafickeho-dizajnu-pavel-choma-svetozar-mydlo_lubomir-longauer/) |
| Symboly Vianoc | do 31. JAN 2027 | [Mesto Čadca](https://www.mestocadca.sk/kulturne-podujatia/symboly-vianoc-vystava) |
| Šťastné a drôtené | do 31. JAN 2027 | [Považské múzeum](https://pmza.sk/vystavy/2026/stastne-a-drotene/) |
| Jozef Baus – Perspektíva | do 14. FEB 2027 | [Kysucká galéria v Oščadnici](https://www.kysuckagaleria.sk/aktualne-vystavy/505-jozef-baus-perspektiva-2) (dátumy v popisoch obrázkov) |
| Kysuce na lyžiach | február 2027 (presný deň neuvedený) | [Kysucké múzeum](https://www.kysuckemuzeum.sk/sk/vlastivedne-muzeum-v-krasne-nad-kysucou/2961-kysuce-kraj-predurceny-na-zimne-sporty) |
| Kysuce v tieni alkoholu | do 28. FEB 2027 | [Kysucké múzeum](https://www.kysuckemuzeum.sk/sk/kysucke-muzeum-cadca/2975-kysuce-v-tieni-alkoholu-nova-vystava-odhaluje-historiu-krciem-palenic-aj-boj-za-triezvost) |
| Martin Kollar: CHRONICLE | 22. 12. 2026 – 28. 2. 2027 | [Nová synagóga](https://novasynagoga.sk/event-detail/6af9b6c3322483ef654d8b35/) |
| Rudolf Sikora / Proti izmom Revolúcia! | do 17. APR 2027 | [Považská galéria umenia](https://www.pgu.sk/výstavy/rudolf-sikora-proti-izmom/) |

## Poznámky k overeniu

- Sviatočné otváracie hodiny Kysuckého múzea (Múzeum Čadca, Krásno, Radoľa, Vychylovka) sú z plagátu [Otváracie hodiny počas Vianoc](https://www.kysuckemuzeum.sk/images/stories/Otváracie_hodiny_-_Vianoce_2026.png). Vychylovka: 27. – 29. 12. a 2. – 4. 1. 10:00 – 15:00, 30. 12. a 5. 1. 10:00 – 18:00, 31. 12., 1. 1. a 6. 1. zatvorené. Novembrový údaj „27. – 30. 12. od 10:00 do 15:00“ bol nepresný.
- Vianočná Žilina: oficiálne stránky uvádzajú trhy 26. 11. – 31. 12.; otváracie hodiny ani ohňostroj nie sú zverejnené. Regionálne médiá píšu o predĺžení do 1. 1. a hodinách 10:00 – 22:00, oficiálne to potvrdené nie je, preto to karta neuvádza.
- Vianočný Malý trh: organizátor uvádza vstupné 2 €, TIK 3 €; karta uvádza oba údaje.
- Vianoce Kandráčovci: Dom kultúry uvádza 15:00 a 18:00, mestský kalendár len 18:00; karta sa riadi organizátorom.
- Mestské divadlo: stránky predstavení neuvádzajú základnú cenu, iba príplatok 2 € v deň predstavenia.
- Snowparadise: otvorenie 19. 12. a sviatočný program (kapustnica 25. 12., detské preteky 26. 12.) závisia od snehových podmienok.
- Vrátna: banner na vratna.sk uvádza „Stredisko v dennej prevádzke od 11.12.“ bez roka; aktuality z 7. 12. 2026 predávajú skipasy na sezónu 2026/27.
- Kysuce na lyžiach: stránka výstavy uvádza február 2027 bez presného dňa; staršia zmienka o januári sa už nenachádza.
- Vypredané (nezaradené): ŠKO Žilina – Vianočný koncert I. (10., 11. 12.), Vianoce s Adventure Strings (13. 12.), Vianočný koncert II. (17. – 21. 12.); Zima na saniach v KNM (14. 12.).
- Nezaradené pre výber alebo obmedzené údaje: Remeselné Vianoce v Bytči, Vianočný beh pri Vodnom diele (bez propozícií), vianočné trhy v Turzovke, Spoločný Silvester v KNM (17:00 – 20:00), menšie podujatia Stanice, Rosenfeldovho paláca a knižníc, školské a organizované predstavenia. Bez programu v období: Lutiše, Stará Bystrica (orloj.sk neodpovedal), Oščadnica (okrem Snowparadise), Terchová okrem premiéry TND. Zrušené: Náš priateľ René v Rajci (13. 12.).
- Ceny a rezervácie sú uvedené iba tam, kde boli zverejnené; chýbajúce údaje neznamenajú bezplatný vstup ani voľnú kapacitu.

## Zdroje a údržba

Pri ďalšej aktualizácii:

1. Nahraď skončené udalosti novým overeným výberom z oficiálnych webov organizátorov, obcí a kultúrnych inštitúcií. Počet kariet sa riadi overeným programom, nie pevnou kvótou.
2. Skontroluj dátum, čas, miesto, cenu alebo registráciu a cieľový odkaz. Rozpory transparentne pomenuj; chýbajúce údaje nevymýšľaj. Programy miest sú často iba na plagátoch (obrázkoch), treba ich prečítať priamo.
3. Aktualizuj dátové kolekcie a ich importy, metadata, hero, názov mesiaca, texty, CTA, dátum posledného overenia, `siteLastModified` a oba README.
4. Pri aktualizácii uprostred mesiaca uvádzaj zostávajúce termíny a prebiehajúce výstavy; už skončené podujatia neprezentuj ako aktuálne. Zachovaj upozornenie na zmenu programu.
5. Spusti lint a produkčný build (`next build --webpack`).

Nevymýšľaj chýbajúce termíny ani program. Ak organizátor údaje ešte nezverejnil, podujatie nezaraďuj alebo neistotu jasne pomenuj.

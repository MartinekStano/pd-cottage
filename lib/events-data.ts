export type LocalEvent = {
  date: string;
  month: string;
  dateTime: string;
  time?: string;
  title: string;
  description: string;
  location: string;
  category: string;
  url: string;
  source: string;
};

// Overené 10. decembra 2026; zdroje a poznámky: instruction/pages/events.md.
// Prebiehajúce podujatia so štítkom „do“ sú na začiatku a ich dateTime označuje koniec.
export const decemberEvents: LocalEvent[] = [
  {
    date: "do 31.",
    month: "DEC",
    dateTime: "2026-12-31",
    time: "program podľa dňa od 15:00 do 20:00; otváracie hodiny trhov nie sú zverejnené",
    title: "Vianočná Žilina: trhy a program na námestí",
    description: "Vianočné trhy na Mariánskom námestí a v Sade SNP s programom na pódiu, napríklad 15. 12. Adventure Strings, 17. 12. Duchoňovci, 22. 12. Rockové Vianoce (De Filé, Pangea, AYA), 26. 12. Štefanská oldies párty a 29. 12. Jadranka. Rok sa končí 31. 12. o 20:00 programom Silvester v Žiline.",
    location: "Mariánske námestie a Sad SNP, Žilina",
    category: "Advent",
    url: "https://www.kulturazilina.sk/vianocne-trhy/",
    source: "Mestská kultúra Žilina"
  },
  {
    date: "do 10.",
    month: "JAN",
    dateTime: "2027-01-10",
    time: "denne 10:00 – 22:00; 24. 12., 25. 12. a 1. 1. zatvorené",
    title: "Vianočné ľadové mestečko v Čadci",
    description: "36. Kysucké Vianoce s klziskom, stánkami s punčom a jedlom a takmer každý deň s hudobným alebo folklórnym programom, napríklad 13. 12. Saxana Saxofón, 20. 12. detský program a FS Staškovanka a 21. 12. Karel Gott Revival.",
    location: "Matičné námestie pred Domom kultúry, Čadca",
    category: "Advent",
    url: "https://www.mestocadca.sk/mesto/2026/kysucke-vianoce-rozziaria-cadcu-uz-po-36-raz.html",
    source: "Mesto Čadca"
  },
  {
    date: "11.–12.",
    month: "DEC",
    dateTime: "2026-12-11T15:00:00+01:00",
    time: "piatok 15:00 – 21:00, sobota 9:00 – 21:00; ohňová šou oba dni o 17:00",
    title: "Vianočná Paseka pod hradom Strečno",
    description: "Prvý vianočný trh v stredovekej dedine Paseka s remeselníkmi, svetelno-ohňovou šou Vir Fortis a v sobotu o 18:00 koncertom kapely VARKOCS. Vstupné v piatok 3 € (zľavnené 2 €), v sobotu 6 € (zľavnené 3 €), deti do 3 rokov zadarmo.",
    location: "Stredoveká dedina Paseka pod hradom Strečno",
    category: "Advent",
    url: "https://pmza.sk/podujatia/2026/vianocna-paseka/",
    source: "Považské múzeum"
  },
  {
    date: "11.",
    month: "DEC",
    dateTime: "2026-12-11T16:00:00+01:00",
    time: "trhy 16:00 – 20:00, program 18:00 – 20:00",
    title: "Vianočné puto Bystrickej doliny",
    description: "Vianočné trhy a program o zvykoch obcí Bystrickej doliny; v piatok vystúpi miešaný spevácky zbor Kysuca a skupina Veľký dom.",
    location: "Amfiteáter, Zborov nad Bystricou",
    category: "Advent",
    url: "https://www.zborovnadbystricou.sk/sk/aktualne-dianie/3929-vianocne-puto-bystrickej-doliny",
    source: "Obec Zborov nad Bystricou"
  },
  {
    date: "11.–18.",
    month: "DEC",
    dateTime: "2026-12-11T17:00:00+01:00",
    time: "11. a 18. 12. o 17:00",
    title: "Adventné katakomby",
    description: "Komentovaná prehliadka gotických pivníc pod Kostolom Obrátenia sv. Pavla. Kapacita je obmedzená, rezervácia cez TIK je potrebná. Vstupné: dospelí 5 €, študenti a seniori 3 €, deti do 6 rokov a ZŤP 2 €, k tomu 1 € dar kostolu.",
    location: "Kostol Obrátenia sv. Pavla, Mariánske námestie, Žilina",
    category: "Prehliadka",
    url: "https://www.tikzilina.eu/novinky/737-adventne-katakomby/",
    source: "TIK mesta Žilina"
  },
  {
    date: "11.–18.",
    month: "DEC",
    dateTime: "2026-12-11T18:00:00+01:00",
    time: "trhy s programom 11. a 18. 12. o 18:00; koncert 11. 12. o 19:00",
    title: "Vianočné trhy a koncert Vianočná Janais v Krásne",
    description: "Predvianočné trhy s kultúrnym programom pred kultúrnym domom, 11. 12. s folklórnou skupinou Kysucká muzička. V ten istý večer spieva v kultúrnom dome Janais koledy, zimné piesne a šansóny; vstupné 15 €, počet miest je obmedzený.",
    location: "Námestie a Kultúrny dom, Krásno nad Kysucou",
    category: "Advent",
    url: "https://www.mestokrasno.sk/novinky-z-mesta/2026/advent-a-vianoce-v-krasne-nad-kysucou-cakaju-nas-trhy-mikulas-koncerty-aj-puncovy-stanok.html",
    source: "Mesto Krásno nad Kysucou"
  },
  {
    date: "11.–20.",
    month: "DEC",
    dateTime: "2026-12-11T19:00:00+01:00",
    time: "podľa koncertu, začiatky od 14:00 do 20:30",
    title: "Vianočné koncerty v Dome odborov",
    description: "11. 12. Zuzana Mauréry s Big Bandom Konzervatória Žilina, 12. 12. Jozef Hollý – Vianočná Piano Show, 17. a 18. 12. Filip Jančík – Dokonalé Vianoce, 19. 12. Fragile & Robo Opatovský a 20. 12. Najkrajšie Vianoce s Kollárovcami. Vstupné podľa koncertu od 24 do 69,90 €.",
    location: "Dom odborov, Veľká scéna, Žilina",
    category: "Koncert",
    url: "https://www.domodborov.sk/podujatia.php",
    source: "Dom odborov Žilina"
  },
  {
    date: "11.–31.",
    month: "DEC",
    dateTime: "2026-12-11T19:00:00+01:00",
    time: "19:00; 31. 12. o 18:00",
    title: "Decembrový program Mestského divadla",
    description: "11. 12. Coco Chanel, 12. a 31. 12. komédia Status quo, 16. 12. Triky, fet a makači (od 18 rokov), 18. 12. Anna Karenina a 30. 12. Škorpión. Základnú cenu divadlo pri predstaveniach neuvádza, v deň predstavenia je vstupenka o 2 € drahšia.",
    location: "Mestské divadlo Žilina, Veľká sála",
    category: "Divadlo",
    url: "https://divadlozilina.eu/program/december-2026/",
    source: "Mestské divadlo Žilina"
  },
  {
    date: "11.–20.",
    month: "DEC",
    dateTime: "2026-12-11T17:00:00+01:00",
    time: "11., 12. a 18. 12. o 17:00; 19. 12. o 16:00 a 18:00; 20. 12. o 19:00",
    title: "Rajecké Vianoce",
    description: "Vianočné trhy na námestí s koncertmi: 11. 12. Peter Kozel, 12. 12. FREYA a 18. 12. Vianočné balady Juraja Knapca. 19. 12. primátorský punč a živý betlehem, 20. 12. koncert Martina Chodúra Hlas Vianoc v kultúrnom dome.",
    location: "Námestie a kultúrny dom, Rajec",
    category: "Advent",
    url: "https://www.rajec.sk/news/aktuality/rajecke-vianoce-2026",
    source: "Mesto Rajec"
  },
  {
    date: "11.–23.",
    month: "DEC",
    dateTime: "2026-12-11T17:00:00+01:00",
    time: "program o 17:00; čas trhov nie je zverejnený",
    title: "Vianoce v našom meste v Kysuckom Novom Meste",
    description: "Vianočné trhy na námestí od 18. do 23. 12. a predvianočný program: 11. 12. Bratia Minárikovci, 18. 12. skupina FREYA, 19. 12. koledy heligonkárov, 20. 12. živý betlehem súborov DIDERO a Babylon a 21. 12. koledníci.",
    location: "Námestie slobody, Kysucké Nové Mesto",
    category: "Advent",
    url: "https://www.kysuckenovemesto.sk/mid/520009/akcia/vianoce-v-nasom-meste-2.html",
    source: "Mesto Kysucké Nové Mesto"
  },
  {
    date: "13.",
    month: "DEC",
    dateTime: "2026-12-13T10:00:00+01:00",
    time: "10:00 – 18:00; predstavenie pre deti o 11:00",
    title: "Vianočný Malý trh",
    description: "Predvianočný trh približne 50 lokálnych tvorcov s dielňami, hudbou a pantomimickým predstavením Čakanie na sneh pre deti od 2 rokov. Vstupné podľa organizátora 2 € (zľavnené 1 €, deti zadarmo); TIK uvádza 3 €.",
    location: "Nová synagóga, Žilina",
    category: "Advent",
    url: "https://www.stanica.sk/event-detail/6abe36ef504189a5a5fda7ce/",
    source: "Stanica Žilina-Záriečie / Nová synagóga"
  },
  {
    date: "13.–20.",
    month: "DEC",
    dateTime: "2026-12-13T16:00:00+01:00",
    time: "13. 12. o 16:00, 18. 12. o 18:00, 20. 12. o 14:00 a 16:00",
    title: "Perinbaba",
    description: "Bábková inscenácia podľa Ľubomíra Feldeka v réžii Petra Palika pre deti od 6 rokov, trvá približne 70 minút. Cenu vstupenky divadlo na stránke neuvádza.",
    location: "Bábkové divadlo Žilina",
    category: "Pre deti",
    url: "https://bdz.sk/inscenacia/perinbaba",
    source: "Bábkové divadlo Žilina"
  },
  {
    date: "13.",
    month: "DEC",
    dateTime: "2026-12-13T18:30:00+01:00",
    time: "18:30",
    title: "Večer s Katarínou Nádaskou",
    description: "Prednáška a beseda o stridžích dňoch, advente a tradičných slovenských Vianociach s autogramiádou. Vstupné 7 €.",
    location: "Dom kultúry, divadelná sála, Čadca",
    category: "Tradície",
    url: "https://kultura.mestocadca.sk/kulturne-podujatia/vecer-s-katarinou-nadaskou",
    source: "Dom kultúry v Čadci"
  },
  {
    date: "16.",
    month: "DEC",
    dateTime: "2026-12-16T15:00:00+01:00",
    time: "15:00 a 16:00",
    title: "Vianoce na hrade",
    description: "Rozprávanie o vianočných zvykoch šľachty, tvorivé dielne pri čaji a zdobenie medovníkov pre všetky vekové kategórie. Vstupné 4 €, deti do 3 rokov zadarmo.",
    location: "Budatínsky hrad, Žilina",
    category: "Pre deti",
    url: "https://www.tikzilina.eu/novinky/743-vianoce-na-hrade/",
    source: "TIK mesta Žilina / Považské múzeum"
  },
  {
    date: "17.–18.",
    month: "DEC",
    dateTime: "2026-12-17T09:00:00+01:00",
    time: "9:00 – 17:00; kapustnica 18. 12. o 11:00",
    title: "Adventné trhy a primátorská kapustnica v Čadci",
    description: "Tradičné adventné trhy s remeselnými výrobkami, hudbou a občerstvením v centre mesta. V piatok o 11:00 ponúka mesto na námestí primátorskú kapustnicu.",
    location: "Palárikova ulica, Matičné námestie a Dom kultúry, Čadca",
    category: "Advent",
    url: "https://www.mestocadca.sk/mesto/2026/na-adventne-trhy-aj-na-primatorsku-kapustnicu-pridte-si-uzit-predvianocnu-cadcu.html",
    source: "Mesto Čadca"
  },
  {
    date: "18.",
    month: "DEC",
    dateTime: "2026-12-18T17:30:00+01:00",
    time: "17:30",
    title: "Vianoce s Kelčovanom",
    description: "Program detského folklórneho súboru Kelčovan o kysuckých vianočných zvykoch, koledách a vinšoch. Vstupné 7 €, pokladnica prijíma len hotovosť.",
    location: "Dom kultúry, divadelná sála, Čadca",
    category: "Folklór",
    url: "https://kultura.mestocadca.sk/kulturne-podujatia/vianoce-s-kelcovanom",
    source: "Dom kultúry v Čadci"
  },
  {
    date: "19.",
    month: "DEC",
    dateTime: "2026-12-19T08:30:00+01:00",
    time: "8:30",
    title: "Otvorenie zimnej sezóny na Veľkej Rači",
    description: "Snowparadise plánuje otvoriť sezónu 2026/2027 s DJ-mi, kapelou Javor a súťažami; termín sa môže zmeniť podľa snehu. 25. 12. dostane každý lyžiar so skipasom kapustnicu a 26. 12. o 11:00 sú detské preteky Marguškina slalomová paráda.",
    location: "Dedovka, Snowparadise Veľká Rača, Oščadnica",
    category: "Zima a šport",
    url: "https://snowparadise.sk/otvorenie-zimnej-sezony-2026-2027/",
    source: "Snowparadise Veľká Rača"
  },
  {
    date: "19.",
    month: "DEC",
    dateTime: "2026-12-19T19:00:00+01:00",
    time: "19:00",
    title: "Aby sme v hanbe neostali",
    description: "Premiéra Terchovského národného divadla na motívy klasiky Kocúrkovo. Vstupné 8 €, vstupenky v Reštaurácii Kultúrny dom a pred predstavením.",
    location: "Kultúrny dom A. Hlinku, Terchová",
    category: "Divadlo",
    url: "https://www.terchova.sk/podujatia/ostatne/2026/tnd-vas-pozyva-na-inscenaciu-aby-sme-v-hanbe-neostali",
    source: "Obec Terchová"
  },
  {
    date: "20.",
    month: "DEC",
    dateTime: "2026-12-20T15:00:00+01:00",
    time: "15:00 a 18:00",
    title: "Vianoce Kandráčovci",
    description: "Vianočný koncert skupiny Ondreja Kandráča s koledami, humorom a ľudovými hitmi. Vstupné 22 €, so ZŤP preukazom 15 €.",
    location: "Dom kultúry, divadelná sála, Čadca",
    category: "Koncert",
    url: "https://kultura.mestocadca.sk/kulturne-podujatia/vianoce-kandracovci",
    source: "Dom kultúry v Čadci"
  },
  {
    date: "23.",
    month: "DEC",
    dateTime: "2026-12-23T17:00:00+01:00",
    time: "17:00",
    title: "viaNOCný beh v Krásne",
    description: "Večerný beh na 7 km s čelovkami pre skúsených aj rekreačných bežcov. Štartovné je zadarmo, čelovka je povinná.",
    location: "Námestie pred Kultúrnym domom, Krásno nad Kysucou",
    category: "Šport",
    url: "https://www.mestokrasno.sk/novinky-zo-sportu/2026/pozvanka-na-vianocny-beh-v-krasne-nad-kysucou.html",
    source: "Mesto Krásno nad Kysucou"
  },
  {
    date: "26.",
    month: "DEC",
    dateTime: "2026-12-26T08:00:00+01:00",
    time: "registrácia od 8:00",
    title: "Štefanský výstup na Vreteň",
    description: "45. ročník tradičného turistického výstupu na Vreteň, Memoriál Teodora Braciníka. Registrácia je v reštaurácii u Kultána.",
    location: "Reštaurácia u Kultána, Kysucké Nové Mesto",
    category: "Turistika",
    url: "https://www.kysuckenovemesto.sk/mid/520009/akcia/vianoce-v-nasom-meste-2.html",
    source: "Mesto Kysucké Nové Mesto"
  },
  {
    date: "27.–30.",
    month: "DEC",
    dateTime: "2026-12-27T10:00:00+01:00",
    time: "27. – 29. 12. a 2. – 4. 1. 10:00 – 15:00; 30. 12. a 5. 1. 10:00 – 18:00",
    title: "Vianoce a ich tajomstvá vo Vychylovke",
    description: "Medzisviatkový program v skanzene a na lesnej železnici, ktorý pokračuje od 2. do 5. januára: detektívna hra pre deti, tvorivé dielne a ukážky vianočných zvykov. 30. 12. a 5. 1. aj večerné jazdy vláčikom a prehliadky s lampášmi; vstupenky do skanzenu a na vláčik sa kupujú samostatne.",
    location: "Múzeum kysuckej dediny, Nová Bystrica-Vychylovka",
    category: "Tradície",
    url: "https://www.kysuckemuzeum.sk/sk/muzeum-kysuckej-dediny/2981-kuzlo-minulosti-medzi-sviatkami-objavte-tajomstva-kysuckych-vianoc",
    source: "Kysucké múzeum"
  },
  {
    date: "31.",
    month: "DEC",
    dateTime: "2026-12-31T09:00:00+01:00",
    time: "štart 9:00, stretnutie pri rozhľadni 12:00",
    title: "Silvestrovský pochod na Hladký vrch",
    description: "Turistický pochod na 13,7 km k rozhľadni na Hladkom vrchu (761 m n. m.) s občerstvením. Účasť je bezplatná, organizátor prosí o registráciu cez formulár.",
    location: "Štart na námestí pred Kultúrnym domom, Krásno nad Kysucou",
    category: "Turistika",
    url: "https://www.mestokrasno.sk/novinky-z-mesta/2026/silvestrovsky-turisticky-pochod-na-hladky-vrch-rozlucme-sa-s-rokom-2026-v-prirode.html",
    source: "Mesto Krásno nad Kysucou"
  },
  {
    date: "31.",
    month: "DEC",
    dateTime: "2026-12-31T16:00:00+01:00",
    time: "program od 16:00, ohňostroj o 18:00",
    title: "Silvester v Čadci",
    description: "Rozlúčka so starým rokom na námestí s DJ Radom N a maskotmi, ktorú uzavrie silvestrovský ohňostroj.",
    location: "Matičné námestie pri Dome kultúry, Čadca",
    category: "Silvester",
    url: "https://www.mestocadca.sk/mesto/2026/kysucke-vianoce-rozziaria-cadcu-uz-po-36-raz.html",
    source: "Mesto Čadca"
  },
  {
    date: "5.",
    month: "JAN",
    dateTime: "2027-01-05T18:00:00+01:00",
    time: "18:00",
    title: "Novoročný trojkráľový koncert",
    description: "Koncert Kysuckého komorného orchestra spojený s odovzdaním ocenenia Osobnosť Kysúc za rok 2026. Vstupné 15 €.",
    location: "Dom kultúry, divadelná sála, Čadca",
    category: "Koncert",
    url: "https://kultura.mestocadca.sk/kulturne-podujatia/novorocny-trojkralovy-koncert-a-osobnost-kysuc-2026",
    source: "Dom kultúry v Čadci"
  }
];

// Pri prebiehajúcich výstavách dátumový štítok označuje koniec výstavy.
export const ongoingExhibitions: LocalEvent[] = [
  {
    date: "do 31.",
    month: "DEC",
    dateTime: "2026-12-31",
    title: "Harmonické kontrasty",
    description: "Výstava maliarky Veroniky Mikulášovej a sochára Maroša Meška. Otvorená do 31. decembra podľa otváracích hodín galérie.",
    location: "Galéria Čadca, budova Mestského úradu",
    category: "Výstava umenia",
    url: "https://www.mestocadca.sk/kulturne-podujatia/harmonicke-kontrasty-vystava-veroniky-mikulasovej-a-marosa-meska",
    source: "Mesto Čadca / Galéria Čadca"
  },
  {
    date: "do 17.",
    month: "JAN",
    dateTime: "2027-01-17",
    title: "Oči, ktoré rozprávajú",
    description: "Maľby a kresby zvierat a známych osobností od Gabriely Stuchlikovej s dôrazom na výraz očí. Cez sviatky je kaštieľ zatvorený od 24. 12. do 6. 1., 23. 12. je otvorený do 12:00.",
    location: "Kaštieľ Radoľa",
    category: "Výstava umenia",
    url: "https://www.kysuckemuzeum.sk/sk/kastiel-radola/2971-pozvanka-na-vystavu-oci-ktore-rozpravaju",
    source: "Kysucké múzeum"
  },
  {
    date: "do 24.",
    month: "JAN",
    dateTime: "2027-01-24",
    title: "Pionieri grafického dizajnu",
    description: "Plagáty, typografia, knižná úprava a vizuálne identity troch zakladateľov slovenského grafického dizajnu: Pavla Chomu, Svetozára Mydla a Ľubomíra Longauera. Otvorené utorok – piatok 10:00 – 18:00, víkend 10:00 – 16:00.",
    location: "Rosenfeldov palác, Žilina",
    category: "Výstava dizajnu",
    url: "https://rosenfeldovpalac.sk/pionieri-grafickeho-dizajnu-pavel-choma-svetozar-mydlo_lubomir-longauer/",
    source: "Rosenfeldov palác"
  },
  {
    date: "do 31.",
    month: "JAN",
    dateTime: "2027-01-31",
    title: "Symboly Vianoc",
    description: "Drevené betlehemy miestnych rezbárov, vianočný stromček ako u babičky a tradícia čadčianskych sklenených ozdôb. Cez sviatky je múzeum otvorené 27. – 29. 12. a 3. – 5. 1., 23. 12. do 12:00.",
    location: "Múzeum Čadca, Moyzesova 50",
    category: "Výstava a tradície",
    url: "https://www.mestocadca.sk/kulturne-podujatia/symboly-vianoc-vystava",
    source: "Mesto Čadca / Kysucké múzeum"
  },
  {
    date: "do 31.",
    month: "JAN",
    dateTime: "2027-01-31",
    title: "Šťastné a drôtené",
    description: "Drôtené vianočné dekorácie, najmä ozdoby na stromček, od slovenských a českých tvorcov a zo zbierok múzea. Autorkou výstavy je etnologička Katarína Kendrová.",
    location: "Drotársky pavilón, Budatínsky hrad, Žilina",
    category: "Výstava a tradície",
    url: "https://pmza.sk/vystavy/2026/stastne-a-drotene/",
    source: "Považské múzeum"
  },
  {
    date: "do 14.",
    month: "FEB",
    dateTime: "2027-02-14",
    title: "Jozef Baus – Perspektíva",
    description: "Maľby z posledných rokov o premenách krajiny pod tlakom výstavby. Galéria je otvorená utorok – piatok 9:00 – 16:00 a v nedeľu 12:30 – 16:00, počas štátnych sviatkov je zatvorená; vstupné na výstavu 3 €.",
    location: "Kysucká galéria, Oščadnica",
    category: "Výstava umenia",
    url: "https://www.kysuckagaleria.sk/aktualne-vystavy/505-jozef-baus-perspektiva-2",
    source: "Kysucká galéria v Oščadnici"
  },
  {
    date: "do feb.",
    month: "2027",
    dateTime: "2027-02",
    title: "Kysuce na lyžiach",
    description: "Výstava o Kysuciach ako centre zimných športov, od prvých lyží po strediská v Oščadnici, Makove, Skalitom a Čadci. Múzeum uvádza koniec vo februári 2027; cez sviatky je zatvorené od 24. 12. do 3. 1.",
    location: "Vlastivedné múzeum, Kultúrny dom, Krásno nad Kysucou",
    category: "Výstava a história",
    url: "https://www.kysuckemuzeum.sk/sk/vlastivedne-muzeum-v-krasne-nad-kysucou/2961-kysuce-kraj-predurceny-na-zimne-sporty",
    source: "Kysucké múzeum"
  },
  {
    date: "do 28.",
    month: "FEB",
    dateTime: "2027-02-28",
    title: "Kysuce v tieni alkoholu",
    description: "História krčiem, páleníc a boja za triezvosť na Kysuciach s replikou dedinskej krčmy zo Svrčinovca. Otvorené pondelok – piatok 8:00 – 16:00, víkend 10:00 – 16:00; cez sviatky len 27. – 29. 12. a 3. – 5. 1., 23. 12. do 12:00.",
    location: "Múzeum Čadca, Moyzesova 50",
    category: "Výstava a história",
    url: "https://www.kysuckemuzeum.sk/sk/kysucke-muzeum-cadca/2975-kysuce-v-tieni-alkoholu-nova-vystava-odhaluje-historiu-krciem-palenic-aj-boj-za-triezvost",
    source: "Kysucké múzeum"
  },
  {
    date: "do 28.",
    month: "FEB",
    dateTime: "2027-02-28",
    title: "Martin Kollar: CHRONICLE",
    description: "Výstava žilinského fotografa a režiséra postavená na jeho filme CHRONICLE, otvorená od 22. 12. (vernisáž o 17:00). Otvorené denne okrem pondelka 13:00 – 19:00, vstupné je dobrovoľné.",
    location: "Nová synagóga, Žilina",
    category: "Výstava fotografie",
    url: "https://novasynagoga.sk/event-detail/6af9b6c3322483ef654d8b35/",
    source: "Nová synagóga"
  },
  {
    date: "do 17.",
    month: "APR",
    dateTime: "2027-04-17",
    title: "Rudolf Sikora / Proti izmom Revolúcia!",
    description: "Retrospektíva žilinského rodáka: grafické cykly, objekty, inštalácie a kresby s dôrazom na ekologické témy. Galéria je otvorená od utorka do soboty 10:00 – 18:00.",
    location: "Považská galéria umenia, Žilina",
    category: "Výstava umenia",
    url: "https://www.pgu.sk/výstavy/rudolf-sikora-proti-izmom/",
    source: "Považská galéria umenia"
  }
];

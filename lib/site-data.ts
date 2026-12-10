import type { Metadata } from "next";
import { basePrices, eur } from "@/lib/base-prices";
import { activeHolidayOffers, holidayPrices } from "@/lib/holiday-offers";
import { propertyImages, propertyPhotos } from "@/lib/photography";

export const siteUrl = "https://www.pallovdvor.sk";
export const siteLastModified = "2026-12-10";

export const site = {
  name: "Pallov Dvor",
  subtitle: "Chata Lutiše na prenájom",
  description:
    "Chata Lutiše na prenájom pre rodiny, skupiny a menšie firemné pobyty v Lutišiach.",
  brandLogo: "/brand/logo-horizontal.png",
  brandLogoLight: "/brand/logo-stacked-mono-light.png",
  primaryCta: "Overiť dostupnosť termínu",
  headerCta: "Overiť termín",
  ctaHref: "/kontakt#formular",
  bookingUrl: "https://www.booking.com/hotel/sk/pallov-dvor.sk.html",
  bookingRating: {
    value: "8,7",
    numericValue: 8.7,
    label: "Vynikajúce",
    reviewCount: 3,
  },
  // Profil v Mapách Google (CID miesta); hodnotenie sa aktualizuje ručne.
  googleMapsUrl: "https://www.google.com/maps?cid=1379700900305853733",
  googleRating: {
    value: "5,0",
    reviewCount: 2,
  },
  url: siteUrl,
};

export type ReviewSource = {
  name: string;
  value: string;
  scale: string;
  label?: string;
  reviewCount: number;
  countWords: [string, string, string];
  url: string;
  linkLabel: string;
};

// Hodnotenia overené ručne 10. decembra 2026; pri zmene na Bookingu alebo Googli ich treba prepísať.
export const reviewSources: ReviewSource[] = [
  {
    name: "Booking.com",
    value: site.bookingRating.value,
    scale: "z 10",
    label: site.bookingRating.label,
    reviewCount: site.bookingRating.reviewCount,
    countWords: ["hodnotenie", "hodnotenia", "hodnotení"],
    url: site.bookingUrl,
    linkLabel: "Hodnotenia na Booking.com",
  },
  {
    name: "Google",
    value: site.googleRating.value,
    scale: "z 5 ★",
    reviewCount: site.googleRating.reviewCount,
    countWords: ["recenzia", "recenzie", "recenzií"],
    url: site.googleMapsUrl,
    linkLabel: "Recenzie na Google",
  },
];

export const contact = {
  phone: "0904 955 600",
  phoneHref: "tel:+421904955600",
  email: "oddych@pallovdvor.sk",
  emailHref: "mailto:oddych@pallovdvor.sk",
  address: "Lutiše Adamovci 373",
  parking: "4 parkovacie miesta priamo pri objekte",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Luti%C5%A1e%20Adamovci%20373",
  mapEmbed:
    "https://www.google.com/maps?q=Luti%C5%A1e%20Adamovci%20373&output=embed",
};

export const contactForm = {
  enabled: true,
  // Inquiries go to the domain mailbox; Websupport forwards them on from there.
  recipient: "oddych@pallovdvor.sk",
  statusLabel: "WIP",
  unavailableMessage:
    "Kontaktný formulár pripravujeme. Zatiaľ nás, prosím, kontaktujte telefonicky alebo e-mailom.",
};

export type NavItem = {
  label: string;
  href: string;
  featured?: boolean;
  children?: NavItem[];
};

const navItemsBefore: NavItem[] = [
  { label: "Domov", href: "/" },
  { label: "O nás", href: "/o-nas" },
  {
    label: "Ubytovanie",
    href: "/ubytovanie",
    children: [
      { label: "Fotogaléria", href: "/fotogaleria" },
      { label: "Wellness", href: "/wellness" },
    ],
  },
  { label: "Cenník", href: "/cennik" },
];

const navItemsAfter: NavItem[] = [
  {
    label: "Atrakcie",
    href: "/atrakcie",
    children: [
      { label: "Letné a zimné atrakcie", href: "/atrakcie" },
      { label: "Aktuálne udalosti", href: "/aktualne-udalosti" },
    ],
  },
  { label: "Kontakt", href: "/kontakt" },
];

// Menu items. The holiday item is evaluated on every render, so it disappears on its own
// once the offers end (see activeHolidayOffers in lib/holiday-offers.ts).
export function getNavItems(): NavItem[] {
  const offers = activeHolidayOffers();
  const holidayItems: NavItem[] =
    offers.length === 0
      ? []
      : offers.length === 1
        ? [{ label: offers[0].label, href: offers[0].path, featured: true }]
        : [
            {
              label: "Vianoce a Silvester",
              href: offers[0].path,
              featured: true,
              children: offers.map((offer) => ({ label: offer.navLabel, href: offer.path })),
            },
          ];

  return [...navItemsBefore, ...holidayItems, ...navItemsAfter];
}

export const images = {
  ...propertyImages,
  attractionsHero: "/images/attractions/vratna-dolina.jpg",
};

export const galleryImages = propertyPhotos;

type SitemapPage = {
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
  images: string[];
};

const sitemapPagesBefore = [
  {
    path: "/",
    changeFrequency: "weekly",
    priority: 1,
    images: [images.hero],
  },
  {
    path: "/o-nas",
    changeFrequency: "monthly",
    priority: 0.75,
    images: [images.aboutExterior, images.aboutInterior],
  },
  {
    path: "/ubytovanie",
    changeFrequency: "weekly",
    priority: 0.95,
    images: propertyPhotos.filter((image) => image.group === "ML – Pallov Dvor (bližšie k ceste)" || image.group === "PS – Pallov Dvor (bližšie k saune)").map((image) => image.src),
  },
  {
    path: "/fotogaleria",
    changeFrequency: "monthly",
    priority: 0.8,
    images: galleryImages.map((image) => image.src),
  },
] satisfies SitemapPage[];

const sitemapPagesAfter = [
  {
    path: "/cennik",
    changeFrequency: "weekly",
    priority: 0.9,
    images: [images.pricingHero, images.wholeObject, images.wellnessPackage],
  },
  {
    path: "/atrakcie",
    changeFrequency: "monthly",
    priority: 0.7,
    images: [
      images.attractionsHero,
      "/images/attractions/janosikove-diery.jpg",
      "/images/attractions/velka-raca.jpg",
      "/images/attractions/slovensky-orloj-stara-bystrica.jpg",
      "/images/attractions/vychylovka-lesna-zeleznica.jpg",
      "/images/attractions/hrad-strecno.webp",
      "/images/attractions/vratna-zima.jpg",
      "/images/attractions/snowparadise-velka-raca-zima.jpg",
      "/images/attractions/oscadnica-zima.jpg",
      "/images/attractions/makov-kasarne-zima.jpg",
    ],
  },
  {
    path: "/aktualne-udalosti",
    changeFrequency: "weekly",
    priority: 0.75,
    images: [images.attractionsHero],
  },
  {
    path: "/wellness",
    changeFrequency: "monthly",
    priority: 0.85,
    images: [images.wellnessHero, images.saunaTub, images.tub],
  },
  {
    path: "/kontakt",
    changeFrequency: "monthly",
    priority: 0.85,
    images: [images.contactHero, images.contactExterior],
  },
] satisfies SitemapPage[];

// Sitemap entries; the holiday pages are listed only while their offer is active.
export function getSitemapPages(): SitemapPage[] {
  const holidayPages = activeHolidayOffers().map(
    (offer) =>
      ({
        path: offer.path,
        changeFrequency: "weekly",
        priority: 0.85,
        images: [images.hero],
      }) satisfies SitemapPage,
  );

  return [...sitemapPagesBefore, ...holidayPages, ...sitemapPagesAfter];
}

export const quickFacts = [
  {
    icon: "users",
    value: "až 16 osôb",
    label: "kapacita objektu",
  },
  {
    icon: "units",
    value: "2 jednotky",
    label: "samostatné ubytovanie",
  },
  {
    icon: "wellness",
    value: "sauna a kaďa",
    label: "relax priamo pri chate",
  },
  {
    icon: "amenities",
    value: "altánok a gril",
    label: "plus Wi-Fi v objekte",
  },
  {
    icon: "map",
    value: contact.address,
    label: "chata v Lutišiach",
  },
  {
    icon: "euro",
    value: "od 159 € / noc",
    label: "za 1 samostatnú jednotku",
  },
] as const;

export const coreEquipment = [
  "2 samostatné ubytovacie jednotky",
  "kapacita až 16 osôb",
  "3 spálne v každej jednotke",
  "2 kúpeľne so sprchami v každej jednotke",
  "kuchyňa spojená s obývacou miestnosťou",
  "jedálenský stôl",
  "TV",
  "Wi-Fi",
  "spoločenský priestor s plátnom a projektorom",
  "altánok",
  "letná kuchynka bez varnej dosky",
  "gril",
  "sauna pre 6 osôb",
  "vonkajšia kaďa",
  "oplotený objekt",
  "4 parkovacie miesta",
];

export const homeBenefits = [
  {
    title: "Súkromie a pohodlie",
    text: "Oplotený objekt, samostatné jednotky a dostatok priestoru vytvárajú vhodné podmienky na pokojný pobyt v chate v Lutišiach.",
  },
  {
    title: "Relax priamo pri chate",
    text: "Sauna pre 6 osôb a vonkajšia kaďa ponúkajú príjemný oddych po výletoch v okolí, pracovnom programe alebo spoločnom dni.",
  },
  {
    title: "Priestor na spoločné chvíle",
    text: "Altánok s grilom a spoločenský priestor s projektorom vytvárajú miesto na rodinné, priateľské aj firemné stretnutia.",
  },
];

export const values = [
  {
    title: "Pokoj",
    text: "Pobyt v kultivovanom prostredí, bez zhonu a zbytočného ruchu.",
  },
  {
    title: "Súkromie",
    text: "Oplotený objekt a dve samostatné jednotky poskytujú hosťom vlastný priestor.",
  },
  {
    title: "Komfort",
    text: "Praktické vybavenie, kuchyňa, Wi-Fi, spoločenský priestor a oddychová zóna.",
  },
  {
    title: "Spoločné chvíle",
    text: "Miesto na rozhovory, oddych, rodinný čas aj menšie firemné stretnutia.",
  },
];

export const capacityCards = [
  {
    title: "1 samostatná jednotka",
    text: "maximálne 8 osôb",
  },
  {
    title: "Celý objekt",
    text: "maximálne 16 osôb",
  },
  {
    title: "2 samostatné jednotky",
    text: "viac súkromia a flexibility",
  },
  {
    title: "Krátkodobé pobyty",
    text: "vhodné pre rodiny, dospelých hostí a firemné pobyty",
  },
];

export const unitLayout = [
  "3 spálne",
  "2 kúpeľne so sprchami",
  "kuchyňa spojená s obývacou miestnosťou",
  "jedálenský stôl",
  "TV",
  "Wi-Fi",
];

export const priceCards = [
  {
    title: "1 samostatná jednotka",
    price: "od 159 € / noc",
    text: "Vhodné pre rodiny, páry, dospelých hostí alebo menšie skupiny.",
  },
  {
    title: "Celý objekt",
    price: "od 319 € / noc",
    text: "Vhodné pre väčšie rodiny, skupiny dospelých hostí alebo menšie firemné kolektívy s kapacitou až 16 osôb.",
  },
];

// Tables built from lib/base-prices.ts, the single source of the regular prices.
const perNight = (amount: number) => `${eur(amount)} / noc`;
const perDay = (amount: number) => `${eur(amount)} / deň`;

export const unitPriceRows = [
  ["Mimo sezóny (1. 10. – 30. 6.)", perNight(basePrices.offSeason.unitWeekday), perNight(basePrices.offSeason.unitWeekend)],
  ["Sezóna (1. 7. – 30. 9.)", perNight(basePrices.season.unitWeekday), perNight(basePrices.season.unitWeekend)],
];

export const wholeObjectPriceRows = [
  ["Mimo sezóny (1. 10. – 30. 6.)", perNight(basePrices.offSeason.wholeWeekday), perNight(basePrices.offSeason.wholeWeekend)],
  ["Sezóna (1. 7. – 30. 9.)", perNight(basePrices.season.wholeWeekday), perNight(basePrices.season.wholeWeekend)],
];

export const wellnessRows = [
  ["Kaďa", perDay(basePrices.wellness.tub)],
  ["Sauna", perDay(basePrices.wellness.sauna)],
  ["Kaďa + sauna spolu", perDay(basePrices.wellness.both)],
];

export const minimumStay = [
  "Mimo sezóny: minimálne 2 noci",
  "Leto, sviatky a prázdniny: minimálne 3 noci",
  "Sezóna: minimálne 3 noci",
  `Vianoce (noci ${holidayPrices.christmas.nights}) a Silvester (noci ${holidayPrices.silvester.nights}): minimálne 3 noci`,
];

export const priceNotes = [
  "Mimo sezóny trvá od 1. októbra do 30. júna.",
  "Sezóna trvá od 1. júla do 30. septembra.",
  "Ceny sa môžu líšiť podľa sezóny, termínu a dĺžky pobytu.",
  "Minimálna dĺžka pobytu mimo sezóny je 2 noci.",
  "Počas leta, sviatkov, prázdnin a Silvestra platí minimálna dĺžka pobytu spravidla 3 noci.",
  "Sauna a vonkajšia kaďa sú účtované ako príplatok, ak nie je uvedené inak.",
  "Za záverečné upratovanie sa účtuje poplatok 69 € za jednu ubytovaciu jednotku alebo 129 € za celý objekt.",
  "Pri nástupe sa vyberá vratná kaucia 200 € za pobyt. Po odubytovaní sa vracia v prípade, že na objekte nevznikli žiadne škody.",
  `Na Vianoce (noci ${holidayPrices.christmas.nights}) a Silvester (noci ${holidayPrices.silvester.nights}) platia sviatočné ceny uvedené v cenníku.`,
  "Presná cena bude potvrdená pri overení dostupnosti termínu.",
  "Odoslanie dopytu je nezáväzné.",
];

export const pricingIncluded = [
  "Ubytovanie v jednej samostatnej jednotke alebo v celom objekte podľa rezervácie.",
  "Wi-Fi, TV, kuchyňa a obývacia miestnosť.",
  "Parkovanie pre 4 vozidlá priamo pri objekte.",
  "Altánok, gril a oplotený exteriér.",
];

export const pricingSurcharges = [
  "Záverečné upratovanie: 69 € za jednotku alebo 129 € za celý objekt.",
  "Kaďa: 30 € / deň, sauna: 25 € / deň, spolu: 45 € / deň.",
  "Vratná kaucia: 200 € za pobyt.",
  "Počas leta, sviatkov a vybraných termínov môže platiť minimálne 3 noci.",
];

export const wellnessCards = [
  {
    title: "Sauna pre 6 osôb",
    text: "Sauna je ideálnym miestom na uvoľnenie tela a mysle. Počas pobytu ju môžu hostia využiť na večerný oddych, regeneráciu po aktívnom dni alebo ako príjemnú súčasť spoločného programu.",
    image: images.saunaExterior,
    alt: "Drevená sauna v exteriéri Pallovho Dvora",
  },
  {
    title: "Vonkajšia kaďa pod holým nebom",
    text: "Vonkajšia kaďa vytvára príjemný priestor na oddych v exteriéri. Je vhodná na pokojné večery, relax po turistike alebo chvíle, keď si chcete vychutnať teplo vody a atmosféru súkromného pobytu.",
    image: images.tub,
    alt: "Vonkajšia kaďa pri chate Pallov Dvor",
  },
];

export const wellnessAudience = [
  {
    title: "Rodiny",
    text: "Po dni plnom výletov a spoločných aktivít si môžu dopriať pokojný večer v súkromí chaty.",
  },
  {
    title: "Páry a dospelí hostia",
    text: "Sauna a vonkajšia kaďa vytvárajú príjemné prostredie na spomalenie a oddych.",
  },
  {
    title: "Firemné kolektívy",
    text: "Po pracovnom programe alebo teambuildingu ponúka oddychová zóna možnosť neformálneho uvoľnenia a spoločného času.",
  },
];

export const attractionTypes = [
  {
    title: "Prechádzky a príroda",
    text: "Pokojné prechádzky v okolí sú vhodné pre hostí, ktorí si chcú oddýchnuť od každodenného tempa a stráviť čas vonku.",
  },
  {
    title: "Turistika a výlety",
    text: "Okolie ponúka možnosti na kratšie aj dlhšie výlety. Po aktívnom dni sa môžete vrátiť späť do pohodlia chaty.",
  },
  {
    title: "Rodinný program",
    text: "Rodiny s deťmi ocenia nenáročné aktivity, výlety a prechádzky, ktoré môžu doplniť pohodový pobyt v súkromí chaty.",
  },
  {
    title: "Spoločný program pre skupiny",
    text: "Dospelí hostia a firemné kolektívy môžu pobyt doplniť o spoločné aktivity, výlety alebo pokojný teambuildingový program.",
  },
];

export const summerAttractions = [
  {
    title: "Jánošíkove diery",
    description:
      "Sústava tiesňav a kaňonov v Malej Fatre s lávkami, rebríkmi, reťazami a vodopádmi. Trasu si vyberte podľa kondície a počasia.",
    distance: "cca 25-35 min autom",
    category: "Príroda, turistika, rodinný výlet",
    suitableFor: "Rodiny so staršími deťmi, páry, aktívni hostia",
    image: "/images/attractions/janosikove-diery.jpg",
    url: "https://www.terchova.sk/navstevnik/turisticke-trasy/janosikove-diery",
    credit: "Foto: Sylwia Botev / Fundacja Nomos, CC BY 3.0 PL",
  },
  {
    title: "Vrátna dolina a Chleb",
    description:
      "Celoročné horské stredisko pri Terchovej. V lete ponúka turistiku, vývoz kabínkovou lanovkou na Chleb, výhľady a aktivity na Pasekách.",
    distance: "cca 30-40 min autom",
    category: "Turistika, lanovka, hory",
    suitableFor: "Rodiny, páry, turisti a skupiny",
    image: "/images/attractions/vratna-dolina.jpg",
    url: "https://vratna.sk/home/",
    credit: "Foto: Juloml, CC BY-SA 3.0 / GFDL",
  },
  {
    title: "Letné centrum Snowparadise Veľká Rača",
    description:
      "Lanovka na Dedovku, bobová dráha, rozhľadňa, bike park, horské kolobežky, trampolíny a ďalší rodinný program v Oščadnici.",
    distance: "cca 45-60 min autom",
    category: "Rodinné atrakcie, lanovka, cyklistika",
    suitableFor: "Rodiny, aktívni hostia a skupiny",
    image: "/images/attractions/velka-raca.jpg",
    url: "https://snowparadise.sk/",
    credit: "Foto: Michal Jakubský, CC BY 3.0",
  },
  {
    title: "Slovenský orloj v Starej Bystrici",
    description:
      "Drevený orloj a výrazná dominanta námestia v Starej Bystrici. Pokojný kultúrny tip na kratší výlet.",
    distance: "cca 25-35 min autom",
    category: "Kultúra, technická zaujímavosť, rodinný výlet",
    suitableFor: "Rodiny, páry, dospelí hostia",
    image: "/images/attractions/slovensky-orloj-stara-bystrica.jpg",
    url: "https://www.starabystrica.sk/",
    credit: "Foto: Fry72, Karel Frydrýšek, CC BY-SA 4.0",
  },
  {
    title: "Vychylovka / Múzeum kysuckej dediny",
    description:
      "Skanzen s ľudovou architektúrou a historickou lesnou úvraťovou železnicou.",
    distance: "cca 45-60 min autom",
    category: "Kultúra, história, rodina, technická pamiatka",
    suitableFor: "Rodiny, dospelí hostia, menšie skupiny",
    image: "/images/attractions/vychylovka-lesna-zeleznica.jpg",
    url: "https://vstupenky.kysuckemuzeum.sk/",
    credit: "Foto: Nils Öberg, CC BY-SA 3.0 / GFDL",
  },
  {
    title: "Hrad Strečno",
    description:
      "Hrad na brale nad riekou Váh s výhľadmi na Strečniansky priesmyk a okolie Malej Fatry.",
    distance: "cca 40-50 min autom",
    category: "História, výhľad, kultúra",
    suitableFor: "Rodiny, páry, dospelí hostia",
    image: "/images/attractions/hrad-strecno.webp",
    url: "https://slovakia.travel/hrad-strecno",
    credit: "Foto: 10ricardo, CC BY-SA 3.0",
    creditSource: "https://commons.wikimedia.org/wiki/File:Strecno_Castle_01.jpg",
    creditLicense: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
];

export const winterAttractions = [
  {
    title: "Lyžovanie vo Vrátnej",
    description:
      "Stredisko v Malej Fatre ponúka zjazdové lyžovanie, snowboarding, detské zóny, večerné lyžovanie aj vyznačené možnosti pre skialp. Prevádzka závisí od snehu a počasia.",
    distance: "cca 30-40 min autom",
    category: "Lyžovanie, snowboarding, skialp",
    suitableFor: "Rodiny, začiatočníci aj skúsení lyžiari",
    image: "/images/attractions/vratna-zima.jpg",
    url: "https://vratna.sk/vratna-v-zime/",
    credit: "Foto: Peter Derer, CC BY 3.0",
  },
  {
    title: "Snowparadise Veľká Rača",
    description:
      "Zimné stredisko v Oščadnici s lyžovaním, snowboardingom, skialpovými trasami a bobovou dráhou, ktorá premáva aj v zime pri vhodných podmienkach.",
    distance: "cca 45-60 min autom",
    category: "Lyžovanie, skialp, zimné atrakcie",
    suitableFor: "Rodiny, páry, športovci a skupiny",
    image: "/images/attractions/snowparadise-velka-raca-zima.jpg",
    url: "https://snowparadise.sk/cennik-v-zime/",
    credit: "Foto: Pudelek (Marcin Szala), CC BY-SA 3.0",
  },
  {
    title: "Zimná Oščadnica",
    description:
      "Okolie Oščadnice ponúka okrem zjazdoviek aj skialp, bežkovanie, sánkovanie a zimné prechádzky. Aktuálny stav trás si overte pred odchodom.",
    distance: "cca 45-55 min autom",
    category: "Bežkovanie, sánkovanie, zimné prechádzky",
    suitableFor: "Rodiny, rekreační športovci a páry",
    image: "/images/attractions/oscadnica-zima.jpg",
    url: "https://visit.oscadnica.sk/visit/zima.html",
    credit: "Foto: Pudelek, CC BY-SA 4.0",
  },
  {
    title: "Ski Makov a Makov–Kasárne",
    description:
      "Dve zimné lokality v Javorníkoch s ľahšími aj stredne náročnými zjazdovkami. Makov–Kasárne ponúka pri dostatku prírodného snehu aj upravené bežkárske trasy.",
    distance: "cca 60-75 min autom",
    category: "Lyžovanie, bežkovanie, Javorníky",
    suitableFor: "Rodiny, začiatočníci aj pokročilí",
    image: "/images/attractions/makov-kasarne-zima.jpg",
    url: "https://www.makov.sk/cestovny-ruch/zjazdove-lyzovanie/",
    credit: "Foto: Kirk, CC BY-SA 3.0",
  },
];

export const stayIdeas = [
  {
    title: "Rodinný víkend v súkromí",
    text: "Pokojný pobyt pre rodiny, ktoré chcú stráviť spoločný čas v chate s praktickým vybavením, oploteným objektom a možnosťou výletov v okolí.",
  },
  {
    title: "Oddych po aktívnom dni",
    text: "Pobyt pre hostí, ktorí chcú spojiť prechádzky, turistiku alebo výlety s večerným relaxom v saune a vonkajšej kadi.",
  },
  {
    title: "Firemný pobyt s oddychom",
    text: "Pobyt pre menšie firemné kolektívy, ktoré hľadajú priestor na pracovné stretnutie, spoločný program a pokojný relax.",
  },
  {
    title: "Pokojný víkend pre dospelých hostí",
    text: "Pobyt pre páry alebo menšie skupiny dospelých, ktoré hľadajú súkromie, rozhovory a oddych.",
  },
];

export const faqItems = [
  {
    question: "Je možné prenajať iba jednu ubytovaciu jednotku?",
    answer:
      "Áno. Pallov Dvor môžete prenajať ako jednu samostatnú jednotku pre najviac 8 osôb alebo ako celý objekt s kapacitou až 16 osôb.",
  },
  {
    question: "Aká je minimálna dĺžka pobytu?",
    answer:
      "Mimo sezóny sú to spravidla minimálne 2 noci. Počas leta, sviatkov, prázdnin a Silvestra platí spravidla minimálne 3 noci.",
  },
  {
    question: "Koľko stojí sauna a vonkajšia kaďa?",
    answer:
      "Kaďa stojí 30 € za deň, sauna 25 € za deň a spoločné využitie sauny s kaďou 45 € za deň.",
  },
  {
    question: "Koľko je vratná kaucia a poplatok za upratovanie?",
    answer:
      "Vratná kaucia je 200 €. Záverečné upratovanie stojí 69 € za jednu ubytovaciu jednotku alebo 129 € za celý objekt.",
  },
  {
    question: "Je pri chate parkovanie?",
    answer:
      "Áno, priamo pri objekte sú k dispozícii 4 parkovacie miesta.",
  },
];

export const rentalTypeOptions = [
  "1 samostatná ubytovacia jednotka",
  "Celý objekt",
  "Ešte neviem",
];

export const stayTypeOptions = [
  "Rodinný pobyt",
  "Pobyt pre dospelých hostí",
  "Firemný pobyt / teambuilding",
  "Iný typ pobytu",
];

export function pageMetadata({
  title,
  description,
  path,
  image = images.hero,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "sk_SK",
      type: "website",
      images: [
        {
          url: image,
          width: propertyPhotos.find((photo) => photo.src === image)?.width ?? 1200,
          height: propertyPhotos.find((photo) => photo.src === image)?.height ?? 630,
          alt: `${site.name} - ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      url: site.url,
      name: site.name,
      alternateName: ["Pallov Dvor Lutiše", "Chata Lutiše", site.subtitle],
      description: site.description,
      inLanguage: "sk-SK",
      publisher: {
        "@id": absoluteUrl("/#pallov-dvor"),
      },
    },
    {
      "@type": "LodgingBusiness",
      "@id": absoluteUrl("/#pallov-dvor"),
      name: site.name,
      alternateName: [
        site.subtitle,
        "Chata Lutiše",
        "Chata na prenájom Lutiše",
        "Ubytovanie Lutiše",
      ],
      url: site.url,
      description:
        "Chata na prenájom v Lutišiach s krátkodobým ubytovaním pre rodiny, skupiny dospelých hostí a menšie firemné stretnutia.",
      slogan: "Chata Lutiše na prenájom s kapacitou až 16 osôb.",
      image: [
        absoluteUrl(images.hero),
        absoluteUrl(images.exterior),
        absoluteUrl(images.interior),
        absoluteUrl(images.saunaTub),
      ],
      logo: absoluteUrl(site.brandLogo),
      telephone: "+421904955600",
      email: contact.email,
      priceRange: "od 159 EUR / noc",
      areaServed: [
        {
          "@type": "Place",
          name: "Lutiše",
        },
        {
          "@type": "Place",
          name: "Terchová",
        },
        {
          "@type": "Place",
          name: "Žilina a okolie",
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: contact.address,
        addressLocality: "Lutiše",
        addressCountry: "SK",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+421904955600",
        email: contact.email,
        contactType: "reservations",
        availableLanguage: ["sk"],
      },
      sameAs: [site.bookingUrl, site.googleMapsUrl],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: site.bookingRating.numericValue,
        bestRating: 10,
        ratingCount: site.bookingRating.reviewCount,
      },
      amenityFeature: [
        "Kapacita až 16 osôb",
        "2 samostatné ubytovacie jednotky",
        "Wi-Fi",
        "Sauna pre 6 osôb",
        "Vonkajšia kaďa",
        "Altánok a gril",
        "4 parkovacie miesta",
      ].map((name) => ({
        "@type": "LocationFeatureSpecification",
        name,
        value: true,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": absoluteUrl("/#faq"),
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const metadataBase = new URL(siteUrl);

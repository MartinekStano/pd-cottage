// Sviatočné ceny, akcie na Vianoce a Silvester 2026 a vianočný vzhľad webu.
// Popis, ceny a postup vypnutia: instruction/pages/holiday-offers.md.
import { basePrices, eur } from "./base-prices";

export { eur };

// Kampaň sa vypína sama podľa dátumu (slovenský čas). Stránky sa obnovujú každú hodinu
// (revalidate v app/layout.tsx a app/sitemap.ts), takže zmena sa prejaví najneskôr do hodiny.
// `enabled: false` vypne celú kampaň hneď pri ďalšom nasadení bez ohľadu na dátum.
export const holidaySeason = {
  enabled: true,
  // Vianočný vzhľad (farby, sneženie) zostáva do tohto dňa vrátane.
  themeUntil: "2027-01-06",
  barText: "Vianoce a Silvester v Pallovom Dvore",
  barDetail: "Akciové ceny pri priamej rezervácii",
};

// Ceny za noc za jednu jednotku (do 8 hostí); celý objekt je dvojnásobok.
// Schválené 10. 12. 2026: Vianoce bežne 239 / 269 €, akcia 219 €; Silvester bežne 459 €, akcia 399 €.
export const holidayPrices = {
  christmas: {
    nights: "23. – 29. 12.",
    regularWeekday: 239,
    regularWeekend: 269,
    promo: 219,
  },
  silvester: {
    nights: "30. 12. – 1. 1.",
    regular: 459,
    promo: 399,
  },
  // Zľava na saunu a kaďu počas akcie.
  wellnessDiscount: 0.2,
};

const wholeObject = (unitPrice: number) => unitPrice * 2;

// "−18 %": discount rounded down, so the label never promises more than the real saving.
function discountLabel(regular: number, promo: number) {
  return `−${Math.floor(((regular - promo) / regular) * 100)} %`;
}

const christmas = holidayPrices.christmas;
const silvester = holidayPrices.silvester;
const silvesterNights = 3;
const wellness = basePrices.wellness;
const withWellnessDiscount = (price: number) => Math.round(price * (1 - holidayPrices.wellnessDiscount));

export const holidayWellness = {
  discount: `${Math.round(holidayPrices.wellnessDiscount * 100)} %`,
  rows: [
    ["Kaďa", `${eur(wellness.tub)} / deň`, `${eur(withWellnessDiscount(wellness.tub))} / deň`],
    ["Sauna", `${eur(wellness.sauna)} / deň`, `${eur(withWellnessDiscount(wellness.sauna))} / deň`],
    ["Kaďa + sauna spolu", `${eur(wellness.both)} / deň`, `${eur(withWellnessDiscount(wellness.both))} / deň`],
  ],
};

export const cleaningNote = `upratovanie ${eur(basePrices.cleaning.unit)} za jednotku alebo ${eur(basePrices.cleaning.wholeObject)} za celý objekt`;
export const depositNote = `Vratná kaucia ${eur(basePrices.deposit)} pri príchode.`;

// Riadky do bežného cenníka (/cennik): sviatočné ceny bez akcie.
export const holidayPriceRows = [
  [`Vianoce (noci ${christmas.nights}) – jedna jednotka`, `${eur(christmas.regularWeekday)} / noc`, `${eur(christmas.regularWeekend)} / noc`],
  [`Vianoce (noci ${christmas.nights}) – celý objekt`, `${eur(wholeObject(christmas.regularWeekday))} / noc`, `${eur(wholeObject(christmas.regularWeekend))} / noc`],
  [`Silvester (noci ${silvester.nights}) – jedna jednotka`, `${eur(silvester.regular)} / noc`, `${eur(silvester.regular)} / noc`],
  [`Silvester (noci ${silvester.nights}) – celý objekt`, `${eur(wholeObject(silvester.regular))} / noc`, `${eur(wholeObject(silvester.regular))} / noc`],
];

export type HolidayPackage = {
  title: string;
  capacity: string;
  regular: string;
  promo: string;
  saving: string;
  perNight: string;
};

export const silvesterOffer = {
  path: "/silvester",
  label: "Silvester 2026",
  shortLabel: "Silvester",
  navLabel: "Silvester 2026",
  variant: "silvester" as const,
  // Posledný deň, keď sa ponuka zobrazuje a dá sa ešte rezervovať (príchod 30. 12.).
  visibleUntil: "2026-12-30",
  dateLabel: "30. 12. 2026 – 2. 1. 2027",
  nightsLabel: `noci ${silvester.nights}`,
  nights: silvesterNights,
  arrival: "streda 30. 12. od 15:00",
  departure: "sobota 2. 1. do 11:00",
  regularPerNight: eur(silvester.regular),
  promoPerNight: eur(silvester.promo),
  discountLabel: discountLabel(silvester.regular, silvester.promo),
  packages: [
    {
      title: "Jedna jednotka",
      capacity: "ML alebo PS, až 8 hostí",
      regular: eur(silvester.regular * silvesterNights),
      promo: eur(silvester.promo * silvesterNights),
      saving: eur((silvester.regular - silvester.promo) * silvesterNights),
      perNight: `${eur(silvester.promo)} / noc namiesto ${eur(silvester.regular)}`,
    },
    {
      title: "Celý objekt",
      capacity: "Obe jednotky, až 16 hostí",
      regular: eur(wholeObject(silvester.regular) * silvesterNights),
      promo: eur(wholeObject(silvester.promo) * silvesterNights),
      saving: eur(wholeObject(silvester.regular - silvester.promo) * silvesterNights),
      perNight: `${eur(wholeObject(silvester.promo))} / noc namiesto ${eur(wholeObject(silvester.regular))}`,
    },
  ] satisfies HolidayPackage[],
  included: [
    "Ubytovanie na 3 noci od 30. 12. do 2. 1.",
    "Akciová cena iba pri priamej rezervácii u nás",
    `Sauna a vonkajšia kaďa so zľavou ${Math.round(holidayPrices.wellnessDiscount * 100)} %`,
    "Parkovanie priamo pri chate a Wi-Fi",
  ],
  cleaning: `Záverečné upratovanie: ${eur(basePrices.cleaning.unit)} za jednotku, ${eur(basePrices.cleaning.wholeObject)} za celý objekt.`,
  // 2. 1. 2027 je sobota, teda víkendová noc mimo sezóny.
  extraNight: `Predĺženie o noc 29. 12. za vianočnú akciovú cenu ${eur(christmas.promo)} (celý objekt ${eur(wholeObject(christmas.promo))}), 2. 1. podľa bežného cenníka ${eur(basePrices.offSeason.unitWeekend)} (celý objekt ${eur(basePrices.offSeason.wholeWeekend)}).`,
  deposit: depositNote,
  // Názvy kariet z lib/events-data.ts, ktoré sa zobrazia ako tipy na program.
  eventTitles: [
    "Vianoce a ich tajomstvá vo Vychylovke",
    "Silvestrovský pochod na Hladký vrch",
    "Silvester v Čadci",
    "Vianočná Žilina: trhy a program na námestí",
    "Vianočné ľadové mestečko v Čadci",
  ],
};

// 23. – 26. 12. 2026 = Wed, Thu, Fri nights: 2 weekday + 1 weekend night.
const exampleRegular = christmas.regularWeekday * 2 + christmas.regularWeekend;
const examplePromo = christmas.promo * 3;

export const christmasOffer = {
  path: "/vianoce",
  label: "Vianoce 2026",
  shortLabel: "Vianoce",
  navLabel: "Vianočný pobyt",
  variant: "christmas" as const,
  // Posledný príchod, pri ktorom sa ešte stihnú 3 akciové noci (27., 28. a 29. 12.).
  visibleUntil: "2026-12-27",
  dateLabel: `noci ${christmas.nights} 2026`,
  nightsLabel: `noci ${christmas.nights}`,
  // Word joiner after the dash: Chrome otherwise breaks the line after "–" even before a no-break space.
  regularRange: `${christmas.regularWeekday} –⁠ ${eur(christmas.regularWeekend)}`,
  // Plain text for meta descriptions, without the invisible word joiner.
  regularRangePlain: `${christmas.regularWeekday} – ${christmas.regularWeekend} €`,
  promoPerNight: eur(christmas.promo),
  wholeObjectPromoPerNight: eur(wholeObject(christmas.promo)),
  // Largest discount is on Friday and Saturday nights (269 € → 219 €).
  discountLabel: `až ${discountLabel(christmas.regularWeekend, christmas.promo)}`,
  maxSavingPerNight: eur(christmas.regularWeekend - christmas.promo),
  maxSavingPerNightWholeObject: eur(wholeObject(christmas.regularWeekend - christmas.promo)),
  conditions: [
    `Každú noc ${christmas.nights} 2026, cez týždeň aj cez víkend`,
    "Minimálne 3 noci",
    "Iba pri priamej rezervácii u nás",
  ],
  priceRows: [
    ["Jedna jednotka (do 8 hostí)", eur(christmas.regularWeekday), eur(christmas.regularWeekend), eur(christmas.promo)],
    ["Celý objekt (do 16 hostí)", eur(wholeObject(christmas.regularWeekday)), eur(wholeObject(christmas.regularWeekend)), eur(wholeObject(christmas.promo))],
  ],
  example: {
    title: "Príklad: 23. – 26. 12. (3 noci)",
    rows: [
      ["Jedna jednotka", `${eur(examplePromo)} namiesto ${eur(exampleRegular)}, ušetríte ${eur(exampleRegular - examplePromo)}`],
      [
        "Celý objekt",
        `${eur(wholeObject(examplePromo))} namiesto ${eur(wholeObject(exampleRegular))}, ušetríte ${eur(wholeObject(exampleRegular - examplePromo))}`,
      ],
    ],
  },
  eventTitles: [
    "viaNOCný beh v Krásne",
    "Štefanský výstup na Vreteň",
    "Vianoce a ich tajomstvá vo Vychylovke",
    "Vianočná Žilina: trhy a program na námestí",
    "Vianočné ľadové mestečko v Čadci",
    "Otvorenie zimnej sezóny na Veľkej Rači",
  ],
};

export type HolidayOffer = typeof christmasOffer | typeof silvesterOffer;

// Today's date in Slovakia as "YYYY-MM-DD" (servers run in UTC).
export function todayInSlovakia(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Bratislava",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

// Christmas look (colours, snowfall) on the whole site.
export function isHolidayThemeActive(today = todayInSlovakia()) {
  return holidaySeason.enabled && today <= holidaySeason.themeUntil;
}

// Whether an offer page, its menu item and its promo prices are shown.
export function isOfferActive(offer: HolidayOffer, today = todayInSlovakia()) {
  return holidaySeason.enabled && today <= offer.visibleUntil;
}

export function activeHolidayOffers(today = todayInSlovakia()): HolidayOffer[] {
  return [christmasOffer, silvesterOffer].filter((offer) => isOfferActive(offer, today));
}

// Sviatočné ceny, akcie na Vianoce a Silvester 2026 a vianočný vzhľad webu.
// Popis, ceny a postup vypnutia: instruction/pages/holiday-offers.md.

// Zapína vianočný vzhľad (sneženie, lišta, farby), položku v menu, podstránky /vianoce a /silvester
// a ich záznam v sitemap. Po skončení sezóny (po 6. 1. 2027) nastav na false.
export const holidaySeason = {
  enabled: true,
  endsOn: "2027-01-06",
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
};

const wholeObject = (unitPrice: number) => unitPrice * 2;

// 1 197 € s nedeliteľnou medzerou, aby sa suma nezalomila.
export function eur(amount: number) {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} €`;
}

// "−18 %": discount rounded down, so the label never promises more than the real saving.
function discountLabel(regular: number, promo: number) {
  return `\u2212${Math.floor(((regular - promo) / regular) * 100)}\u00a0%`;
}

const christmas = holidayPrices.christmas;
const silvester = holidayPrices.silvester;
const silvesterNights = 3;

// Sauna a kaďa počas akcie so zľavou 20 % (bežne 30 / 25 / 45 € za deň).
export const holidayWellness = {
  discount: "20 %",
  rows: [
    ["Kaďa", "30 € / deň", "24 € / deň"],
    ["Sauna", "25 € / deň", "20 € / deň"],
    ["Kaďa + sauna spolu", "45 € / deň", "36 € / deň"],
  ],
};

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
  dateLabel: "30. 12. 2026 – 2. 1. 2027",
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
    "Sauna a vonkajšia kaďa so zľavou 20 %",
    "Parkovanie priamo pri chate a Wi-Fi",
  ],
  cleaning: "Záverečné upratovanie: 69 € za jednotku, 129 € za celý objekt.",
  extraNight: `Predĺženie o noc 29. 12. za vianočnú akciovú cenu ${eur(christmas.promo)} (celý objekt ${eur(wholeObject(christmas.promo))}), 2. 1. podľa bežného cenníka 189 € (celý objekt 379 €).`,
  deposit: "Vratná kaucia 200 € pri príchode.",
  // Názvy kariet z lib/events-data.ts, ktoré sa zobrazia ako tipy na program.
  eventTitles: [
    "Vianoce a ich tajomstvá vo Vychylovke",
    "Silvestrovský pochod na Hladký vrch",
    "Silvester v Čadci",
    "Vianočná Žilina: trhy a program na námestí",
    "Vianočné ľadové mestečko v Čadci",
  ],
};

export const christmasOffer = {
  path: "/vianoce",
  label: "Vianoce 2026",
  dateLabel: "23. – 30. 12. 2026",
  // Word joiner after the dash: Chrome otherwise breaks the line after "–" even before a no-break space.
  regularRange: `${christmas.regularWeekday}\u00a0–\u2060\u00a0${eur(christmas.regularWeekend)}`,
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
  // 23. – 26. 12. 2026 = Wed, Thu, Fri nights: 2 weekday + 1 weekend night.
  example: {
    title: "Príklad: 23. – 26. 12. (3 noci)",
    rows: [
      [
        "Jedna jednotka",
        `${eur(christmas.promo * 3)} namiesto ${eur(christmas.regularWeekday * 2 + christmas.regularWeekend)}, ušetríte ${eur(christmas.regularWeekday * 2 + christmas.regularWeekend - christmas.promo * 3)}`,
      ],
      [
        "Celý objekt",
        `${eur(wholeObject(christmas.promo) * 3)} namiesto ${eur(wholeObject(christmas.regularWeekday) * 2 + wholeObject(christmas.regularWeekend))}, ušetríte ${eur(wholeObject(christmas.regularWeekday * 2 + christmas.regularWeekend - christmas.promo * 3))}`,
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

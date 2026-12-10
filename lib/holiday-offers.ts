// Sviatočné ponuky (Vianoce a Silvester 2026) a vianočný vzhľad webu.
// Popis, ceny a postup vypnutia: instruction/pages/holiday-offers.md.

// Zapína vianočný vzhľad (sneženie, lišta, farby), položku v menu, podstránky /vianoce a /silvester
// a ich záznam v sitemap. Po skončení sezóny (po 6. 1. 2027) nastav na false.
export const holidaySeason = {
  enabled: true,
  endsOn: "2027-01-06",
  barText: "Vianoce a Silvester v Pallovom Dvore",
  barDetail: "Sauna a kaďa v cene pobytu",
};

export type HolidayPackage = {
  title: string;
  price: string;
  priceNote: string;
  capacity: string;
};

export const silvesterOffer = {
  path: "/silvester",
  label: "Silvester 2026",
  dateLabel: "30. 12. 2026 – 2. 1. 2027",
  nights: 3,
  arrival: "streda 30. 12. od 15:00",
  departure: "sobota 2. 1. do 11:00",
  packages: [
    {
      title: "Celý objekt",
      price: "1 390 €",
      priceNote: "za 3 noci spolu",
      capacity: "Obe jednotky, až 16 hostí",
    },
    {
      title: "Jedna jednotka",
      price: "749 €",
      priceNote: "za 3 noci spolu",
      capacity: "ML alebo PS, až 8 hostí",
    },
  ] satisfies HolidayPackage[],
  included: [
    "Ubytovanie na 3 noci od 30. 12. do 2. 1.",
    "Sauna a vonkajšia kaďa počas celého pobytu",
    "Záverečné upratovanie",
    "Parkovanie priamo pri chate a Wi-Fi",
  ],
  extraNight:
    "Predĺženie o noc 29. 12. alebo 2. 1. podľa bežného cenníka: jednotka 159 € (29. 12.) alebo 189 € (2. 1.), celý objekt 319 € alebo 379 €.",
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
  dateLabel: "19. – 30. 12. 2026",
  // Zimná fotka z okolia (Wikimedia Commons, evidencia v public/images/attractions/credits.md).
  image: "/images/attractions/oscadnica-zima.jpg",
  imageAlt: "Drevená kaplnka v Oščadnici pod snehom so zasneženými kopcami Kysúc",
  imageCredit: {
    label: "Zimná Oščadnica – foto Pudelek",
    sourceHref: "https://commons.wikimedia.org/wiki/File:O%C5%A1%C4%8Dadnica,_Slovakia_-_chapel.JPG",
    licenseLabel: "CC BY-SA 4.0",
    licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  conditions: [
    "Pobyt v termíne 19. – 30. 12. 2026 (odchod najneskôr 30. 12.)",
    "Minimálne 3 noci",
    "Platí pre jednu jednotku aj celý objekt",
  ],
  bonus: "Sauna a vonkajšia kaďa v cene počas celého pobytu",
  bonusValue: "Bežne 45 € za deň, pri 3 nociach ušetríte 135 €.",
  priceRows: [
    ["Jedna jednotka (do 8 hostí)", "159 € / noc", "189 € / noc"],
    ["Celý objekt (do 16 hostí)", "319 € / noc", "379 € / noc"],
  ],
  example: {
    title: "Príklad: 23. – 26. 12. (3 noci)",
    rows: [
      ["Jedna jednotka", "507 € + 69 € upratovanie = 576 €"],
      ["Celý objekt", "1 017 € + 129 € upratovanie = 1 146 €"],
    ],
  },
  eventTitles: [
    "viaNOCný beh v Krásne",
    "Otvorenie zimnej sezóny na Veľkej Rači",
    "Štefanský výstup na Vreteň",
    "Vianoce a ich tajomstvá vo Vychylovke",
    "Vianočná Žilina: trhy a program na námestí",
    "Vianočné ľadové mestečko v Čadci",
  ],
};

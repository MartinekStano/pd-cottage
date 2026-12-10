// Bežný cenník chaty: jediné miesto pre základné ceny, z ktorých sa skladajú tabuľky
// v cenníku (lib/site-data.ts) aj sviatočné ponuky (lib/holiday-offers.ts).
// Popis cenníka: instruction/pages/pricing.md.

export const basePrices = {
  // Mimo sezóny 1. 10. – 30. 6.
  offSeason: { unitWeekday: 159, unitWeekend: 189, wholeWeekday: 319, wholeWeekend: 379 },
  // Sezóna 1. 7. – 30. 9.
  season: { unitWeekday: 189, unitWeekend: 219, wholeWeekday: 379, wholeWeekend: 439 },
  // Za deň využitia.
  wellness: { tub: 30, sauna: 25, both: 45 },
  cleaning: { unit: 69, wholeObject: 129 },
  deposit: 200,
};

// 1 197 € s nedeliteľnou medzerou, aby sa suma nezalomila.
export function eur(amount: number) {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} €`;
}

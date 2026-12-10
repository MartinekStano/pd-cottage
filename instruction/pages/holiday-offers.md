# Vianoce a Silvester 2026 – sviatočné ceny, akcie a vianočný vzhľad

## Účel

Sezónna kampaň pripravená 10. decembra 2026. Má predať voľné vianočné a silvestrovské termíny priamo cez web, kde sú ceny nižšie ako na Booking.com. Na Vianoce aj na Silvestra sa dá prenajať celý objekt alebo jedna jednotka.

Ceny schválil majiteľ 10. 12. 2026. Všetky sviatočné a akciové ceny sa menia na jednom mieste, v `holidayPrices` v `lib/holiday-offers.ts`. Z nich sa prepočítajú ceny celého objektu, súčty za 3 noci, príklady aj texty na webe.

## Ceny (schválené 10. 12. 2026)

Ceny sú za jednu jednotku (ML alebo PS, do 8 hostí) a noc. Celý objekt (do 16 hostí) má dvojnásobnú cenu.

| Obdobie | Bežná cena (cenník) | Akcia pri priamej rezervácii |
| --- | --- | --- |
| Vianoce, noci 23. – 29. 12. | 239 € Ne – Št, 269 € Pi – So | 219 € každú noc |
| Silvester, noci 30. 12. – 1. 1. | 459 € | 399 € |

| Prenájom | Vianoce bežne | Vianoce akcia | Silvester bežne | Silvester akcia |
| --- | --- | --- | --- | --- |
| Jedna jednotka | 239 € / 269 € | 219 € | 459 € | 399 € |
| Celý objekt | 478 € / 538 € | 438 € | 918 € | 798 € |

Spoločné podmienky:

- minimálne 3 noci;
- sauna a vonkajšia kaďa so zľavou 20 % počas akcie: kaďa 24 € (bežne 30 €), sauna 20 € (25 €), spolu 36 € (45 €) za deň;
- upratovanie podľa bežného cenníka: 69 € za jednotku, 129 € za celý objekt;
- vratná kaucia 200 €.

Noci 19. – 22. 12. a 2. 1. sa účtujú podľa bežného zimného cenníka (jednotka 159 € / 189 €, celý objekt 319 € / 379 €).

### Ako je zľava zvýraznená

Aby bolo na prvý pohľad jasné, že ide o zľavu, každá akciová cena má:

- červenú nálepku so zľavou v percentách, zaokrúhlenú nadol, aby nesľubovala viac (Vianoce „až −18 %“ = 269 € → 219 €, Silvester „−13 %“);
- bežnú cenu s textom „Bežne“, preškrtnutú červenou čiarou;
- väčšiu akciovú cenu (na tmavom pozadí zlatou);
- zlatý pás s úsporou: Vianoce „Ušetríte až 50 € za každú noc“ (celý objekt až 100 €); Silvester „Ušetríte 180 €“ (jednotka) a „Ušetríte 360 €“ (celý objekt) za 3 noci.

Cenová sekcia má krátky nadpis bez ceny („Ceny na Vianoce 2026“, „Ceny na Silvestra 2026“), aby sa cena neopakovala v nadpise, popise a boxe; prvé, čo hosť vidí, je akciová cena. Podmienky (ktoré noci, minimum 3 noci, iba pri priamej rezervácii) sú priamo v boxe, resp. v zozname „Čo je dobré vedieť“.

Percentá aj sumy sa počítajú z `holidayPrices` (`discountLabel`, `maxSavingPerNight`, `maxSavingPerNightWholeObject`, `saving` v `lib/holiday-offers.ts`). Akciový box Vianoc je v `app/vianoce/page.tsx`, karty Silvestra v `components/promo-price-card.tsx` (na `/silvester` aj v cenníku).

## Čo kampaň zapína

Prepínač `holidaySeason.enabled` v `lib/holiday-offers.ts` naraz ovláda:

- vianočný vzhľad: atribút `data-season="christmas"` na `<html>` mení akcentovú farbu na vianočnú červenú (`--accent`, `--clay` v `app/globals.css`), pridáva zlatú `--gold`;
- sneženie (`components/snowfall.tsx`) v hero sekciách všetkých stránok, vo fotke na úvode a v tmavých CTA sekciách; pri `prefers-reduced-motion` je vypnuté;
- vianočnú lištu nad hlavičkou s odkazmi na obe akcie (`components/holiday-bar.tsx`);
- zvýraznenú položku menu `Vianoce a Silvester` s podpoložkami `Vianočný pobyt` a `Silvester 2026` (desktop aj mobil);
- sekciu `Vianoce a Silvester na chate` na úvode hneď pod základnými údajmi (`components/holiday-offers-section.tsx`), sviatočné eyebrow a štítok na fotke v hero;
- akciové ceny v cenníku (preškrtnutá bežná cena pri Silvestri, box s akciou pri sviatočných cenách);
- podstránky `/vianoce` a `/silvester` a ich záznam v sitemap. Pri vypnutej sezóne vracajú 404 (`notFound()`), aby neostali staré ponuky.

Tabuľka **Sviatočné ceny** v cenníku (`/cennik#sviatky`, dáta `holidayPriceRows`) zostáva aj po vypnutí sezóny; ukazuje bežné sviatočné ceny bez akcie.

## Vizuál bez fotiek

Na chatu nemáme zimné ani nočné fotografie a zimné fotky z okolia sa nehodili. Obe podstránky preto majú hero bez fotky (`components/holiday-hero.tsx`) s kreslenou scénou z `components/holiday-art.tsx`:

- **Vianoce:** tmavozelená nočná obloha, zlatý obrysový vianočný stromček s blikajúcimi svetielkami a sneženie (štýly `.christmas-sky`, `.twinkle`);
- **Silvester:** tmavomodrá nočná obloha, jemný zlatý ohňostroj, obrys „2027“ a sneženie (štýly `.silvester-sky`, `.firework`, `.holiday-outline`).

Rovnaké scény v menšej verzii (`HolidayBackdrop compact`) sú na kartách akcií na úvode a na karte Silvestra na stránke Vianoc. Pri `prefers-reduced-motion` sa ohňostroj ani svetielka nehýbu a sneženie je vypnuté.

## Silvester – `/silvester`

| Položka | Hodnota |
| --- | --- |
| Termín | 30. 12. 2026 – 2. 1. 2027, 3 noci (príchod st 30. 12. od 15:00, odchod so 2. 1. do 11:00) |
| Jedna jednotka (až 8 hostí) | 1 197 € za 3 noci namiesto 1 377 € (399 € / noc namiesto 459 €) |
| Celý objekt (až 16 hostí) | 2 394 € za 3 noci namiesto 2 754 € (798 € / noc namiesto 918 €) |
| Sauna a kaďa | so zľavou 20 % |
| Upratovanie | 69 € za jednotku, 129 € za celý objekt |
| Predĺženie | 29. 12. za vianočnú akciovú cenu 219 € (celý objekt 438 €), 2. 1. podľa cenníka 189 € (379 €) |
| Kaucia | 200 € |

Obsah stránky: hero s nočnou oblohou, akciové karty s preškrtnutou bežnou cenou (`components/promo-price-card.tsx`) a box „Čo je dobré vedieť“ (`#balik`), tabuľka wellness so zľavou, rámec „Štyri dni bez zhonu“ (30. 12. – 2. 1.), overené podujatia z `lib/events-data.ts` (Vychylovka, silvestrovský pochod na Hladký vrch, Silvester v Čadci, Vianočná Žilina so Silvestrom o 20:00, ľadové mestečko v Čadci), CTA na formulár a odkaz na vianočnú akciu.

## Vianoce – `/vianoce`

| Položka | Hodnota |
| --- | --- |
| Akciové noci | 23. – 29. 12. 2026 (odchod najneskôr 30. 12., nadväzuje na Silvester) |
| Akcia | 219 € za noc a jednotku namiesto 239 € (Ne – Št) / 269 € (Pi – So); celý objekt 438 € namiesto 478 € / 538 € |
| Podmienka | minimálne 3 noci, jedna jednotka aj celý objekt |
| Sauna a kaďa | so zľavou 20 % |
| Príklad 23. – 26. 12. (st, št, pi) | jednotka 657 € namiesto 747 € (ušetríte 90 €); celý objekt 1 314 € namiesto 1 494 € (ušetríte 180 €); k tomu upratovanie 69 € / 129 € |

Obsah stránky: hero s vianočným stromčekom, sekcia „Ceny na Vianoce 2026“ (akciový box s podmienkami, tabuľka bežných a akciových cien, výpočet príkladu), tabuľka wellness so zľavou, overené podujatia (viaNOCný beh v Krásne, otvorenie Veľkej Rače s kapustnicou 25. 12., Štefanský výstup na Vreteň, Vychylovka, Vianočná Žilina, ľadové mestečko v Čadci), karta so Silvestrom a CTA.

## Dostupnosť

Na Booking.com boli 10. 12. 2026 v overených termínoch voľné obe jednotky (napr. 19. – 22. 12., 23. – 26. 12., 27. – 31. 12., 29. 12. – 2. 1. a 1. – 5. 1.); pre 26. – 29. 12. Booking hlásil, že nemá voľné izby. Priame rezervácie mimo Bookingu tam vidieť nie sú, preto pred zverejnením over dostupnosť u majiteľa. Keď sa termín obsadí, uprav text alebo ponuku v `lib/holiday-offers.ts`.

## Booking.com

Web má byť lacnejší ako Booking. Odporúčané nastavenie na Bookingu je v `shared/booking-ceny.md`: sviatočné noci aspoň za bežnú sviatočnú cenu (Vianoce 239 € / 269 €, Silvester 459 € za jednotku), minimálne 3 noci. Akciové ceny a zľava na wellness platia iba pri priamej rezervácii.

## Vypnutie po sezóne

Po 6. 1. 2027 nastav `holidaySeason.enabled` na `false`, spusti build a nasaď. Web sa vráti do bežného vzhľadu, z menu a sitemap zmiznú `/vianoce` a `/silvester` a stránky vrátia 404. V cenníku zostane tabuľka sviatočných cien a karty Silvestra s bežnou cenou; pred ďalšou sezónou aktualizuj dátumy, ceny a výber podujatí.

## Otvorené body pre majiteľa

1. Potvrdiť, že termíny nie sú obsadené priamymi rezerváciami.
2. Nastaviť Booking podľa `shared/booking-ceny.md` (sviatočné ceny, minimum 3 noci).
3. Prípadné doplnky, ktoré web zatiaľ neuvádza (napr. fľaša sektu, drevo na oheň, neskorší odchod 2. 1.) – iba ak ich majiteľ skutočne zabezpečí.
4. Darčekový poukaz na pobyt ako vianočný darček – vyžaduje postup vystavenia a uplatnenia, zatiaľ nie je na webe.

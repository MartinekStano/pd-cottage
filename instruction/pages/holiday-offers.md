# Vianoce a Silvester 2026 – ponuky a vianočný vzhľad

## Účel

Sezónna promo kampaň pripravená 10. decembra 2026. Má predať voľné vianočné a silvestrovské termíny priamo cez web, kde sú ceny nižšie ako na Booking.com (rozhodnutie majiteľa z 10. 12. 2026). Na Silvestra sa dá prenajať celý objekt aj jedna jednotka.

Ceny a podmienky ponúk sú **návrh na schválenie majiteľom**. Menia sa na jednom mieste v `lib/holiday-offers.ts`.

## Čo kampaň zapína

Prepínač `holidaySeason.enabled` v `lib/holiday-offers.ts` naraz ovláda:

- vianočný vzhľad: atribút `data-season="christmas"` na `<html>` mení akcentovú farbu na vianočnú červenú (`--accent`, `--clay` v `app/globals.css`), pridáva zlatú `--gold`;
- sneženie (`components/snowfall.tsx`) v hero sekciách všetkých stránok, vo fotke na úvode a v tmavých CTA sekciách; pri `prefers-reduced-motion` je vypnuté;
- vianočnú lištu nad hlavičkou s odkazmi na obe ponuky (`components/holiday-bar.tsx`);
- zvýraznenú položku menu `Vianoce a Silvester` s podpoložkami `Vianočný pobyt` a `Silvester 2026` (desktop aj mobil);
- sekciu `Vianoce a Silvester na chate` na úvode hneď pod základnými údajmi (`components/holiday-offers-section.tsx`), sviatočné eyebrow a štítok na fotke v hero;
- podstránky `/vianoce` a `/silvester` a ich záznam v sitemap. Pri vypnutej sezóne vracajú 404 (`notFound()`), aby neostali staré ponuky.

Na chatu nemáme zimné fotografie, preto zimnú atmosféru dotvára sneženie a farby, nie úprava fotiek.

## Silvester – `/silvester`

| Položka | Návrh |
| --- | --- |
| Termín | 30. 12. 2026 – 2. 1. 2027, 3 noci (príchod st 30. 12. od 15:00, odchod so 2. 1. do 11:00) |
| Celý objekt (až 16 hostí) | 1 390 € za 3 noci (cena, ktorá už bola na webe) |
| Jedna jednotka (až 8 hostí) | 749 € za 3 noci |
| V cene | ubytovanie, sauna a vonkajšia kaďa počas celého pobytu, záverečné upratovanie, parkovanie, Wi-Fi |
| Predĺženie | 29. 12. alebo 2. 1. podľa cenníka: jednotka 159 € / 189 €, celý objekt 319 € / 379 € |
| Kaucia | 200 € |

Pre porovnanie: bežný cenník za tie isté 3 noci (st, št, pi) je jednotka 507 € + 69 € upratovanie + wellness 3 × 45 €, celý objekt 1 017 € + 129 € + 3 × 45 €. Silvestrovský balík je teda sviatočná cena, nie zľava; stránka preto zdôrazňuje konečnú cenu bez doplatkov a nižšiu cenu ako na portáloch, nie „ušetrenie“. Na Bookingu stála 10. 12. jedna jednotka na 4 silvestrovské noci 2 255 €.

Obsah stránky: hero bez fotky – silvestrovská nočná obloha so snežením, jemným zlatým ohňostrojom a obrysom „2027“ (`components/silvester-hero.tsx`, štýly `.silvester-sky`, `.firework` v `app/globals.css`; zimné fotky z okolia sa na Silvester nehodili a nočnú fotku chaty nemáme), balíky (`#balik`), rámec „Štyri dni bez zhonu“ (30. 12. – 2. 1.), overené podujatia z `lib/events-data.ts` (Vychylovka, silvestrovský pochod na Hladký vrch, Silvester v Čadci, Vianočná Žilina so Silvestrom o 20:00, ľadové mestečko v Čadci), CTA na formulár a odkaz na vianočnú ponuku.

## Vianoce – `/vianoce`

| Položka | Návrh |
| --- | --- |
| Termín | pobyty 19. – 30. 12. 2026, odchod najneskôr 30. 12. (nadväzuje na Silvester) |
| Podmienka | minimálne 3 noci, jedna jednotka aj celý objekt |
| Bonus | sauna a vonkajšia kaďa v cene počas celého pobytu (bežne 45 € / deň, pri 3 nociach 135 €) |
| Ceny | bežný zimný cenník: jednotka 159 € (Ne – Št) / 189 € (Pi – So), celý objekt 319 € / 379 €, upratovanie 69 € / 129 € |
| Príklad 23. – 26. 12. | jednotka 507 € + 69 € = 576 €, celý objekt 1 017 € + 129 € = 1 146 € |

Obsah stránky: hero so zimnou fotkou kaplnky v Oščadnici (Wikimedia Commons, Pudelek, CC BY-SA 4.0, autor a licencia sú v rohu fotky; rovnaká fotka je na karte Vianoc na úvode), bonus a podmienky, cenová tabuľka, výpočet príkladu, overené podujatia (viaNOCný beh v Krásne, otvorenie Veľkej Rače s kapustnicou 25. 12., Štefanský výstup na Vreteň, Vychylovka, Vianočná Žilina, ľadové mestečko v Čadci), karta so Silvestrom a CTA.

## Dostupnosť

Na Booking.com boli 10. 12. 2026 v overených termínoch voľné obe jednotky (napr. 19. – 22. 12., 23. – 26. 12., 26. – 28. 12., 29. 12. – 2. 1. a 1. – 5. 1.). Priame rezervácie mimo Bookingu tam vidieť nie sú, preto pred zverejnením over dostupnosť u majiteľa. Keď sa termín obsadí, uprav text alebo ponuku v `lib/holiday-offers.ts`.

## Booking.com

Web má byť lacnejší ako Booking. Silvester na Bookingu nastav na rovnaké 3 noci (30. 12. – 2. 1.) s príplatkom podľa `shared/booking-ceny.md`; vianočný bonus (sauna a kaďa v cene) je iba pre priame rezervácie.

## Vypnutie po sezóne

Po 6. 1. 2027 nastav `holidaySeason.enabled` na `false`, spusti build a nasaď. Web sa vráti do bežného vzhľadu, z menu a sitemap zmiznú `/vianoce` a `/silvester` a stránky vrátia 404. Karta Silvestra v cenníku zostane (dátumy berie z `silvesterOffer`); pred ďalšou sezónou aktualizuj dátumy, ceny a výber podujatí.

## Otvorené body pre majiteľa

1. Schváliť ceny: Silvester jednotka 749 € (polovica celého objektu je 695 €), celý objekt 1 390 € vrátane upratovania (doteraz nebolo uvedené, či je upratovanie v cene).
2. Schváliť vianočný bonus (sauna a kaďa v cene pri 3+ nociach, 19. – 30. 12.).
3. Potvrdiť, že termíny nie sú obsadené priamymi rezerváciami.
4. Prípadné doplnky do balíka, ktoré web zatiaľ neuvádza (napr. fľaša sektu, drevo na oheň, neskorší odchod 2. 1.) – iba ak ich majiteľ skutočne zabezpečí.
5. Darčekový poukaz na pobyt ako vianočný darček – vyžaduje postup vystavenia a uplatnenia, zatiaľ nie je na webe.

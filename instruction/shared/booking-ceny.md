# Zosúladenie cien na Booking.com s webom

Podklad z 10. decembra 2026. Platný cenník je na webe (`/cennik`, dáta v `lib/site-data.ts`). Booking sa upravuje ručne v administrácii Booking.com (extranet), web k nemu nemá prístup. Po úprave treba Booking znovu overiť na niekoľkých termínoch.

## Ako sme porovnávali

Ceny na Bookingu sme overili 10. 12. 2026 na viac ako 20 termínoch (zimné, letné, septembrové, vianočné a silvestrovské príchody, rôzny počet nocí a hostí). Booking ponúka dve rovnaké jednotky „3-spálňový dom“ pre 8 osôb. Celý objekt sa tam dá rezervovať len ako dve jednotky naraz. Cena nezávisí od počtu hostí. K cene za noci Booking pripočíta upratovanie 69 € za jednotku.

## Stav pred úpravou

| Položka | Web | Booking (10. 12. 2026) |
| --- | --- | --- |
| 1 jednotka, mimo sezóny, Ne – Št | 159 € / noc | ≈ 223,50 € / noc |
| 1 jednotka, mimo sezóny, Pi – So | 189 € / noc | 266 € / noc |
| 1 jednotka, sezóna, Ne – Št | 189 € / noc | 266 € / noc |
| 1 jednotka, sezóna, Pi – So | 219 € / noc | ≈ 307,50 € / noc |
| Sezóna | 1. 7. – 30. 9. | 1. 7. – 31. 8. (september za mimosezónne ceny) |
| Minimálny pobyt mimo sezóny | 2 noci | 2 noci |
| Minimálny pobyt v lete | 3 noci | 2 noci (overené 11. – 13. 7.) |
| Minimálny pobyt cez Vianoce | 3 noci | 2 noci (overené 24. – 26. 12.) |
| Silvester | celý objekt 1 390 € / 3 noci, sauna a kaďa v cene | príchod ≈ 27. 12. – 2. 1. len na 4 a viac nocí, 2 255 € za jednotku / 4 noci (celý objekt 4 510 €) |
| Upratovanie | 69 € jednotka, 129 € celý objekt | 69 € za jednotku, celý objekt 2 × 69 = 138 € |
| Kaucia | 200 € | 200 € v hotovosti |
| Sauna a kaďa | 30 € / 25 € / spolu 45 € za deň | „za príplatok“, bez ceny |

Ceny na Bookingu sú za noc zhruba o 40 % vyššie vo všetkých obdobiach. Príklad: 17. – 19. 1. 2027 (2 noci, nedeľa – utorok) stojí podľa webu 387 € (2 × 159 € + 69 €), na Bookingu 516 €.

## Čo nastaviť na Bookingu

Názvy menu v extranete sa môžu líšiť podľa jazyka; ceny a obmedzenia sú zvyčajne v časti **Ceny a dostupnosť → Kalendár** (hromadná úprava podľa dátumov a dní v týždni). Platí pre oba domy (obe jednotky).

### 1. Ceny za noc (za 1 jednotku)

Cena sa nastavuje na dátum noci. „Ne – Št“ sú noci začínajúce v nedeľu až štvrtok, „Pi – So“ noci z piatka na sobotu a zo soboty na nedeľu.

| Obdobie | Ne – Št | Pi – So |
| --- | ---: | ---: |
| Mimo sezóny: 1. 10. – 30. 6. | 159 € | 189 € |
| Sezóna: 1. 7. – 30. 9. | 189 € | 219 € |
| **Vianoce: noci 23. – 29. 12. 2026** | **aspoň 239 €** | **aspoň 269 €** |
| **Silvester: noci 30. 12. 2026 – 1. 1. 2027** | **aspoň 459 €** | **aspoň 459 €** |

Mimosezónne a sezónne ceny nastaviť na celý otvorený kalendár, **okrem sviatočných nocí 23. 12. – 1. 1.** Tie nastav až potom podľa posledných dvoch riadkov, inak by ich hromadná úprava prepísala na 159 € / 189 € a Booking by bol lacnejší ako web. Sviatočné ceny sú bežné ceny webu; web má navyše akciu (Vianoce 219 €, Silvester 399 € za noc) iba pri priamej rezervácii, takže na Bookingu môžu byť aj vyššie (s príplatkom). **September 2027 prepnúť na sezónne ceny** (dnes je za mimosezónne).

### 2. Minimálna dĺžka pobytu

| Obdobie | Minimum |
| --- | --- |
| Mimo sezóny | 2 noci (už sedí) |
| 1. 7. – 30. 9. | 3 noci |
| Vianoce: príchody 23. – 27. 12. 2026 (noci 23. – 29. 12.) | 3 noci (dnes je 2) |
| Silvester: noci 30. 12. 2026 – 1. 1. 2027 | 3 noci, príchod 30. 12. (dnes je 4) |
| Ostatné sviatky a prázdniny (Veľká noc, jarné prázdniny…) | 3 noci, termíny treba ešte určiť |

### 3. Silvester

Pobyt 30. 12. 2026 – 2. 1. 2027 (3 noci), dá sa prenajať jedna jednotka aj celý objekt. Na webe je bežná cena 459 € za noc a jednotku (1 377 € za 3 noci), v akcii pri priamej rezervácii 399 € (1 197 €). Na Bookingu nastav **aspoň 459 € za noc a jednotku**, teda aspoň 1 377 € za jednotku na 3 noci, alebo viac s príplatkom. Celý objekt sú na Bookingu dve jednotky, teda aspoň 2 754 €.

Sauna a kaďa **nie sú v cene**; zľava 20 % na wellness platí iba pri priamej rezervácii. Do popisu na Bookingu teda nič o wellness v cene nedopĺňaj.

### 4. Upratovanie, kaucia, wellness

- Upratovanie 69 € za jednotku nechať (sedí).
- Kaucia 200 € sedí.
- Do popisu ubytovania doplniť ceny wellness: kaďa 30 € / deň, sauna 25 € / deň, spolu 45 € / deň.

## Rozhodnuté 10. 12. 2026

- **Web má nižšie ceny ako Booking.** Tabuľka v bode 1 sú ceny webu; na Bookingu nastav ceny s príplatkom (výšku určí majiteľ, napr. + 15 – 20 %). Dnešných približne + 40 % môže ostať, ak to majiteľ chce.
- **Na Silvestra sa dá prenajať aj jedna jednotka.**
- **Sviatočné ceny na webe** (za jednotku a noc, celý objekt 2 ×): Vianoce, noci 23. – 29. 12., bežne 239 € (Ne – Št) / 269 € (Pi – So), akcia 219 €; Silvester, noci 30. 12. – 1. 1., bežne 459 €, akcia 399 €. Minimum 3 noci. Počas akcie sauna a kaďa so zľavou 20 %. Podrobnosti v `../pages/holiday-offers.md`.
- **Booking pre sviatočné noci:** nastav aspoň bežnú sviatočnú cenu webu, teda jednotka 23. – 29. 12. 239 € (Ne – Št) / 269 € (Pi – So) a 30. 12. – 1. 1. 459 € za noc, alebo vyššiu s príplatkom; minimum 3 noci (dnes je na Vianoce minimum 2 noci). Na Bookingu 10. 12. stála jednotka na 4 silvestrovské noci 2 255 € (asi 564 € za noc), čo je nad cenou webu. Akciové ceny a zľava na wellness platia iba pri priamej rezervácii.

## Rozhodnutia pred úpravou (pôvodný zoznam)

1. **Rovnaké ceny ako na webe, alebo príplatok na Bookingu?** Booking si z každej rezervácie strháva províziu podľa zmluvy. Pri rovnakých cenách ostane z rezervácie cez Booking menej ako z priamej. V EÚ Booking od 14. 11. 2024 (Akt o digitálnych trhoch) nesmie vyžadovať rovnaké ceny na vlastnom webe, takže vyššia cena na Bookingu je povolená. Dnešný rozdiel je asi +40 %, čo je výrazne viac ako bežná provízia. Ak má Booking ostať drahší, treba zvoliť príplatok (napr. + 15 – 20 %) a prepočítať tabuľku vyššie.
2. **Ktoré 3 noci tvoria silvestrovský balík?** *Vyriešené 10. 12. 2026: 30. 12. – 2. 1.* Pôvodne web dátumy neuvádzal.
3. **Dá sa na Silvester prenajať len jedna jednotka?** *Vyriešené 10. 12. 2026: áno, ceny sú v bode 3 vyššie.* Pôvodná otázka: web ponúkal balík len pre celý objekt a Booking nevie vynútiť rezerváciu oboch jednotiek naraz.
4. **Ktoré sviatky a prázdniny majú minimum 3 noci?** Web ich nemenuje (Vianoce, Veľká noc, jarné prázdniny Žilinského kraja a podobne). Booking potrebuje konkrétne dátumy.
5. **Upratovanie celého objektu:** web 129 €, Booking 138 € (2 × 69 €). Booking zľavu za celý objekt nevie nastaviť jednoducho. Možnosti: na webe uviesť 138 € (69 € za jednotku), alebo nechať 129 € ako výhodu priamej rezervácie.

Drobnosť: celý objekt na webe (319 / 379 / 379 / 439 €) je o 1 € drahší ako dve jednotky (318 / 378 / 378 / 438 €). Rozdiel netreba riešiť.

## Po úprave

1. Overiť na Bookingu aspoň: 2 noci v januári (Ne – Ut), víkend v marci, 3 noci v júli, 3 noci v septembri, 2 noci cez Vianoce (má byť odmietnuté) a silvestrovský balík.
2. Podľa rozhodnutí upraviť web (dátumy Silvestra, upratovanie, termíny sviatkov) a tento dokument.

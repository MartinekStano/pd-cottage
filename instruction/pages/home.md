# Domov

## Účel a aktuálny smer

Domov stručne predstavuje súkromnú chatu Pallov Dvor v Lutišiach, dve možnosti samostatného bývania a spoločné zázemie. Má viesť k overeniu termínu. Zmena vzhľadu a obsahových sekcií bola schválená majiteľom 21. októbra 2026 spolu s výmenou celej sady fotografií.

## Poradie sekcií

1. Svetlé delené hero: značka `Pallov Dvor`, veta `Priestor byť spolu.`, krátky úvod a nová reálna fotografia celej chaty. CTA `Overiť dostupnosť termínu` a `Spoznajte chatu` (kotva `#jednotky`). Na mobile text a fotografia pod sebou.
2. Jednoduchý prehľad: až 16 hostí, 2 jednotky, sauna a kaďa, od 159 € / noc za jednu jednotku.
3. `Jedna chata. Dva vlastné priestory.` — dve fotografické karty `ML – Pallov Dvor (bližšie k ceste)` a `PS – Pallov Dvor (bližšie k saune)`, každá do 8 hostí, 3 spálne a 2 kúpeľne. Prekliky na príslušné kotvy v ubytovaní. Dvojica portrétnych fotografií ukazuje príslušnú obývačku a spálňu.
4. `Deň vonku. Večer v teple.` — sauna a kaďa, odkaz na wellness.
5. `Vonku pri stole. Vnútri pri filme.` — kryté posedenie a spoločenská miestnosť s projektorom. Odkaz na kompletnú fotogalériu.
6. `Koľko vás príde?` — prenájom jednotky od 159 € / noc alebo celého objektu od 319 € / noc. Preklik na cenník a atrakcie; presná cena podľa termínu.
7. FAQ a sekcia `Čo o nás hovoria hostia` (`components/guest-reviews-section.tsx`): dve karty s hodnotením z Booking.com a z Máp Google, každá s odkazom na profil.
8. Záverečné CTA na nezáväzné overenie termínu.

## Pravidlá

Používať iba novú sadu a mapovanie v `shared/photo-map.md` / `lib/photography.ts`. Dlhé opakované SEO odseky nahradiť stručným prirodzeným textom; zachovať lokalitu Lutiše v obsahu a metadátach. Kapacity, ceny a vybavenie sa redizajnom nemenia. Wellness je spoločné doplnkové zázemie, nie samostatná služba mimo pobytu. Zachovať prírodnú paletu a čitateľnosť na mobile.

## Hodnotenia hostí

Sekcia hodnotení ukazuje iba súhrnnú známku a počet hodnotení zo služieb Booking.com a Google, bez vkladania cudzích widgetov, skriptov a cookies (rozhodnutie majiteľa z 10. decembra 2026). Jednotlivé recenzie sa na web nepreberajú.

- Údaje sú v `lib/site-data.ts`: `site.bookingRating` (známka, slovné hodnotenie podľa Bookingu, počet), `site.googleRating` a `site.googleMapsUrl`; karty skladá `reviewSources`.
- Stav k 10. 12. 2026: Booking.com 8,7 z 10, `Vynikajúce`, 3 hodnotenia; Google 5,0 z 5, 2 recenzie.
- Odkaz na Google používa CID miesta (`https://www.google.com/maps?cid=1379700900305853733`), ktorý sa pri zmene názvu profilu nemení.
- Známku z Bookingu používa aj štruktúrovaný údaj `aggregateRating` (stupnica 10). Google hodnotenie sa do štruktúrovaných údajov nepridáva, aby sa nemiešali dve stupnice; profil v Mapách je iba v `sameAs`.
- Pri novom hodnotení na Bookingu alebo Googli prepíš známku, počet a pri Bookingu aj slovné hodnotenie presne tak, ako ho Booking zobrazuje pri známke.

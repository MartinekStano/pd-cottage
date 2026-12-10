# Cenník

## Účel

Stránka má prehľadne zobraziť ceny ubytovania v chate Pallov Dvor, vysvetliť možnosti prenájmu, sezóny, wellness príplatky, minimálnu dĺžku pobytu a motivovať návštevníka k dopytu.

Hlavné CTA:

- Overiť dostupnosť termínu

Sekundárne CTA:

- Poslať nezáväzný dopyt

Platný cenník je na webe. Rozdiely voči Booking.com a postup ich zosúladenia sú v `../shared/booking-ceny.md`.

## Úvod

Nadpis:

Cenník ubytovania Pallov Dvor

Podnadpis:

Vyberte si prenájom jednej samostatnej ubytovacej jednotky alebo celého objektu podľa veľkosti skupiny, termínu a typu pobytu.

CTA:

- Overiť dostupnosť termínu
- Poslať nezáväzný dopyt

## Rýchly prehľad cien

Cenové karty:

- 1 samostatná jednotka: od 159 € / noc. Vhodné pre rodiny, páry, dospelých hostí alebo menšie skupiny.
- Celý objekt: od 319 € / noc. Vhodné pre väčšie rodiny, skupiny dospelých hostí alebo menšie firemné kolektívy s kapacitou až 16 osôb.

## Cenník - 1 samostatná ubytovacia jednotka

Jedna samostatná jednotka je vhodná pre menší pobyt v súkromí s kapacitou maximálne 8 osôb. Cena sa líši podľa sezóny a dňa v týždni.

| Obdobie | Nedeľa - štvrtok | Piatok - sobota |
| --- | ---: | ---: |
| Mimo sezóny (1. 10. - 30. 6.) | 159 € / noc | 189 € / noc |
| Sezóna (1. 7. - 30. 9.) | 189 € / noc | 219 € / noc |

## Cenník - celý objekt

Prenájom celého objektu je vhodný pre väčšie skupiny hostí, rodiny alebo menšie firemné kolektívy. Celková kapacita chaty je maximálne 16 osôb.

| Obdobie | Nedeľa - štvrtok | Piatok - sobota |
| --- | ---: | ---: |
| Mimo sezóny (1. 10. - 30. 6.) | 319 € / noc | 379 € / noc |
| Sezóna (1. 7. - 30. 9.) | 379 € / noc | 439 € / noc |

## Minimálna dĺžka pobytu

- Mimo sezóny: minimálne 2 noci
- Leto, sviatky a prázdniny: minimálne 3 noci
- Sezóna: minimálne 3 noci
- Vianoce (noci 23. – 29. 12.) a Silvester (noci 30. 12. – 1. 1.): minimálne 3 noci

## Wellness príplatky

Sauna a vonkajšia kaďa sú dostupné ako doplnkové služby k pobytu. Hostia si môžu vybrať samostatné využitie alebo zvýhodnený balík.

| Služba | Cena |
| --- | ---: |
| Kaďa | 30 € / deň |
| Sauna | 25 € / deň |
| Kaďa + sauna spolu | 45 € / deň |

Poznámka: Balík kaďa + sauna pôsobí výhodnejšie než samostatné objednanie oboch služieb.

## Sviatočné ceny (`#sviatky`)

Sekcia je hneď pod cenníkom celého objektu. Dáta: `holidayPriceRows` v `lib/holiday-offers.ts` (ceny v `holidayPrices`). Ceny schválil majiteľ 10. 12. 2026.

Nadpis:

Sviatočné ceny

Text:

Na noci 23. – 29. 12. a 30. 12. – 1. 1. platia sviatočné ceny. Celý objekt má dvojnásobnú cenu jednej jednotky. Minimálny pobyt sú 3 noci.

| Obdobie | Nedeľa - štvrtok | Piatok - sobota |
| --- | ---: | ---: |
| Vianoce (noci 23. – 29. 12.) – jedna jednotka | 239 € / noc | 269 € / noc |
| Vianoce (noci 23. – 29. 12.) – celý objekt | 478 € / noc | 538 € / noc |
| Silvester (noci 30. 12. – 1. 1.) – jedna jednotka | 459 € / noc | 459 € / noc |
| Silvester (noci 30. 12. – 1. 1.) – celý objekt | 918 € / noc | 918 € / noc |

Počas sviatočnej sezóny je pod textom box „Akcia pri priamej rezervácii“: Vianoce 219 € za noc namiesto 239 – 269 €, Silvester 399 € namiesto 459 € (za jednotku), sauna a kaďa so zľavou 20 %, s odkazmi na `/vianoce` a `/silvester`.

## Silvester

Nadpis:

Silvestrovský pobyt

Text:

Na Silvestra prenajímame jednu jednotku aj celý objekt na 3 noci (noci 30. 12. – 1. 1., pobyt 30. 12. 2026 – 2. 1. 2027). Bežná cena je 459 € za noc a jednotku.

Cenové karty (dáta v `lib/holiday-offers.ts`, `silvesterOffer`):

- Silvester – jedna jednotka: 1 377 € / 3 noci, ML alebo PS, až 8 hostí
- Silvester – celý objekt: 2 754 € / 3 noci, obe jednotky, až 16 hostí

Kým trvá silvestrovská akcia (do 30. 12. 2026), sú karty akciové (`components/promo-price-card.tsx`): nálepka −13 %, preškrtnutá bežná cena, akciová cena 1 197 € / 2 394 € za 3 noci a úspora, pod nimi odkaz na `/silvester`. Od 1024 px sú karty pod sebou (v polovičnom stĺpci by sa cena nezmestila), od 640 px do 1023 px vedľa seba. Podrobnosti: `holiday-offers.md`.

## Dôležité informácie

- Mimo sezóny trvá od 1. októbra do 30. júna.
- Sezóna trvá od 1. júla do 30. septembra.
- Ceny sa môžu líšiť podľa sezóny, termínu a dĺžky pobytu.
- Minimálna dĺžka pobytu mimo sezóny je 2 noci.
- Počas leta, sviatkov, prázdnin a Silvestra platí minimálna dĺžka pobytu spravidla 3 noci.
- Wellness služby sú účtované ako príplatok, ak nie je uvedené inak.
- Za záverečné upratovanie sa účtuje poplatok 69 € za jednu ubytovaciu jednotku alebo 129 € za celý objekt.
- Pri nástupe sa vyberá vratná kaucia 200 € za pobyt. Po odubytovaní sa vracia v prípade, že na objekte nevznikli žiadne škody.
- Presná cena bude potvrdená pri overení dostupnosti termínu.
- Odoslanie dopytu je nezáväzné.

## Záverečná CTA

Nadpis:

Overte si cenu pre váš termín

Text:

Napíšte nám plánovaný termín, počet osôb a typ pobytu. Radi vám potvrdíme dostupnosť a pripravíme konkrétnu cenovú ponuku.

CTA:

- Overiť dostupnosť termínu
- Poslať nezáväzný dopyt

## Fotografie

Aktívne fotografie (mapovanie v `shared/photo-map.md`):

- /images/pallov-dvor/exterier/pallov-dvor-06-altanok-kryte-posedenie.webp
- /images/pallov-dvor/exterier/pallov-dvor-01-chata-hlavny-pohlad.webp
- /images/pallov-dvor/exterier/pallov-dvor-09-kupacia-kada.webp

Fotografie boli 21. 10. 2026 nahradené novou sadou. Pri každej ďalšej úprave používaj `lib/photography.ts` a `shared/photo-map.md`; obrázkové karty a fotosekcie rešpektujú orientáciu skutočných záberov.

Majiteľ pri kontrole konzistencie potvrdil sezónnu cenu do 30. septembra. Rovnaký rozsah 1. 7. – 30. 9. platí v oboch tabuľkách, poznámkach aj úvodnom texte; sumy sa nemenia. Cenník jednej jednotky platí pre obe jednotky. Sekundárne CTA smeruje na ubytovanie, aby neduplikovalo primárne overenie termínu.

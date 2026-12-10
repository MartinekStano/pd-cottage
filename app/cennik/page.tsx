import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/cta-section";
import { Hero } from "@/components/hero";
import { ImageCard } from "@/components/image-card";
import { PriceCard } from "@/components/price-card";
import { ResponsiveTable } from "@/components/responsive-table";
import { SectionHeader } from "@/components/section-header";
import { PromoPriceCard } from "@/components/promo-price-card";
import {
  activeHolidayOffers,
  christmasOffer,
  holidayPrices,
  holidayPriceRows,
  holidayWellness,
  silvesterOffer,
} from "@/lib/holiday-offers";
import {
  images,
  minimumStay,
  pageMetadata,
  priceCards,
  priceNotes,
  pricingIncluded,
  pricingSurcharges,
  site,
  unitPriceRows,
  wellnessRows,
  wholeObjectPriceRows,
} from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Cenník chaty Lutiše",
  description:
    "Cenník prenájmu chaty v Lutišiach: sezónne ceny za jednotku a celý objekt, sauna a kaďa za deň, upratovací poplatok a vratná kaucia.",
  path: "/cennik",
  image: images.pricingHero,
});

export default function PricingPage() {
  const offers = activeHolidayOffers();
  const christmasActive = offers.includes(christmasOffer);
  const silvesterActive = offers.includes(silvesterOffer);

  return (
    <>
      <Hero
        eyebrow="Cenník ubytovania"
        image={images.pricingHero}
        imageAlt="Exteriér chaty Pallov Dvor"
        title="Cenník chaty Pallov Dvor v Lutišiach"
        subtitle="Vyberte si prenájom jednej samostatnej ubytovacej jednotky alebo celej chaty podľa veľkosti skupiny, termínu a typu pobytu."
        actions={[
          { label: site.primaryCta, href: site.ctaHref },
          { label: "Porovnať ubytovanie", href: "/ubytovanie#pri-brane" },
        ]}
      />

      <div
        aria-hidden="true"
        className="h-4 border-y border-[var(--border)] bg-[var(--bg)] sm:h-5"
      />

      <section className="section-pad">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            align="center"
            title="Rýchly prehľad cien"
            text="Základné ceny sa líšia podľa rozsahu prenájmu, sezóny a dňa v týždni. Mimo sezóny je od 1. októbra do 30. júna, sezóna trvá od 1. júla do 30. septembra."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {priceCards.map((card, index) => (
              <PriceCard key={card.title} highlighted={index === 1} {...card} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--surface)]">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <SectionHeader
              eyebrow="1 samostatná jednotka"
              title="Cenník jednej ubytovacej jednotky"
              text="Pre jednotky ML aj PS platí rovnaký cenník. Každá poskytuje ubytovanie najviac 8 hosťom."
            />
          </div>
          <ResponsiveTable
            caption="Cenník jednej samostatnej ubytovacej jednotky"
            headers={["Obdobie", "Nedeľa - štvrtok", "Piatok - sobota"]}
            rows={unitPriceRows}
          />
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <SectionHeader eyebrow="V cene pobytu" title="Čo máte zahrnuté" />
            <ul className="mt-6 grid gap-3">
              {pricingIncluded.map((item) => (
                <li className="flex gap-3 leading-7 text-[var(--muted)]" key={item}>
                  <span className="text-[var(--sage)]" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8">
            <SectionHeader eyebrow="Doplatky a podmienky" title="Na čo myslieť pri rozpočte" />
            <ul className="mt-6 grid gap-3">
              {pricingSurcharges.map((item) => (
                <li className="flex gap-3 leading-7 text-[var(--muted)]" key={item}>
                  <span className="text-[var(--clay)]" aria-hidden="true">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <SectionHeader
              eyebrow="Celý objekt"
              title="Cenník prenájmu celého objektu"
              text="Prenájom celého objektu je vhodný pre väčšie rodiny, skupiny dospelých hostí alebo menšie firemné kolektívy. Celková kapacita chaty je maximálne 16 osôb."
            />
          </div>
          <ResponsiveTable
            caption="Cenník prenájmu celého objektu"
            headers={["Obdobie", "Nedeľa - štvrtok", "Piatok - sobota"]}
            rows={wholeObjectPriceRows}
          />
        </div>
      </section>

      <section className="section-pad border-t border-[var(--border)]" id="sviatky">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:px-10">
          <div>
            <SectionHeader
              eyebrow="Vianoce a Silvester"
              title="Sviatočné ceny"
              text={`Na noci ${holidayPrices.christmas.nights} a ${holidayPrices.silvester.nights} platia sviatočné ceny. Celý objekt má dvojnásobnú cenu jednej jednotky. Minimálny pobyt sú 3 noci.`}
            />
            {offers.length > 0 ? (
              <div className="mt-6 rounded-lg border border-[var(--accent)] bg-[var(--bg)] p-5 text-sm leading-6" data-animate>
                <p className="font-semibold text-[var(--accent)]">Akcia pri priamej rezervácii</p>
                <p className="mt-1 text-[var(--muted)]">
                  {[
                    christmasActive
                      ? `Vianoce ${christmasOffer.promoPerNight} za noc namiesto ${christmasOffer.regularRange}`
                      : null,
                    silvesterActive
                      ? `Silvester ${silvesterOffer.promoPerNight} za noc namiesto ${silvesterOffer.regularPerNight}`
                      : null,
                  ]
                    .filter(Boolean)
                    .join(", ")}{" "}
                  (za jednotku). Sauna a kaďa so zľavou {holidayWellness.discount}.
                </p>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-semibold">
                  {christmasActive ? (
                    <Link className="text-[var(--accent)] underline underline-offset-4" href={christmasOffer.path}>
                      Vianočná akcia
                    </Link>
                  ) : null}
                  {silvesterActive ? (
                    <Link className="text-[var(--accent)] underline underline-offset-4" href={silvesterOffer.path}>
                      Silvestrovská akcia
                    </Link>
                  ) : null}
                </p>
              </div>
            ) : null}
          </div>
          <ResponsiveTable
            caption="Sviatočné ceny na Vianoce a Silvester"
            headers={["Obdobie", "Nedeľa - štvrtok", "Piatok - sobota"]}
            rows={holidayPriceRows}
          />
        </div>
      </section>

      <section className="section-pad bg-[var(--surface)]">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:items-start lg:px-10">
          <div>
            <SectionHeader
              eyebrow="Dĺžka pobytu"
              title="Minimálna dĺžka pobytu"
              text="Pri vybraných termínoch môže byť minimálna dĺžka pobytu dlhšia. Presné podmienky potvrdíme pri overení dostupnosti."
            />
            <ul className="mt-6 grid gap-3">
              {minimumStay.map((item) => (
                <li
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 text-base font-semibold text-[var(--text)]"
                  key={item}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader
              eyebrow="Sauna a kaďa"
              title="Doplnkové využitie oddychovej zóny"
              text="Sauna a vonkajšia kaďa sú dostupné ako doplnkové služby k pobytu. Uvedené ceny platia za jeden deň využitia."
            />
            <div className="mt-6">
              <ResponsiveTable
                caption="Ceny doplnkového využitia sauny a vonkajšej kade"
                compact
                headers={["Služba", "Cena"]}
                rows={wellnessRows}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:px-10">
          <div>
            <SectionHeader
              eyebrow="Vybrané termíny"
              title="Silvestrovský pobyt"
              text={`Na Silvestra prenajímame jednu jednotku aj celý objekt na 3 noci (${silvesterOffer.nightsLabel}, pobyt ${silvesterOffer.dateLabel}). Bežná cena je ${silvesterOffer.regularPerNight} za noc a jednotku.`}
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {silvesterOffer.packages.map((item, index) =>
                silvesterActive ? (
                  <PromoPriceCard
                    capacity={item.capacity}
                    discount={silvesterOffer.discountLabel}
                    highlighted={index === 1}
                    key={item.title}
                    note="za 3 noci spolu"
                    promo={item.promo}
                    regular={item.regular}
                    saving={item.saving}
                    title={`Silvester – ${item.title.toLowerCase()}`}
                  />
                ) : (
                  <PriceCard
                    highlighted={index === 1}
                    key={item.title}
                    price={`${item.regular} / 3 noci`}
                    text={`${item.capacity}. Vratná kaucia: 200 €.`}
                    title={`Silvester – ${item.title.toLowerCase()}`}
                  />
                ),
              )}
            </div>
            {silvesterActive ? (
              <Link
                className="mt-6 inline-block text-sm font-semibold text-[var(--accent)] underline underline-offset-8"
                href={silvesterOffer.path}
              >
                Pozrieť silvestrovskú akciu ↗
              </Link>
            ) : null}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <ImageCard
              alt="Celý objekt Pallov Dvor"
              image={images.wholeObject}
              title="Celý objekt"
              text="Prenájom oboch samostatných jednotiek pre väčšiu skupinu hostí."
            />
            <ImageCard
              alt="Sauna a vonkajšia kaďa pri chate"
              image={images.wellnessPackage}
              title="Oddychová zóna"
              text="Sauna a vonkajšia kaďa ako doplnok k pobytu."
            />
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--surface)]">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:px-10">
          <SectionHeader align="center" title="Dôležité informácie" />
          <ul className="mt-8 grid gap-3">
            {priceNotes.map((note) => (
              <li
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 text-base leading-7 text-[var(--muted)]"
                key={note}
              >
                {note}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        title="Overte si cenu pre váš termín"
        text="Napíšte nám plánovaný termín, počet osôb a typ pobytu. Radi vám potvrdíme dostupnosť a pripravíme konkrétnu cenovú ponuku."
        secondary={{ label: "Pozrieť jednotky", href: "/ubytovanie#pri-brane" }}
      />
    </>
  );
}

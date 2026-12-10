import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/cta-section";
import { HolidayBackdrop } from "@/components/holiday-art";
import { SnowflakeIcon } from "@/components/holiday-bar";
import { HolidayEvents } from "@/components/holiday-events";
import { HolidayHero } from "@/components/holiday-hero";
import { ResponsiveTable } from "@/components/responsive-table";
import { SectionHeader } from "@/components/section-header";
import {
  christmasOffer,
  holidaySeason,
  holidayWellness,
  silvesterOffer,
} from "@/lib/holiday-offers";
import { images, pageMetadata, site } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Vianoce 2026 na chate v Lutišiach",
  description:
    "Vianoce v Pallovom Dvore: akciová cena 219 € za noc a jednotku namiesto 239 – 269 € na noci 23. – 29. 12. 2026, celá chata pre 16 hostí 438 € za noc. Sauna a kaďa so zľavou 20 %.",
  path: christmasOffer.path,
  image: images.hero,
  keywords: [
    "Vianoce na chate 2026",
    "vianočný pobyt Kysuce",
    "chata na Vianoce Lutiše",
    "chata so saunou cez Vianoce",
  ],
});

export default function ChristmasPage() {
  if (!holidaySeason.enabled) {
    notFound();
  }

  return (
    <>
      <HolidayHero
        variant="christmas"
        eyebrow={`Vianoce · ${christmasOffer.dateLabel}`}
        title="Vianoce na chate"
        subtitle={`Sviatky pri jednom veľkom stole, zimné výlety cez deň a večer v saune alebo v horúcej kadi. Teraz za akciovú cenu ${christmasOffer.promoPerNight} za noc.`}
        actions={[
          { label: "Overiť vianočný termín", href: site.ctaHref },
          { label: "Pozrieť ceny", href: "#ponuka" },
        ]}
      />

      <section className="section-pad scroll-mt-28" id="ponuka">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:px-10">
          <div>
            <SectionHeader
              eyebrow="Vianočná akcia"
              title={`${christmasOffer.promoPerNight} za noc namiesto ${christmasOffer.regularRange}`}
              text="Akciová cena za jednu jednotku a noc pri priamej rezervácii platí každú noc, cez týždeň aj cez víkend. Celý objekt má dvojnásobnú cenu."
            />
            <div className="mt-8 rounded-lg border-2 border-[var(--gold)] bg-[var(--dark)] p-6 text-white shadow-lg sm:p-8" data-animate>
              <div className="flex items-start justify-between gap-4">
                <p className="flex items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--gold)]">
                  <SnowflakeIcon className="h-4 w-4" />
                  Vianočná akcia
                </p>
                <p className="promo-sticker shrink-0 rounded-full bg-[var(--clay)] px-4 py-2 text-base font-bold text-white shadow-md">
                  <span className="sr-only">Zľava </span>
                  {christmasOffer.discountLabel}
                </p>
              </div>
              <p className="mt-5 text-lg text-white/75">
                Bežne{" "}
                <s className="decoration-[#e07a5f] decoration-2">{christmasOffer.regularRange} / noc</s>
              </p>
              <p className="font-serif text-5xl leading-tight text-[var(--gold)] sm:text-6xl">
                <span className="sr-only">Akciová cena </span>
                {christmasOffer.promoPerNight}
                <span className="text-2xl text-white/90 sm:text-3xl"> / noc</span>
              </p>
              <p className="mt-1 text-sm text-white/76">
                za jednu jednotku do 8 hostí, celý objekt {christmasOffer.wholeObjectPromoPerNight} / noc
              </p>
              <div className="mt-5 rounded-md bg-[var(--gold)] px-4 py-3 text-[var(--dark)]">
                <p className="font-semibold">Ušetríte až {christmasOffer.maxSavingPerNight} za každú noc</p>
                <p className="mt-0.5 text-sm">
                  Pri 3 nociach 23. – 26. 12. je to {christmasOffer.exampleSaving.unit} za jednotku a{" "}
                  {christmasOffer.exampleSaving.wholeObject} za celý objekt.
                </p>
              </div>
              <ul className="mt-5 grid gap-2 text-sm">
                {christmasOffer.conditions.map((item) => (
                  <li className="flex gap-2" key={item}>
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="grid gap-6 lg:pt-2">
            <ResponsiveTable
              caption="Vianočné ceny ubytovania za noc a akciová cena"
              headers={["Cena za noc", "Bežne Ne – Št", "Bežne Pi – So", "Akcia"]}
              rows={christmasOffer.priceRows}
            />
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm" data-animate>
              <h3 className="font-serif text-2xl leading-tight">{christmasOffer.example.title}</h3>
              <dl className="mt-4 grid gap-3 text-sm leading-6">
                {christmasOffer.example.rows.map(([label, value]) => (
                  <div className="flex flex-col justify-between gap-1 border-b border-[var(--border)] pb-3 last:border-0 last:pb-0 sm:flex-row sm:gap-4" key={label}>
                    <dt className="font-semibold">{label}</dt>
                    <dd className="text-[var(--muted)] sm:text-right">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
                Upratovanie 69 € za jednotku alebo 129 € za celý objekt. Vratná kaucia 200 € pri
                príchode. Pri priamej rezervácii u nás platíte menej ako cez rezervačné portály.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--surface)]">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:px-10">
          <SectionHeader
            eyebrow="Sauna a kaďa"
            title={`Wellness so zľavou ${holidayWellness.discount}`}
            text="Počas vianočnej akcie máte saunu aj vonkajšiu kaďu lacnejšie. Ceny platia za deň využitia."
          />
          <ResponsiveTable
            caption="Ceny sauny a kade počas vianočnej akcie"
            compact
            headers={["Služba", "Bežne", "Počas akcie"]}
            rows={holidayWellness.rows}
          />
        </div>
      </section>

      <HolidayEvents
        eyebrow="Vianoce v okolí"
        title="Čo podniknúť cez sviatky"
        text="Overené podujatia počas vianočného pobytu. Na Veľkej Rači je 25. 12. kapustnica a 26. 12. detské preteky, ak to dovolí sneh."
        titles={christmasOffer.eventTitles}
      />

      <section className="section-pad">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <Link
            className="group grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-sm transition duration-300 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:grid-cols-[0.9fr_1.1fr]"
            href={silvesterOffer.path}
          >
            <div className="relative isolate aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-72">
              <HolidayBackdrop compact variant="silvester" />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="text-sm font-semibold uppercase text-[var(--accent)]">
                Silvester · {silvesterOffer.dateLabel}
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">Zostaňte aj na Silvestra</h2>
              <p className="mt-4 text-base leading-8 text-[var(--muted)]">
                {silvesterOffer.promoPerNight} za noc namiesto {silvesterOffer.regularPerNight}. Jedna
                jednotka {silvesterOffer.packages[0].promo} za 3 noci, celá chata{" "}
                {silvesterOffer.packages[1].promo}.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                Silvestrovská akcia
                <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>
        </div>
      </section>

      <CTASection
        title="Strávte Vianoce v Pallovom Dvore"
        text="Napíšte nám termín a počet hostí. Dostupnosť a presnú cenu potvrdíme čo najskôr."
        secondary={{ label: "Silvester 2026", href: silvesterOffer.path }}
      />
    </>
  );
}

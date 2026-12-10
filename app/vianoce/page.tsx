import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/cta-section";
import { SnowflakeIcon } from "@/components/holiday-bar";
import { Hero } from "@/components/hero";
import { HolidayEvents } from "@/components/holiday-events";
import { ResponsiveTable } from "@/components/responsive-table";
import { SectionHeader } from "@/components/section-header";
import { christmasOffer, holidaySeason, silvesterOffer } from "@/lib/holiday-offers";
import { images, pageMetadata, site } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Vianoce 2026 na chate v Lutišiach",
  description:
    "Vianočný pobyt v Pallovom Dvore od 19. do 30. 12. 2026: pri pobyte od 3 nocí sauna a vonkajšia kaďa v cene. Jedna jednotka od 159 € za noc, celá chata pre 16 hostí od 319 € za noc.",
  path: christmasOffer.path,
  image: christmasOffer.image,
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
      <Hero
        eyebrow={`Vianoce · ${christmasOffer.dateLabel}`}
        image={christmasOffer.image}
        imageAlt={christmasOffer.imageAlt}
        imageCredit={christmasOffer.imageCredit}
        title="Vianoce na chate"
        subtitle="Sviatky pri jednom veľkom stole, zimné výlety cez deň a večer v saune alebo v horúcej kadi. Pri pobyte od 3 nocí máte wellness v cene."
        actions={[
          { label: "Overiť vianočný termín", href: site.ctaHref },
          { label: "Pozrieť ponuku", href: "#ponuka" },
        ]}
      />

      <section className="section-pad scroll-mt-28" id="ponuka">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:px-10">
          <div>
            <SectionHeader
              eyebrow="Vianočná ponuka"
              title="Sauna a kaďa ako darček k pobytu"
              text="Počas Vianoc platí bežný zimný cenník a k pobytu od 3 nocí pridáme saunu a vonkajšiu kaďu na celý pobyt."
            />
            <div className="mt-8 rounded-lg border border-[var(--accent)] bg-[var(--dark)] p-6 text-white shadow-sm" data-animate>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--gold)]">
                <SnowflakeIcon className="h-4 w-4" />
                Bonus k pobytu
              </p>
              <p className="mt-3 font-serif text-3xl leading-tight">{christmasOffer.bonus}</p>
              <p className="mt-3 text-base leading-7 text-white/76">{christmasOffer.bonusValue}</p>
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
          <div className="grid gap-6">
            <ResponsiveTable
              caption="Ceny ubytovania počas vianočnej ponuky"
              headers={["Prenájom", "Nedeľa – štvrtok", "Piatok – sobota"]}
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
                Sauna a kaďa sú v cene. Vratná kaucia 200 € pri príchode. Pri priamej
                rezervácii u nás platíte menej ako cez rezervačné portály.
              </p>
            </div>
          </div>
        </div>
      </section>

      <HolidayEvents
        eyebrow="Vianoce v okolí"
        title="Čo podniknúť cez sviatky"
        text="Overené podujatia počas vianočného pobytu. Na Veľkej Rači závisí otvorenie sezóny, kapustnica 25. 12. aj detské preteky 26. 12. od snehu."
        titles={christmasOffer.eventTitles}
      />

      <section className="section-pad bg-[var(--surface)]">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <Link
            className="group grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)] shadow-sm transition duration-300 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:grid-cols-[0.9fr_1.1fr]"
            href={silvesterOffer.path}
          >
            <div className="relative aspect-[16/10] md:aspect-auto md:min-h-72">
              <Image
                alt="Sauna a vonkajšia kúpacia kaďa vo dvore chaty"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
                fill
                sizes="(max-width: 767px) 100vw, 45vw"
                src={images.saunaTub}
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="text-sm font-semibold uppercase text-[var(--accent)]">
                Silvester · {silvesterOffer.dateLabel}
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
                Zostaňte aj na Silvestra
              </h2>
              <p className="mt-4 text-base leading-8 text-[var(--muted)]">
                Tri noci so saunou, kaďou a upratovaním v cene. Celá chata 1 390 €, jedna
                jednotka 749 €.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                Silvestrovský balík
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

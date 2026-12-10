import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/cta-section";
import { Hero } from "@/components/hero";
import { HolidayEvents } from "@/components/holiday-events";
import { PriceCard } from "@/components/price-card";
import { SectionHeader } from "@/components/section-header";
import { christmasOffer, holidaySeason, silvesterOffer } from "@/lib/holiday-offers";
import { images, pageMetadata, site } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Silvester 2026 na chate v Lutišiach",
  description:
    "Silvestrovský pobyt v Pallovom Dvore od 30. 12. 2026 do 2. 1. 2027: 3 noci so saunou, vonkajšou kaďou a upratovaním v cene. Celá chata pre 16 hostí 1 390 €, jedna jednotka pre 8 hostí 749 €.",
  path: silvesterOffer.path,
  image: images.saunaTub,
  keywords: [
    "Silvester na chate 2026",
    "silvestrovský pobyt Kysuce",
    "chata na Silvester Lutiše",
    "Silvester chata so saunou",
    "Silvester pre skupinu 16 osôb",
  ],
});

const program = [
  {
    day: "30. 12.",
    title: "Príchod",
    text: "Ubytovanie od 15:00. Prvý večer pri spoločnom stole, v saune alebo v horúcej kadi.",
  },
  {
    day: "31. 12.",
    title: "Silvester",
    text: "Cez deň výlet do okolia, napríklad silvestrovský pochod na Hladký vrch alebo program v Čadci. Večer sauna, kaďa a polnoc vo vlastnom dvore.",
  },
  {
    day: "1. 1.",
    title: "Nový rok",
    text: "Pomalé raňajky, prechádzka alebo lyžovanie vo Vrátnej či na Veľkej Rači podľa snehových podmienok.",
  },
  {
    day: "2. 1.",
    title: "Odchod",
    text: "Odchod do 11:00. Ak sa vám ešte nechce domov, pobyt môžete predĺžiť o noc podľa cenníka.",
  },
];

export default function SilvesterPage() {
  if (!holidaySeason.enabled) {
    notFound();
  }

  return (
    <>
      <Hero
        eyebrow={`Silvester · ${silvesterOffer.dateLabel}`}
        image={images.saunaTub}
        imageAlt="Sauna a vonkajšia kúpacia kaďa vo dvore Pallovho Dvora"
        title="Silvester v Pallovom Dvore"
        subtitle="Tri noci na chate v Lutišiach s vlastnou saunou a horúcou kaďou vo dvore. Rok ukončíte v pokoji so svojimi ľuďmi, bez rezervácií v reštaurácii a bez cestovania domov."
        actions={[
          { label: "Rezervovať Silvester", href: site.ctaHref },
          { label: "Čo je v cene", href: "#balik" },
        ]}
      />

      <section className="section-pad scroll-mt-28" id="balik">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Silvestrovský balík"
            title="Konečná cena za celé 3 noci"
            text="Vyberte si celú chatu pre veľkú partiu alebo jednu samostatnú jednotku. Sauna, kaďa aj záverečné upratovanie sú v cene, nič ďalšie nedoplácate."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.9fr] lg:items-start">
            {silvesterOffer.packages.map((item, index) => (
              <PriceCard
                highlighted={index === 0}
                items={[item.capacity, ...silvesterOffer.included.slice(1, 3)]}
                key={item.title}
                price={item.price}
                text={item.priceNote}
                title={item.title}
              />
            ))}
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm" data-animate>
              <h3 className="font-serif text-2xl leading-tight">V cene balíka</h3>
              <ul className="mt-5 grid gap-3 text-sm leading-6">
                {silvesterOffer.included.map((item) => (
                  <li className="flex gap-3" key={item}>
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-6 grid gap-3 border-t border-[var(--border)] pt-5 text-sm leading-6">
                <div>
                  <dt className="font-semibold">Príchod a odchod</dt>
                  <dd className="text-[var(--muted)]">
                    {silvesterOffer.arrival}, {silvesterOffer.departure}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">Dlhší pobyt</dt>
                  <dd className="text-[var(--muted)]">{silvesterOffer.extraNight}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Kaucia</dt>
                  <dd className="text-[var(--muted)]">{silvesterOffer.deposit}</dd>
                </div>
              </dl>
            </div>
          </div>
          <p className="mt-6 text-sm leading-6 text-[var(--muted)]">
            Pri priamej rezervácii u nás platíte menej ako cez rezervačné portály. Termín
            potvrdíme po overení dostupnosti; jednotky ML a PS sa dajú rezervovať aj samostatne.
          </p>
        </div>
      </section>

      <section className="section-pad bg-[var(--surface)]">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Ako môže vyzerať váš Silvester"
            title="Štyri dni bez zhonu"
          />
          <ol className="stagger-list mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {program.map((step) => (
              <li
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-6"
                data-animate
                key={step.day}
              >
                <p className="font-serif text-3xl text-[var(--accent)]">{step.day}</p>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <HolidayEvents
        eyebrow="Silvester v okolí"
        title="Program na posledné dni roka"
        text="Overené podujatia, ktoré stihnete počas silvestrovského pobytu. Časy a ceny sa môžu zmeniť, preto si ich pred cestou overte cez odkaz pri podujatí."
        titles={silvesterOffer.eventTitles}
      />

      <CTASection
        title="Zarezervujte si Silvester na chate"
        text="Napíšte nám, koľko vás príde a či chcete celú chatu alebo jednu jednotku. Dostupnosť potvrdíme čo najskôr."
        secondary={{ label: "Vianočná ponuka", href: christmasOffer.path }}
      />
    </>
  );
}

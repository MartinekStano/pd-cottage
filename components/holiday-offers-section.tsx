import Image from "next/image";
import Link from "next/link";
import { christmasOffer, holidaySeason, silvesterOffer } from "@/lib/holiday-offers";
import { images } from "@/lib/site-data";
import { SnowflakeIcon } from "./holiday-bar";
import { Snowfall } from "./snowfall";

const offers = [
  {
    href: christmasOffer.path,
    eyebrow: `Vianoce · ${christmasOffer.dateLabel}`,
    title: "Vianoce na chate",
    text: "Pri pobyte od 3 nocí máte saunu a vonkajšiu kaďu v cene. Jedna jednotka od 159 € za noc.",
    cta: "Vianočná ponuka",
    image: images.dining,
    alt: "Jedáleň s veľkým stolom a červenými kockovanými záclonami",
  },
  {
    href: silvesterOffer.path,
    eyebrow: `Silvester · ${silvesterOffer.dateLabel}`,
    title: "Silvester v Pallovom Dvore",
    text: "Tri noci so saunou, kaďou a upratovaním v cene. Celá chata 1 390 €, jedna jednotka 749 €.",
    cta: "Silvestrovský balík",
    image: images.saunaTub,
    alt: "Sauna a vonkajšia kúpacia kaďa vo dvore chaty",
  },
];

// Home page teaser for the Christmas and New Year's Eve offers (only during the holiday season).
export function HolidayOffersSection() {
  if (!holidaySeason.enabled) {
    return null;
  }

  return (
    <section className="relative isolate overflow-hidden bg-[var(--pine)] text-white">
      <Snowfall count={30} seed={5} />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
              <SnowflakeIcon className="h-4 w-4" />
              Sviatočné ponuky
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              Vianoce a Silvester na chate
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-white/75">
            Pri priamej rezervácii u nás platíte menej ako cez rezervačné portály.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {offers.map((offer) => (
            <Link
              className="group grid overflow-hidden rounded-lg bg-[var(--surface)] text-[var(--text)] shadow-lg transition duration-300 pressable hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)] sm:grid-cols-[0.9fr_1.1fr]"
              href={offer.href}
              key={offer.href}
            >
              <div className="relative aspect-[16/10] sm:aspect-auto sm:min-h-56">
                <Image
                  alt={offer.alt}
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 767px) 45vw, 25vw"
                  src={offer.image}
                />
              </div>
              <div className="flex flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  {offer.eyebrow}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-tight">{offer.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{offer.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                  {offer.cta}
                  <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

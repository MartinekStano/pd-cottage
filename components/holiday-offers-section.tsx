import Link from "next/link";
import {
  activeHolidayOffers,
  christmasOffer,
  holidayWellness,
  silvesterOffer,
} from "@/lib/holiday-offers";
import { HolidayBackdrop, type HolidayVariant } from "./holiday-art";
import { SnowflakeIcon } from "./holiday-bar";
import { Snowfall } from "./snowfall";

const teaserText: Record<HolidayVariant, string> = {
  christmas: `${christmasOffer.promoPerNight} za noc namiesto ${christmasOffer.regularRange} na ${christmasOffer.nightsLabel}. Sauna a kaďa o ${holidayWellness.discount} lacnejšie.`,
  silvester: `${silvesterOffer.promoPerNight} za noc namiesto ${silvesterOffer.regularPerNight}. Jedna jednotka ${silvesterOffer.packages[0].promo} za 3 noci, celá chata ${silvesterOffer.packages[1].promo}.`,
};

const teaserTitle: Record<HolidayVariant, string> = {
  christmas: "Vianoce na chate",
  silvester: "Silvester v Pallovom Dvore",
};

const teaserCta: Record<HolidayVariant, string> = {
  christmas: "Vianočná akcia",
  silvester: "Silvestrovská akcia",
};

// Home page teaser for the Christmas and New Year's Eve offers (only during the holiday season).
export function HolidayOffersSection() {
  const offers = activeHolidayOffers();
  if (offers.length === 0) {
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
              Sviatočné akcie
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              {offers.map((offer) => offer.shortLabel).join(" a ")} na chate
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-white/75">
            Pri priamej rezervácii u nás platíte menej ako cez rezervačné portály.
          </p>
        </div>
        <div className={`mt-8 grid gap-5 ${offers.length > 1 ? "md:grid-cols-2" : ""}`}>
          {offers.map((offer) => (
            <Link
              className={`group grid overflow-hidden rounded-lg bg-[var(--surface)] text-[var(--text)] shadow-lg transition duration-300 pressable hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)] sm:grid-cols-[0.8fr_1.2fr] ${offers.length > 1 ? "md:grid-cols-1 lg:grid-cols-[0.8fr_1.2fr]" : ""}`}
              href={offer.path}
              key={offer.path}
            >
              <div className="relative isolate aspect-[16/9] overflow-hidden sm:aspect-auto sm:min-h-56">
                <HolidayBackdrop compact variant={offer.variant} />
              </div>
              <div className="flex flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  {offer.shortLabel} · {offer.dateLabel}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-tight">{teaserTitle[offer.variant]}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{teaserText[offer.variant]}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                  {teaserCta[offer.variant]}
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

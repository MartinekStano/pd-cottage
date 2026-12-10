import Link from "next/link";
import { activeHolidayOffers, holidaySeason } from "@/lib/holiday-offers";

export function SnowflakeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
    >
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" />
      <path d="M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5" />
      <path d="M4 10.2l3.4-.9-.9-3.4M20 13.8l-3.4.9.9 3.4M4 13.8l3.4.9-.9 3.4M20 10.2l-3.4-.9.9-3.4" />
    </svg>
  );
}

// Seasonal announcement bar above the header; shown only while an offer can still be booked.
export function HolidayBar() {
  const offers = activeHolidayOffers();
  if (offers.length === 0) {
    return null;
  }

  const text = offers.length > 1 ? holidaySeason.barText : `${offers[0].label} v Pallovom Dvore`;

  return (
    <div className="holiday-bar text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 py-2.5 text-center text-sm sm:px-8 lg:px-10">
        <p className="flex items-center gap-2 font-semibold">
          <SnowflakeIcon className="h-4 w-4 shrink-0 text-[var(--gold)]" />
          {text}
        </p>
        <p className="hidden text-white/80 md:block">{holidaySeason.barDetail}</p>
        <p className="flex items-center gap-3">
          {offers.map((offer, index) => (
            <span className="flex items-center gap-3" key={offer.path}>
              {index > 0 ? (
                <span aria-hidden="true" className="text-white/40">
                  ·
                </span>
              ) : null}
              <Link
                className="font-semibold text-[var(--gold)] underline decoration-[color-mix(in_srgb,var(--gold)_50%,transparent)] underline-offset-4 transition hover:text-white"
                href={offer.path}
              >
                {offer.shortLabel}
              </Link>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

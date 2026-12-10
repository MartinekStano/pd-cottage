import Link from "next/link";
import { decemberEvents } from "@/lib/events-data";
import { EventCard } from "./event-card";
import { SectionHeader } from "./section-header";

type HolidayEventsProps = {
  eyebrow: string;
  title: string;
  text: string;
  titles: string[];
};

// Verified events from lib/events-data.ts picked by title for the holiday offer pages.
export function HolidayEvents({ eyebrow, title, text, titles }: HolidayEventsProps) {
  const events = titles
    .map((name) => decemberEvents.find((event) => event.title === name))
    .filter((event) => event !== undefined);

  return (
    <section className="section-pad border-t border-[var(--border)]">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader eyebrow={eyebrow} title={title} text={text} />
        <div className="stagger-list mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.title} {...event} />
          ))}
        </div>
        <Link
          className="mt-8 inline-block text-sm font-semibold text-[var(--accent)] underline underline-offset-8"
          href="/aktualne-udalosti"
        >
          Všetky podujatia v okolí ↗
        </Link>
      </div>
    </section>
  );
}

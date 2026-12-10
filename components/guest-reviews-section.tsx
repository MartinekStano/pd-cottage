import { plural } from "@/lib/plural";
import { reviewSources, type ReviewSource } from "@/lib/site-data";
import { SectionHeader } from "./section-header";

function ReviewCard({ source }: { source: ReviewSource }) {
  return (
    <div className="flex flex-col gap-5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="min-w-20 rounded-lg bg-[var(--pine)] px-4 py-3 text-center text-white shadow-sm">
          <span className="block font-serif text-3xl leading-none">{source.value}</span>
          <span className="mt-1 block text-xs text-white/75">{source.scale}</span>
        </div>
        <p className="text-sm leading-6 text-[var(--muted)]">
          <span className="font-semibold text-[var(--text)]">{source.name}</span>
          <br />
          {source.label ? `${source.label} · ` : null}
          {plural(source.reviewCount, source.countWords[0], source.countWords[1], source.countWords[2])}
        </p>
      </div>
      <a
        aria-label={`${source.linkLabel} (otvorí sa v novom okne)`}
        className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--border-strong)] px-6 py-3 text-center text-sm font-semibold transition pressable hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        href={source.url}
        rel="noreferrer"
        target="_blank"
      >
        {source.linkLabel}
      </a>
    </div>
  );
}

export function GuestReviewsSection() {
  return (
    <section className="section-pad">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-10">
        <SectionHeader
          eyebrow="Hodnotenia hostí"
          title="Čo o nás hovoria hostia"
          text="Skúsenosti hostí nájdete na Booking.com aj v Mapách Google. Po pobyte nám tam môžete zanechať vlastné hodnotenie."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:w-[42rem]">
          {reviewSources.map((source) => (
            <ReviewCard key={source.name} source={source} />
          ))}
        </div>
      </div>
    </section>
  );
}

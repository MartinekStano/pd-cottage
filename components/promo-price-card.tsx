type PromoPriceCardProps = {
  title: string;
  capacity: string;
  regular: string;
  promo: string;
  note: string;
  detail?: string;
  highlighted?: boolean;
};

// Price card with the regular price struck through and the promotional price.
export function PromoPriceCard({
  title,
  capacity,
  regular,
  promo,
  note,
  detail,
  highlighted = false,
}: PromoPriceCardProps) {
  return (
    <article
      className={`motion-card relative rounded-lg border p-6 shadow-sm transition duration-300 hover:shadow-lg ${
        highlighted
          ? "border-[var(--accent)] bg-[var(--dark)] text-[var(--surface)]"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
      }`}
      data-animate
    >
      <span className="absolute right-5 top-5 rounded-full bg-[var(--clay)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-white">
        Akcia
      </span>
      <h3 className="pr-20 font-serif text-2xl leading-tight">{title}</h3>
      <p className={`mt-1 text-sm ${highlighted ? "text-white/70" : "text-[var(--muted)]"}`}>{capacity}</p>
      <p className={`mt-5 text-base ${highlighted ? "text-white/60" : "text-[var(--muted)]"}`}>
        <span className="sr-only">Bežná cena </span>
        <s>{regular}</s>
      </p>
      <p className={`font-serif text-4xl ${highlighted ? "text-white" : "text-[var(--accent)]"}`}>
        <span className="sr-only">Akciová cena </span>
        {promo}
      </p>
      <p className={`mt-1 text-sm ${highlighted ? "text-white/76" : "text-[var(--muted)]"}`}>{note}</p>
      {detail ? (
        <p className={`mt-4 border-t pt-4 text-sm ${highlighted ? "border-white/15 text-white/76" : "border-[var(--border)] text-[var(--muted)]"}`}>
          {detail}
        </p>
      ) : null}
    </article>
  );
}

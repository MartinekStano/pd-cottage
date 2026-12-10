type PromoPriceCardProps = {
  title: string;
  capacity: string;
  regular: string;
  promo: string;
  note: string;
  discount?: string;
  saving?: string;
  detail?: string;
  highlighted?: boolean;
};

// Promo price card: discount sticker, regular price struck through in red, promo price
// and a gold "you save" strip, so the discount is obvious at a glance.
export function PromoPriceCard({
  title,
  capacity,
  regular,
  promo,
  note,
  discount,
  saving,
  detail,
  highlighted = false,
}: PromoPriceCardProps) {
  return (
    <article
      className={`motion-card relative rounded-lg border-2 p-6 shadow-sm transition duration-300 hover:shadow-lg ${
        highlighted
          ? "border-[var(--gold)] bg-[var(--dark)] text-[var(--surface)]"
          : "border-[var(--clay)] bg-[var(--surface)] text-[var(--text)]"
      }`}
      data-animate
    >
      <p className="promo-sticker absolute right-5 top-5 rounded-full bg-[var(--clay)] px-3 py-1.5 text-sm font-bold text-white shadow-md">
        {discount ? (
          <>
            <span className="sr-only">Zľava </span>
            {discount}
          </>
        ) : (
          "Akcia"
        )}
      </p>
      <h3 className="pr-24 font-serif text-2xl leading-tight">{title}</h3>
      <p className={`mt-1 text-sm ${highlighted ? "text-white/70" : "text-[var(--muted)]"}`}>{capacity}</p>
      <p className={`mt-5 text-base ${highlighted ? "text-white/75" : "text-[var(--muted)]"}`}>
        Bežne{" "}
        <s className={`decoration-2 ${highlighted ? "decoration-[#e07a5f]" : "decoration-[var(--clay)]"}`}>
          {regular}
        </s>
      </p>
      <p className={`font-serif text-4xl sm:text-5xl ${highlighted ? "text-[var(--gold)]" : "text-[var(--accent)]"}`}>
        <span className="sr-only">Akciová cena </span>
        {promo}
      </p>
      <p className={`mt-1 text-sm ${highlighted ? "text-white/76" : "text-[var(--muted)]"}`}>{note}</p>
      {saving ? (
        <p className="mt-4 rounded-md bg-[var(--gold)] px-4 py-2.5 text-sm font-semibold text-[var(--dark)]">
          Ušetríte {saving}
        </p>
      ) : null}
      {detail ? (
        <p className={`mt-4 border-t pt-4 text-sm ${highlighted ? "border-white/15 text-white/76" : "border-[var(--border)] text-[var(--muted)]"}`}>
          {detail}
        </p>
      ) : null}
    </article>
  );
}

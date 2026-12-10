import { CTAButton } from "./cta-button";
import { HolidayBackdrop, type HolidayVariant } from "./holiday-art";
import { subpageHeroAlign, subpageHeroHeight } from "./hero";

type HolidayHeroProps = {
  variant: HolidayVariant;
  eyebrow: string;
  title: string;
  subtitle: string;
  actions: { label: string; href: string }[];
};

// Photo-free hero for the holiday offer pages: night sky with a Christmas tree or New Year's fireworks.
export function HolidayHero({ variant, eyebrow, title, subtitle, actions }: HolidayHeroProps) {
  return (
    <section className={`relative isolate flex overflow-hidden bg-[var(--dark)] ${subpageHeroHeight}`}>
      <HolidayBackdrop variant={variant} />
      <div className={`relative z-10 mx-auto flex w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10 ${subpageHeroAlign}`}>
        <div className="hero-copy max-w-3xl text-white">
          <p className="mb-5 text-sm font-semibold uppercase text-[var(--gold)]">{eyebrow}</p>
          <h1 className="font-serif text-5xl leading-[1.02] text-balance sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/86 sm:text-xl sm:leading-9">{subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {actions.map((action, index) => (
              <CTAButton href={action.href} key={action.href} variant={index === 0 ? "light" : "ghost"}>
                {action.label}
              </CTAButton>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

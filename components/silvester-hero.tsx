import type { CSSProperties } from "react";
import { CTAButton } from "./cta-button";
import { Snowfall } from "./snowfall";

type Burst = { x: string; y: string; radius: number; color: string; delay: string; size: number };

const bursts: Burst[] = [
  { x: "78%", y: "26%", radius: 96, color: "#d6b25e", delay: "0s", size: 3.5 },
  { x: "90%", y: "58%", radius: 62, color: "#f3e3b5", delay: "1.6s", size: 3 },
  { x: "64%", y: "62%", radius: 54, color: "#e07a5f", delay: "3.1s", size: 3 },
];

// A ring of dots drawn with box-shadow; the CSS animation scales and fades it like a firework.
function burstStyle({ x, y, radius, color, delay, size }: Burst): CSSProperties {
  const points = Array.from({ length: 20 }, (_, index) => {
    const angle = (index / 20) * Math.PI * 2;
    const distance = index % 2 === 0 ? radius : radius * 0.72;
    return `${(Math.cos(angle) * distance).toFixed(1)}px ${(Math.sin(angle) * distance).toFixed(1)}px 0 0 ${color}`;
  });
  return {
    left: x,
    top: y,
    width: `${size}px`,
    height: `${size}px`,
    boxShadow: points.join(", "),
    animationDelay: delay,
  };
}

type SilvesterHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  year: string;
  actions: { label: string; href: string }[];
};

// Night-sky hero for the New Year's Eve page (no photo: we have no winter night shot of the cottage).
export function SilvesterHero({ eyebrow, title, subtitle, year, actions }: SilvesterHeroProps) {
  return (
    <section className="silvester-sky relative isolate flex min-h-[46svh] overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {bursts.map((burst) => (
          <span className="firework" key={`${burst.x}-${burst.y}`} style={burstStyle(burst)} />
        ))}
        <p className="silvester-year absolute -bottom-6 right-2 select-none font-serif leading-none sm:-bottom-10 sm:right-8">
          {year}
        </p>
      </div>
      <Snowfall count={40} seed={19} />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center px-5 py-16 sm:px-8 lg:px-10">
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

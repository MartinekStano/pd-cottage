import type { CSSProperties } from "react";
import { Snowfall } from "./snowfall";

export type HolidayVariant = "christmas" | "silvester";

type Burst = { x: string; y: string; radius: number; color: string; delay: string; size: number };

const bursts: Burst[] = [
  { x: "78%", y: "26%", radius: 96, color: "#d6b25e", delay: "0s", size: 3.5 },
  { x: "90%", y: "58%", radius: 62, color: "#f3e3b5", delay: "1.6s", size: 3 },
  { x: "64%", y: "62%", radius: 54, color: "#e07a5f", delay: "3.1s", size: 3 },
];

// A ring of dots drawn with box-shadow; the CSS animation scales and fades it like a firework.
function burstStyle({ x, y, radius, color, delay, size }: Burst, scale: number): CSSProperties {
  const points = Array.from({ length: 20 }, (_, index) => {
    const angle = (index / 20) * Math.PI * 2;
    const distance = (index % 2 === 0 ? radius : radius * 0.72) * scale;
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

// Tree lights: x, y in the SVG viewBox and the twinkle delay.
const lights: [number, number, string][] = [
  [82, 84, "0s"], [100, 89, "0.8s"], [118, 84, "1.6s"],
  [66, 140, "0.4s"], [86, 148, "1.2s"], [114, 148, "2s"], [134, 140, "0.6s"],
  [52, 200, "1.4s"], [76, 210, "0.2s"], [100, 213, "1s"], [124, 210, "1.8s"], [148, 200, "0.9s"],
];

// Gold line-art Christmas tree with twinkling lights.
export function ChristmasTree({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 200 260">
      <path
        className="text-[var(--gold)]"
        d="M100 8l4.7 9.6 10.6 1.5-7.7 7.4 1.8 10.5-9.4-5-9.4 5 1.8-10.5-7.7-7.4 10.6-1.5z"
        fill="currentColor"
      />
      <path
        d="M100 44 62 98h18l-36 56h24l-40 62h144l-40-62h24l-36-56h18z"
        stroke="rgba(214, 178, 94, 0.75)"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
      <path d="M92 216h16v28H92z" stroke="rgba(214, 178, 94, 0.6)" strokeWidth="1.6" />
      <path
        d="M74 80q26 16 52 0M58 136q42 20 84 0M44 196q56 26 112 0"
        stroke="rgba(214, 178, 94, 0.45)"
        strokeDasharray="2 5"
        strokeLinecap="round"
        strokeWidth="1.6"
      />
      {lights.map(([cx, cy, delay], index) => (
        <circle
          className="twinkle"
          cx={cx}
          cy={cy}
          fill={index % 3 === 0 ? "#e07a5f" : index % 3 === 1 ? "#f3e3b5" : "#d6b25e"}
          key={`${cx}-${cy}`}
          r="3.2"
          style={{ animationDelay: delay }}
        />
      ))}
    </svg>
  );
}

type HolidayBackdropProps = {
  variant: HolidayVariant;
  compact?: boolean;
};

// Decorative background layer (sky gradient, art, snowfall) for heroes and offer cards.
export function HolidayBackdrop({ variant, compact = false }: HolidayBackdropProps) {
  const scale = compact ? 0.5 : 1;

  return (
    <div aria-hidden="true" className={`${variant}-sky pointer-events-none absolute inset-0 overflow-hidden`}>
      {variant === "silvester" ? (
        <>
          {bursts.map((burst) => (
            <span className="firework" key={`${burst.x}-${burst.y}`} style={burstStyle(burst, scale)} />
          ))}
          <p
            className={`holiday-outline absolute select-none font-serif leading-none ${
              compact
                ? "-bottom-3 right-2 text-[5.5rem]"
                : "-bottom-6 right-2 text-[clamp(7rem,24vw,19rem)] sm:-bottom-10 sm:right-8"
            }`}
          >
            2027
          </p>
        </>
      ) : (
        <ChristmasTree
          className={
            compact
              ? "absolute bottom-2 left-1/2 h-[88%] -translate-x-1/2"
              : "absolute -bottom-2 right-[4%] h-[92%] opacity-40 sm:right-[8%] sm:opacity-70 lg:opacity-100"
          }
        />
      )}
      <Snowfall count={compact ? 18 : 40} seed={variant === "silvester" ? 19 : 23} />
    </div>
  );
}

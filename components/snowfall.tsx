import type { CSSProperties } from "react";

// Deterministic pseudo-random numbers, so server and client markup always match.
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

type SnowfallProps = {
  count?: number;
  seed?: number;
  className?: string;
};

// Decorative snowfall over a dark section; hidden for reduced motion (see .snowfall in globals.css).
export function Snowfall({ count = 36, seed = 7, className = "" }: SnowfallProps) {
  const random = seeded(seed);
  const flakes = Array.from({ length: count }, () => {
    const size = 2 + random() * 4;
    return {
      "--x": `${(random() * 100).toFixed(2)}%`,
      "--s": `${size.toFixed(1)}px`,
      "--o": (0.45 + random() * 0.5).toFixed(2),
      "--d": `${(9 + random() * 10).toFixed(1)}s`,
      "--delay": `${(-random() * 19).toFixed(1)}s`,
      "--drift": `${((random() - 0.5) * 60).toFixed(0)}px`,
    } as CSSProperties;
  });

  return (
    <div aria-hidden="true" className={`snowfall ${className}`}>
      {flakes.map((style, index) => (
        <span className="snowflake" key={index} style={style} />
      ))}
    </div>
  );
}

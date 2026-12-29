import { useMemo } from 'react';

interface Props {
  count?: number;
  className?: string;
}

/** Neige purement CSS : peu de nœuds, animée via transform → fluide sur téléphones modestes. */
export function Snowfall({ count = 22, className = '' }: Props) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = (n: number) => {
          const x = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453;
          return x - Math.floor(x);
        };
        const size = 3 + r(1) * 7;
        return {
          left: `${(r(2) * 100).toFixed(1)}%`,
          size,
          d: `${(11 + r(3) * 12).toFixed(1)}s`,
          delay: `${(-r(4) * 20).toFixed(1)}s`,
          dx: `${Math.round((r(5) - 0.5) * 90)}px`,
          o: (0.35 + r(6) * 0.55).toFixed(2),
        };
      }),
    [count],
  );
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{ left: f.left, width: f.size, height: f.size, ['--d' as string]: f.d, ['--delay' as string]: f.delay, ['--dx' as string]: f.dx, ['--o' as string]: f.o }}
        />
      ))}
    </div>
  );
}

export function Twinkles({ count = 14, className = '' }: Props) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = (n: number) => {
          const x = Math.sin((i + 3) * 39.3468 + n * 11.135) * 24634.6345;
          return x - Math.floor(x);
        };
        return { l: r(1) * 100, t: r(2) * 100, s: 6 + r(3) * 10, d: 2.5 + r(4) * 3, delay: -r(5) * 4 };
      }),
    [count],
  );
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {stars.map((s, i) => (
        <svg
          key={i}
          className="twinkle absolute text-or-300"
          style={{ left: `${s.l}%`, top: `${s.t}%`, width: s.s, height: s.s, ['--d' as string]: `${s.d}s`, ['--delay' as string]: `${s.delay}s` }}
          viewBox="0 0 24 24"
        >
          <path fill="currentColor" d="M12 0c.8 7 3 10 12 12-9 2-11.2 5-12 12-.8-7-3-10-12-12 9-2 11.2-5 12-12z" />
        </svg>
      ))}
    </div>
  );
}

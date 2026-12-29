import { useId } from 'react';

export function LogoMark({ size = 36 }: { size?: number }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7e6b8" />
          <stop offset="1" stopColor="#c9a45a" />
        </linearGradient>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#165239" />
          <stop offset="1" stopColor="#6e1630" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#b${id})`} />
      <rect x="15" y="12" width="34" height="42" rx="6" fill="none" stroke={`url(#g${id})`} strokeWidth="3" />
      <path d="M32 20c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z" fill={`url(#g${id})`} />
      <circle cx="44" cy="17" r="2.5" fill="#f7e6b8" />
    </svg>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="group flex items-center gap-2.5" aria-label="FestiCard — accueil">
      <LogoMark />
      <span className="font-display text-[22px] font-semibold leading-none tracking-tight">
        Festi<span className="gold-text italic">Card</span>
      </span>
    </button>
  );
}

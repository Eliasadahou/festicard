/** Illustrations vectorielles originales (aucune image externe). */

export function ChristmasIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 260" className={className} aria-hidden>
      <defs>
        <linearGradient id="xt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f8a5b" />
          <stop offset="1" stopColor="#0f4a31" />
        </linearGradient>
        <radialGradient id="xg" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f7e6b8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f7e6b8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="160" cy="40" r="46" fill="url(#xg)" />
      <path d="M160 10l5.6 14.4 15.4 1-11.8 9.9 3.8 15-13-8.4-13 8.4 3.8-15-11.8-9.9 15.4-1z" fill="#f7e6b8" />
      <path d="M160 52l56 62h-30l46 54h-34l44 50H78l44-50H88l46-54h-30z" fill="url(#xt)" />
      <path d="M118 118c24 10 62 10 84 0M104 170c34 14 78 14 112 0M92 218c42 16 94 16 136 0" fill="none" stroke="#f7e6b8" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 10" />
      <rect x="148" y="236" width="24" height="18" rx="3" fill="#5a3a22" />
      <circle cx="136" cy="150" r="7" fill="#c8283f" />
      <circle cx="188" cy="196" r="7" fill="#e3c27d" />
      <circle cx="152" cy="206" r="6" fill="#c8283f" />
      <circle cx="178" cy="132" r="6" fill="#e3c27d" />
      <circle cx="160" cy="92" r="5" fill="#c8283f" />
    </svg>
  );
}

export function FireworksIllustration({ className = '' }: { className?: string }) {
  const burst = (cx: number, cy: number, r: number, color: string, n = 14) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      const x1 = cx + Math.cos(a) * r * 0.35;
      const y1 = cy + Math.sin(a) * r * 0.35;
      const x2 = cx + Math.cos(a) * r;
      const y2 = cy + Math.sin(a) * r;
      return (
        <g key={`${cx}-${cy}-${i}`}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={x2} cy={y2} r="3.2" fill="#fff" />
        </g>
      );
    });
  return (
    <svg viewBox="0 0 320 260" className={className} aria-hidden>
      <defs>
        <radialGradient id="fg1" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#e3c27d" stopOpacity="0.5" />
          <stop offset="1" stopColor="#e3c27d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="90" r="80" fill="url(#fg1)" />
      {burst(110, 90, 62, '#e3c27d')}
      {burst(232, 62, 40, '#ff7aa8', 12)}
      {burst(246, 146, 30, '#8fd3ff', 10)}
      <path d="M0 260v-52h22v-30h28v22h18v-46h30v60h20v-24h26v70zM170 260v-40h26v-26h22v18h20v-38h28v46h26v40z" fill="#050816" />
      {[34, 60, 96, 120, 190, 216, 250, 280].map((x, i) => (
        <rect key={x} x={x} y={i % 2 ? 214 : 200 + (i % 3) * 6} width="4" height="5" fill="#f7e6b8" opacity="0.85" />
      ))}
    </svg>
  );
}

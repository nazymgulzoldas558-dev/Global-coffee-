export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="32" cy="32" r="29" stroke="#DFB471" strokeWidth="2" />
      <circle cx="32" cy="32" r="24" stroke="#DFB471" strokeWidth="1" strokeOpacity="0.45" />
      <circle cx="32" cy="32" r="14" stroke="#F7EFE4" strokeWidth="1.8" />
      <ellipse cx="32" cy="32" rx="7" ry="14" stroke="#DFB471" strokeWidth="1.5" />
      <line x1="18" y1="32" x2="46" y2="32" stroke="#DFB471" strokeWidth="1.5" />
    </svg>
  );
}

export function CoffeeCupIllustration() {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className="w-40 h-40 md:w-48 md:h-48"
    >
      <circle
        cx="110"
        cy="110"
        r="96"
        stroke="#DFB471"
        strokeOpacity="0.22"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
      <circle cx="110" cy="110" r="76" stroke="#DFB471" strokeOpacity="0.5" strokeWidth="1.8" />
      <ellipse cx="110" cy="168" rx="58" ry="12" fill="#000000" fillOpacity="0.45" />
      <path
        d="M62 76h96l-10 78c-2 10-12 16-38 16s-36-6-38-16L62 76Z"
        fill="#19120D"
        stroke="#DFB471"
        strokeWidth="2.6"
      />
      <path
        d="M156 92h14c10 0 18 8 18 18s-8 18-18 18h-19"
        stroke="#DFB471"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <ellipse cx="110" cy="76" rx="48" ry="14" fill="#8B5E3C" stroke="#DFB471" strokeWidth="2.4" />
      <path
        d="M84 76c6-6 20-7 26 0 7 7 21 6 26 0"
        stroke="#F7EFE4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M95 44c0-10 8-14 8-22M115 48c0-10 8-14 8-22"
        stroke="#DFB471"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
    </svg>
  );
}

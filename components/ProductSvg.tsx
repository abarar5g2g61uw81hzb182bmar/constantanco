/** Deterministic unique SVG art from product name — every product looks different */

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const PALETTES = [
  ["#5b8fd4", "#2a4f7a", "#e8f0fa"],
  ["#6b9ac4", "#1e3a5f", "#dfe6f0"],
  ["#7ba3c9", "#3d6a9e", "#f0f4f9"],
  ["#8bb0d0", "#254a72", "#e6eef6"],
  ["#4a7ab0", "#16355c", "#edf2f8"],
  ["#6a9bc4", "#2c5282", "#e4ecf5"],
  ["#5c8ab8", "#1a4068", "#f2f6fb"],
  ["#739fc9", "#335f8f", "#e9f0f7"],
];

type Props = {
  name: string;
  className?: string;
};

export default function ProductSvg({ name, className }: Props) {
  const h = hash(name);
  const palette = PALETTES[h % PALETTES.length];
  const [a, b, bg] = palette;
  const variant = h % 12;
  const rot = (h % 24) - 12;
  const seed2 = (h >>> 8) % 7;
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] ?? "")
    .join("")
    .toUpperCase();

  const shapes = (() => {
    switch (variant) {
      case 0: // die-cut sticker
        return (
          <>
            <rect
              x="28"
              y="22"
              width="64"
              height="76"
              rx="14"
              fill={a}
              transform={`rotate(${rot} 60 60)`}
            />
            <rect
              x="36"
              y="32"
              width="48"
              height="56"
              rx="10"
              fill={bg}
              opacity="0.9"
            />
            <circle cx="60" cy="52" r="10" fill={b} />
          </>
        );
      case 1: // barcode
        return (
          <>
            <rect x="22" y="30" width="76" height="60" rx="8" fill={bg} />
            {Array.from({ length: 14 }).map((_, i) => (
              <rect
                key={i}
                x={28 + i * 5}
                y="38"
                width={2 + ((h >> i) & 1)}
                height="36"
                fill={b}
                opacity={0.85}
              />
            ))}
          </>
        );
      case 2: // QR-ish
        return (
          <>
            <rect x="26" y="26" width="68" height="68" rx="10" fill={bg} />
            {Array.from({ length: 36 }).map((_, i) => {
              const x = 32 + (i % 6) * 10;
              const y = 32 + Math.floor(i / 6) * 10;
              const on = ((h >> (i % 16)) ^ i) & 1;
              return on ? (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width="7"
                  height="7"
                  rx="1.5"
                  fill={b}
                />
              ) : null;
            })}
          </>
        );
      case 3: // circle label
        return (
          <>
            <circle cx="60" cy="60" r="38" fill={a} />
            <circle cx="60" cy="60" r="28" fill={bg} />
            <circle cx="60" cy="60" r="14" fill={b} opacity="0.85" />
          </>
        );
      case 4: // business card
        return (
          <>
            <rect
              x="18"
              y="38"
              width="84"
              height="48"
              rx="8"
              fill={a}
              transform={`rotate(${rot * 0.3} 60 60)`}
            />
            <rect x="26" y="46" width="40" height="6" rx="2" fill={bg} />
            <rect x="26" y="56" width="28" height="4" rx="1.5" fill={bg} opacity="0.7" />
            <circle cx="86" cy="58" r="8" fill={bg} opacity="0.9" />
          </>
        );
      case 5: // envelope / invite
        return (
          <>
            <rect x="22" y="32" width="76" height="56" rx="6" fill={a} />
            <path d="M22 36 L60 62 L98 36" fill="none" stroke={bg} strokeWidth="3" />
            <rect x="36" y="58" width="48" height="18" rx="3" fill={bg} opacity="0.85" />
          </>
        );
      case 6: // box / packaging
        return (
          <>
            <path
              d="M30 48 L60 32 L90 48 L90 78 L60 94 L30 78 Z"
              fill={a}
            />
            <path d="M60 32 L60 94" stroke={b} strokeWidth="2" opacity="0.5" />
            <path d="M30 48 L90 48" stroke={bg} strokeWidth="2" opacity="0.7" />
          </>
        );
      case 7: // notebook
        return (
          <>
            <rect x="32" y="22" width="56" height="76" rx="6" fill={a} />
            <rect x="28" y="22" width="8" height="76" rx="2" fill={b} />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x="46"
                y={36 + i * 12}
                width="32"
                height="3"
                rx="1"
                fill={bg}
                opacity="0.8"
              />
            ))}
          </>
        );
      case 8: // tag
        return (
          <>
            <path
              d="M28 42 L72 22 L98 48 L78 88 L34 68 Z"
              fill={a}
              transform={`rotate(${rot * 0.4} 60 60)`}
            />
            <circle cx="42" cy="48" r="6" fill={bg} />
          </>
        );
      case 9: // flyer stack
        return (
          <>
            <rect
              x="30"
              y="28"
              width="52"
              height="68"
              rx="4"
              fill={b}
              opacity="0.5"
              transform="rotate(-6 56 62)"
            />
            <rect
              x="34"
              y="26"
              width="52"
              height="68"
              rx="4"
              fill={a}
              transform="rotate(4 60 60)"
            />
            <rect x="42" y="40" width="28" height="4" rx="1" fill={bg} />
            <rect x="42" y="50" width="22" height="3" rx="1" fill={bg} opacity="0.7" />
          </>
        );
      case 10: // star / seal
        return (
          <>
            <polygon
              points="60,18 68,48 98,48 74,66 82,96 60,78 38,96 46,66 22,48 52,48"
              fill={a}
            />
            <circle cx="60" cy="58" r="12" fill={bg} />
          </>
        );
      default: // layered rings
        return (
          <>
            <circle cx="60" cy="60" r="36" fill={a} opacity="0.35" />
            <circle cx="60" cy="60" r="26" fill={a} opacity="0.55" />
            <circle cx="60" cy="60" r="16" fill={b} />
            <rect
              x="48"
              y="54"
              width="24"
              height="12"
              rx="3"
              fill={bg}
              transform={`rotate(${seed2 * 8} 60 60)`}
            />
          </>
        );
    }
  })();

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={name}
    >
      <defs>
        <linearGradient id={`g-${h}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={bg} />
          <stop offset="100%" stopColor="#d5dee9" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="18" fill={`url(#g-${h})`} />
      {shapes}
      <text
        x="60"
        y="108"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill={b}
        opacity="0.55"
        fontFamily="system-ui, sans-serif"
      >
        {initials}
      </text>
    </svg>
  );
}

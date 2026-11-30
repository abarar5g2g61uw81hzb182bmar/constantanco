/** Simple product-type SVG icons */

export function IconProductLabel({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect x="8" y="6" width="32" height="36" rx="4" fill="#3b6ba5" opacity="0.9" />
      <rect x="12" y="12" width="16" height="3" rx="1.5" fill="white" opacity="0.85" />
      <rect x="12" y="18" width="24" height="2" rx="1" fill="white" opacity="0.45" />
      <rect x="12" y="23" width="20" height="2" rx="1" fill="white" opacity="0.35" />
      <rect x="12" y="28" width="14" height="2" rx="1" fill="white" opacity="0.25" />
      <circle cx="34" cy="36" r="3" fill="#C8A27A" />
    </svg>
  );
}

export function IconDieCut({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path
        d="M24 6 L38 14 L38 34 L24 42 L10 34 L10 14 Z"
        fill="#5b8fd4"
        opacity="0.95"
      />
      <path
        d="M24 14 L32 19 L32 29 L24 34 L16 29 L16 19 Z"
        fill="white"
        opacity="0.25"
      />
      <circle cx="24" cy="24" r="3" fill="white" opacity="0.7" />
    </svg>
  );
}

export function IconVinyl({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect x="6" y="14" width="36" height="22" rx="3" fill="#2d5a8a" />
      <rect x="10" y="18" width="28" height="14" rx="2" fill="#5b8fd4" opacity="0.6" />
      <path d="M14 25 H34" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M14 29 H28" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

export function IconBarcode({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect x="6" y="12" width="36" height="24" rx="3" fill="#1e3a5f" />
      {[10, 13, 15, 18, 20, 23, 26, 28, 31, 34, 37].map((x, i) => (
        <rect
          key={x}
          x={x}
          y="16"
          width={i % 3 === 0 ? 2.5 : 1.5}
          height="16"
          rx="0.5"
          fill="white"
          opacity={0.75}
        />
      ))}
    </svg>
  );
}

export function IconQR({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect x="8" y="8" width="32" height="32" rx="3" fill="#2d4a7a" />
      <rect x="12" y="12" width="10" height="10" rx="1.5" fill="white" opacity="0.9" />
      <rect x="26" y="12" width="10" height="10" rx="1.5" fill="white" opacity="0.9" />
      <rect x="12" y="26" width="10" height="10" rx="1.5" fill="white" opacity="0.9" />
      <rect x="15" y="15" width="4" height="4" rx="0.5" fill="#2d4a7a" />
      <rect x="29" y="15" width="4" height="4" rx="0.5" fill="#2d4a7a" />
      <rect x="15" y="29" width="4" height="4" rx="0.5" fill="#2d4a7a" />
      <rect x="26" y="26" width="4" height="4" rx="0.5" fill="white" opacity="0.85" />
      <rect x="32" y="26" width="4" height="4" rx="0.5" fill="white" opacity="0.7" />
      <rect x="26" y="32" width="4" height="4" rx="0.5" fill="white" opacity="0.7" />
      <rect x="32" y="32" width="4" height="4" rx="0.5" fill="white" opacity="0.9" />
    </svg>
  );
}

export function IconBottle({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path
        d="M20 6 H28 V12 C28 12 34 14 34 20 V40 C34 42 32 44 30 44 H18 C16 44 14 42 14 40 V20 C14 14 20 12 20 12 V6 Z"
        fill="#3b6ba5"
      />
      <rect x="18" y="22" width="12" height="14" rx="1.5" fill="white" opacity="0.25" />
      <rect x="20" y="26" width="8" height="2" rx="1" fill="white" opacity="0.6" />
      <rect x="20" y="30" width="6" height="1.5" rx="0.75" fill="white" opacity="0.4" />
    </svg>
  );
}

const map: Record<string, React.FC<{ className?: string }>> = {
  "Product Labels": IconProductLabel,
  "Die-Cut Stickers": IconDieCut,
  "Vinyl Stickers": IconVinyl,
  "Barcode Labels": IconBarcode,
  "QR Code Labels": IconQR,
  "Bottle & Jar Labels": IconBottle,
};

export function ProductIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = map[name] || IconProductLabel;
  return <Icon className={className} />;
}

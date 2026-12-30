import Link from "next/link";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sp-mark-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd83d" />
          <stop offset="1" stopColor="#e0a400" />
        </linearGradient>
      </defs>
      <path
        d="M120 28 L190 54 V110 C190 154 161 183 120 204 C79 183 50 154 50 110 V54 Z"
        fill="url(#sp-mark-gold)"
        stroke="#04101f"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M120 52 L166 69 V110 C166 140 147 161 120 175 C93 161 74 140 74 110 V69 Z"
        fill="#0a1f3d"
      />
      <text
        x="120"
        y="136"
        textAnchor="middle"
        fontSize="58"
        fontWeight="700"
        fill="#f5c518"
        fontFamily="var(--font-display)"
      >
        SP
      </text>
      <rect x="100" y="148" width="40" height="5" rx="2.5" fill="#2fcfcb" />
    </svg>
  );
}

export default function BrandLogo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-3 ${className ?? ""}`}>
      <BrandMark className="h-11 w-11 shrink-0 transition-transform duration-200 group-hover:scale-105" />
      <span className="flex flex-col leading-tight">
        <span className="text-[11px] font-medium tracking-[0.08em] text-white/65">
          บริษัท รักษาความปลอดภัย
        </span>
        <span className="font-display text-lg font-semibold tracking-wide text-white">
          เอสพี 2569 จำกัด
        </span>
      </span>
    </Link>
  );
}

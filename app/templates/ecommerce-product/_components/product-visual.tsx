import type { ReactNode } from "react";
import { Star } from "lucide-react";

import { SAFFRON, SHADOW, type ProductKind } from "../_data";

export function ProductArt({ kind, color, className = "" }: { kind: ProductKind; color: string; className?: string }) {
  const svg = (children: ReactNode) => (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {children}
    </svg>
  );

  switch (kind) {
    case "arcLamp":
      return svg(
        <>
          <ellipse cx="66" cy="182" rx="30" ry="6" fill={SHADOW} opacity="0.06" />
          <ellipse cx="66" cy="183" rx="20" ry="4" fill={SHADOW} opacity="0.10" />
          <rect x="44" y="166" width="44" height="14" rx="6" fill={color} />
          <rect x="44" y="166" width="44" height="5" rx="4" fill="#ffffff" opacity="0.16" />
          <rect x="60" y="150" width="9" height="18" rx="3" fill={color} />
          <path d="M64 154 C 62 70, 104 40, 152 50" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" />
          <rect x="147" y="43" width="10" height="9" rx="2" fill={color} />
          <path d="M133 50 a19 15 0 0 0 38 0 z" fill={color} />
          <path d="M133 50 a19 15 0 0 0 38 0" fill="none" stroke="#000000" strokeWidth="1.5" opacity="0.12" />
          <path d="M139 52 a13 11 0 0 0 12 8" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.22" />
        </>,
      );
    case "tableLamp":
      return svg(
        <>
          <ellipse cx="100" cy="182" rx="30" ry="6" fill={SHADOW} opacity="0.06" />
          <ellipse cx="100" cy="183" rx="20" ry="4" fill={SHADOW} opacity="0.10" />
          <ellipse cx="100" cy="176" rx="24" ry="6" fill={color} />
          <ellipse cx="100" cy="174" rx="24" ry="6" fill="#ffffff" opacity="0.12" />
          <rect x="96" y="110" width="8" height="66" rx="3" fill={color} />
          <rect x="100" y="110" width="4" height="66" fill="#000000" opacity="0.12" />
          <path d="M72 110 L128 110 L118 66 Q100 60 82 66 Z" fill={color} />
          <path d="M72 110 L128 110 L124 103 L76 103 Z" fill="#000000" opacity="0.14" />
          <path d="M84 106 L90 70" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.16" />
          <circle cx="100" cy="60" r="4" fill={color} />
        </>,
      );
    case "loungeChair":
      return svg(
        <>
          <ellipse cx="102" cy="182" rx="54" ry="8" fill={SHADOW} opacity="0.07" />
          <ellipse cx="102" cy="183" rx="40" ry="5" fill={SHADOW} opacity="0.10" />
          <line x1="74" y1="128" x2="62" y2="176" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <line x1="132" y1="128" x2="144" y2="176" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <line x1="96" y1="126" x2="88" y2="174" stroke={color} strokeWidth="5" strokeLinecap="round" opacity="0.8" />
          <line x1="126" y1="124" x2="132" y2="172" stroke={color} strokeWidth="5" strokeLinecap="round" opacity="0.8" />
          <rect x="60" y="110" width="84" height="22" rx="10" fill={color} />
          <rect x="60" y="110" width="84" height="9" rx="9" fill="#ffffff" opacity="0.16" />
          <rect x="60" y="126" width="84" height="6" rx="3" fill="#000000" opacity="0.12" />
          <rect x="120" y="54" width="22" height="68" rx="10" fill={color} transform="rotate(13 131 90)" />
          <rect x="120" y="54" width="9" height="68" rx="9" fill="#ffffff" opacity="0.14" transform="rotate(13 131 90)" />
        </>,
      );
    case "barStool":
      return svg(
        <>
          <ellipse cx="100" cy="182" rx="44" ry="7" fill={SHADOW} opacity="0.07" />
          <ellipse cx="100" cy="183" rx="30" ry="4" fill={SHADOW} opacity="0.10" />
          <line x1="86" y1="98" x2="70" y2="176" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <line x1="114" y1="98" x2="130" y2="176" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <line x1="94" y1="96" x2="88" y2="172" stroke={color} strokeWidth="5" strokeLinecap="round" opacity="0.78" />
          <line x1="108" y1="96" x2="116" y2="172" stroke={color} strokeWidth="5" strokeLinecap="round" opacity="0.78" />
          <ellipse cx="100" cy="140" rx="30" ry="7" fill="none" stroke={color} strokeWidth="4" opacity="0.85" />
          <ellipse cx="100" cy="99" rx="34" ry="10" fill="#000000" opacity="0.14" />
          <ellipse cx="100" cy="92" rx="34" ry="10" fill={color} />
          <ellipse cx="100" cy="90" rx="34" ry="9" fill="#ffffff" opacity="0.14" />
        </>,
      );
    case "speaker":
      return svg(
        <>
          <ellipse cx="100" cy="182" rx="42" ry="7" fill={SHADOW} opacity="0.07" />
          <ellipse cx="100" cy="183" rx="30" ry="4" fill={SHADOW} opacity="0.10" />
          <rect x="64" y="40" width="72" height="140" rx="8" fill={color} />
          <rect x="64" y="40" width="16" height="140" rx="8" fill="#ffffff" opacity="0.06" />
          <rect x="120" y="40" width="16" height="140" rx="8" fill="#000000" opacity="0.10" />
          <circle cx="100" cy="70" r="10" fill="#000000" opacity="0.18" />
          <circle cx="100" cy="70" r="6" fill={color} />
          <circle cx="100" cy="68" r="6" fill="#ffffff" opacity="0.12" />
          <circle cx="100" cy="132" r="26" fill="#000000" opacity="0.16" />
          <circle cx="100" cy="132" r="20" fill={color} />
          <circle cx="100" cy="132" r="20" fill="#000000" opacity="0.12" />
          <circle cx="100" cy="130" r="6" fill="#000000" opacity="0.28" />
        </>,
      );
    case "turntable":
      return svg(
        <>
          <ellipse cx="100" cy="176" rx="58" ry="8" fill={SHADOW} opacity="0.07" />
          <ellipse cx="100" cy="177" rx="44" ry="5" fill={SHADOW} opacity="0.10" />
          <rect x="42" y="120" width="116" height="40" rx="8" fill={color} />
          <rect x="42" y="120" width="116" height="10" rx="8" fill="#ffffff" opacity="0.10" />
          <rect x="42" y="150" width="116" height="10" rx="8" fill="#000000" opacity="0.12" />
          <rect x="52" y="160" width="12" height="6" rx="2" fill="#000000" opacity="0.30" />
          <rect x="136" y="160" width="12" height="6" rx="2" fill="#000000" opacity="0.30" />
          <ellipse cx="88" cy="118" rx="40" ry="13" fill="#000000" opacity="0.18" />
          <ellipse cx="88" cy="114" rx="40" ry="13" fill={color} />
          <ellipse cx="88" cy="114" rx="40" ry="13" fill="#000000" opacity="0.16" />
          <ellipse cx="88" cy="114" rx="26" ry="8" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.14" />
          <ellipse cx="88" cy="114" rx="9" ry="3" fill={SAFFRON} />
          <circle cx="140" cy="112" r="5" fill="#000000" opacity="0.32" />
          <line x1="140" y1="112" x2="104" y2="112" stroke="#000000" strokeWidth="3" strokeLinecap="round" opacity="0.42" />
          <rect x="99" y="109" width="8" height="7" rx="2" fill="#000000" opacity="0.45" transform="rotate(20 103 113)" />
        </>,
      );
    case "watch":
      return svg(
        <>
          <ellipse cx="100" cy="180" rx="30" ry="6" fill={SHADOW} opacity="0.07" />
          <path d="M86 66 L114 66 L110 26 Q100 22 90 26 Z" fill={color} />
          <path d="M86 134 L114 134 L110 176 Q100 180 90 176 Z" fill={color} />
          <line x1="92" y1="34" x2="92" y2="60" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.28" />
          <line x1="108" y1="34" x2="108" y2="60" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.28" />
          <line x1="92" y1="142" x2="92" y2="168" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.28" />
          <line x1="108" y1="142" x2="108" y2="168" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.28" />
          <circle cx="100" cy="100" r="36" fill="#000000" opacity="0.14" />
          <rect x="133" y="94" width="9" height="12" rx="2" fill={color} />
          <circle cx="100" cy="100" r="34" fill={color} />
          <circle cx="100" cy="100" r="27" fill="#F4EFE3" />
          <circle cx="100" cy="100" r="27" fill="none" stroke="#000000" strokeWidth="1" opacity="0.12" />
          <rect x="99" y="76" width="2" height="6" rx="1" fill="#2A261E" opacity="0.55" />
          <rect x="99" y="118" width="2" height="6" rx="1" fill="#2A261E" opacity="0.55" />
          <rect x="76" y="99" width="6" height="2" rx="1" fill="#2A261E" opacity="0.55" />
          <rect x="118" y="99" width="6" height="2" rx="1" fill="#2A261E" opacity="0.55" />
          <line x1="100" y1="100" x2="100" y2="84" stroke="#2A261E" strokeWidth="3" strokeLinecap="round" />
          <line x1="100" y1="100" x2="115" y2="106" stroke="#2A261E" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="100" y1="100" x2="89" y2="111" stroke={SAFFRON} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="100" cy="100" r="3" fill="#2A261E" />
        </>,
      );
    case "carafe":
      return svg(
        <>
          <ellipse cx="100" cy="180" rx="30" ry="6" fill={SHADOW} opacity="0.07" />
          <path
            d="M78 92 C 74 108, 68 120, 68 140 C 68 164, 82 176, 100 176 C 118 176, 132 164, 132 140 C 132 120, 126 108, 122 92 Z"
            fill={color}
            fillOpacity="0.34"
            stroke={color}
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          <path
            d="M70 140 C 70 164, 83 174, 100 174 C 117 174, 130 164, 130 140 C 130 148, 118 152, 100 152 C 82 152, 70 148, 70 140 Z"
            fill={color}
            fillOpacity="0.58"
          />
          <rect x="90" y="60" width="20" height="34" fill={color} fillOpacity="0.30" stroke={color} strokeOpacity="0.55" strokeWidth="2" />
          <ellipse cx="100" cy="58" rx="15" ry="4" fill={color} fillOpacity="0.30" stroke={color} strokeOpacity="0.55" strokeWidth="1.5" />
          <path d="M84 104 C 80 120, 78 140, 84 158" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />
          <path d="M93 100 C 91 118, 91 140, 94 156" fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
        </>,
      );
    default:
      return null;
  }
}

export function ProductStage({
  kind,
  color,
  className = "",
  artClassName = "w-[74%] max-w-[260px]",
}: {
  kind: ProductKind;
  color: string;
  className?: string;
  artClassName?: string;
}) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(58% 48% at 50% 46%, rgba(232,163,23,0.20), rgba(232,163,23,0) 66%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[8%] left-1/2 h-px w-3/5 -translate-x-1/2"
        style={{ background: "linear-gradient(90deg, transparent, rgba(27,23,18,0.18), transparent)" }}
      />
      <ProductArt kind={kind} color={color} className={`relative z-10 ${artClassName}`} />
    </div>
  );
}

export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`Rated ${rating} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const active = i < Math.round(rating);
        return (
          <Star
            key={i}
            className="h-3.5 w-3.5"
            strokeWidth={1.5}
            style={{ fill: active ? SAFFRON : "transparent", color: active ? SAFFRON : "#C9C0AC" }}
          />
        );
      })}
    </span>
  );
}

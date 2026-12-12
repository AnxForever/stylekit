import { HERO, type FacadeVariant, type Palette } from "../_data";

/* ------------------------------------------------------------------ */
/* Architectural elevations - pure inline SVG                          */
/* ------------------------------------------------------------------ */

function WindowGrid({
  x,
  y,
  w,
  h,
  cols,
  rows,
  palette,
  lit,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  cols: number;
  rows: number;
  palette: Palette;
  lit?: string[];
}) {
  const gap = Math.min(6, w / (cols * 3));
  const cw = (w - gap * (cols - 1)) / cols;
  const ch = (h - gap * (rows - 1)) / rows;
  return (
    <g>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => {
          const isLit = lit?.includes(`${r}-${c}`) ?? false;
          return (
            <rect
              key={`${r}-${c}`}
              x={x + c * (cw + gap)}
              y={y + r * (ch + gap)}
              width={cw}
              height={ch}
              fill={isLit ? palette.glow : palette.window}
              className={isLit ? "haus-lit" : undefined}
              stroke={palette.ink}
              strokeOpacity={0.22}
              strokeWidth={1}
            />
          );
        }),
      )}
    </g>
  );
}

function Ground({ palette: p }: { palette: Palette }) {
  return (
    <g>
      <rect x="0" y="258" width="400" height="42" fill={p.ground} />
      <line x1="0" y1="258" x2="400" y2="258" stroke={p.ink} strokeOpacity={0.2} strokeWidth={1} />
    </g>
  );
}

function VillaFacade({ palette: p }: { palette: Palette }) {
  return (
    <g>
      <Ground palette={p} />
      <rect x="40" y="150" width="322" height="108" fill={p.wall} />
      <rect x="356" y="154" width="5" height="104" fill={p.wallShade} />
      <rect x="372" y="154" width="5" height="104" fill={p.wallShade} />
      <rect x="150" y="98" width="235" height="56" fill={p.wallShade} />
      <rect x="144" y="92" width="247" height="7" fill={p.ink} opacity={0.85} />
      <WindowGrid x={60} y={172} w={188} h={34} cols={6} rows={1} palette={p} lit={["0-1", "0-2"]} />
      <rect x="286" y="196" width="34" height="62" fill={p.ink} opacity={0.8} />
      <line x1="313" y1="220" x2="313" y2="238" stroke={p.wall} strokeWidth={1.5} />
      <WindowGrid x={168} y={110} w={200} h={32} cols={6} rows={1} palette={p} lit={["0-3", "0-4"]} />
      <line x1="40" y1="150" x2="362" y2="150" stroke={p.ink} strokeOpacity={0.18} strokeWidth={1} />
    </g>
  );
}

function GableFacade({ palette: p }: { palette: Palette }) {
  return (
    <g>
      <Ground palette={p} />
      <rect x="112" y="150" width="176" height="108" fill={p.wall} />
      <polygon points="200,72 100,152 300,152" fill={p.wallShade} />
      <polygon points="200,72 100,152 300,152" fill="none" stroke={p.ink} strokeOpacity={0.28} strokeWidth={1.5} />
      <polygon points="200,72 200,152 300,152" fill={p.ink} opacity={0.06} />
      <rect x="246" y="86" width="16" height="42" fill={p.wallShade} />
      <rect x="243" y="82" width="22" height="6" fill={p.ink} opacity={0.7} />
      <circle cx="200" cy="118" r="11" fill={p.window} stroke={p.ink} strokeOpacity={0.3} strokeWidth={1} />
      <line x1="200" y1="107" x2="200" y2="129" stroke={p.ink} strokeOpacity={0.25} strokeWidth={1} />
      <line x1="189" y1="118" x2="211" y2="118" stroke={p.ink} strokeOpacity={0.25} strokeWidth={1} />
      <WindowGrid x={132} y={166} w={136} h={30} cols={2} rows={1} palette={p} lit={["0-1"]} />
      <WindowGrid x={132} y={206} w={46} h={46} cols={1} rows={1} palette={p} />
      <WindowGrid x={222} y={206} w={46} h={46} cols={1} rows={1} palette={p} lit={["0-0"]} />
      <rect x="186" y="210" width="28" height="48" fill={p.ink} opacity={0.82} />
      <line x1="208" y1="230" x2="208" y2="240" stroke={p.wall} strokeWidth={1.5} />
    </g>
  );
}

function WarehouseFacade({ palette: p }: { palette: Palette }) {
  return (
    <g>
      <Ground palette={p} />
      <rect x="48" y="108" width="304" height="150" fill={p.wall} />
      <rect x="42" y="102" width="316" height="8" fill={p.wallShade} />
      <line x1="48" y1="150" x2="352" y2="150" stroke={p.ink} strokeOpacity={0.14} strokeWidth={1} />
      <WindowGrid x={66} y={122} w={80} h={92} cols={3} rows={5} palette={p} lit={["1-1", "3-2"]} />
      <WindowGrid x={160} y={122} w={80} h={92} cols={3} rows={5} palette={p} lit={["0-0", "2-1"]} />
      <WindowGrid x={254} y={122} w={80} h={92} cols={3} rows={5} palette={p} lit={["4-2"]} />
      <rect x="150" y="214" width="100" height="44" fill={p.wallShade} />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1={162 + i * 13} y1="216" x2={162 + i * 13} y2="256" stroke={p.ink} strokeOpacity={0.18} strokeWidth={1} />
      ))}
      <rect x="150" y="214" width="100" height="44" fill="none" stroke={p.ink} strokeOpacity={0.3} strokeWidth={1.5} />
    </g>
  );
}

function CourtyardFacade({ palette: p }: { palette: Palette }) {
  return (
    <g>
      <Ground palette={p} />
      <rect x="40" y="146" width="128" height="112" fill={p.wall} />
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={i} x1="40" y1={156 + i * 9} x2="168" y2={156 + i * 9} stroke={p.ink} strokeOpacity={0.08} strokeWidth={1} />
      ))}
      <rect x="36" y="140" width="136" height="7" fill={p.wallShade} />
      <rect x="250" y="120" width="120" height="138" fill={p.wallShade} />
      <rect x="246" y="114" width="128" height="7" fill={p.ink} opacity={0.8} />
      <rect x="168" y="196" width="82" height="62" fill={p.wall} />
      <rect x="196" y="212" width="26" height="46" fill={p.ink} opacity={0.8} />
      <line x1="150" y1="196" x2="150" y2="150" stroke={p.ink} strokeOpacity={0.4} strokeWidth={2} />
      <circle cx="150" cy="142" r="15" fill={p.wallShade} opacity={0.7} />
      <WindowGrid x={58} y={162} w={92} h={30} cols={3} rows={1} palette={p} lit={["0-1"]} />
      <WindowGrid x={58} y={206} w={40} h={44} cols={1} rows={1} palette={p} />
      <WindowGrid x={268} y={138} w={84} h={96} cols={2} rows={3} palette={p} lit={["0-1", "2-0"]} />
    </g>
  );
}

function ShedFacade({ palette: p }: { palette: Palette }) {
  return (
    <g>
      <Ground palette={p} />
      <polygon points="70,258 70,150 330,104 330,258" fill={p.wall} />
      <polygon points="66,150 334,104 338,113 70,159" fill={p.ink} opacity={0.82} />
      <WindowGrid x={90} y={168} w={150} h={72} cols={3} rows={2} palette={p} lit={["1-0", "0-2"]} />
      <WindowGrid x={274} y={130} w={44} h={104} cols={1} rows={4} palette={p} lit={["1-0"]} />
      <line x1="256" y1="120" x2="256" y2="258" stroke={p.ink} strokeOpacity={0.15} strokeWidth={1} />
      <rect x="240" y="212" width="16" height="46" fill={p.ink} opacity={0.7} />
    </g>
  );
}

function ColonnadeFacade({ palette: p }: { palette: Palette }) {
  const columns = [78, 128, 178, 228, 278];
  return (
    <g>
      <Ground palette={p} />
      <rect x="70" y="150" width="260" height="100" fill={p.window} opacity={0.55} />
      <rect x="70" y="140" width="260" height="10" fill={p.wallShade} />
      <rect x="184" y="196" width="32" height="54" fill={p.ink} opacity={0.8} />
      {columns.map((cx) => (
        <g key={cx}>
          <rect x={cx} y="150" width="14" height="100" fill={p.wall} />
          <rect x={cx - 2} y="148" width="18" height="5" fill={p.wallShade} />
          <rect x={cx - 2} y="250" width="18" height="5" fill={p.wallShade} />
          <line x1={cx + 7} y1="153" x2={cx + 7} y2="248" stroke={p.ink} strokeOpacity={0.12} strokeWidth={1} />
        </g>
      ))}
      <rect x="58" y="132" width="284" height="12" fill={p.wallShade} />
      <line x1="58" y1="132" x2="342" y2="132" stroke={p.ink} strokeOpacity={0.25} strokeWidth={1} />
      <polygon points="52,132 200,90 348,132" fill={p.wall} />
      <polygon points="52,132 200,90 348,132" fill="none" stroke={p.ink} strokeOpacity={0.25} strokeWidth={1.5} />
      <rect x="66" y="250" width="268" height="5" fill={p.wallShade} />
      <rect x="74" y="255" width="252" height="5" fill={p.ink} opacity={0.12} />
    </g>
  );
}

export function Facade({ variant, palette }: { variant: FacadeVariant; palette: Palette }) {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Architectural elevation drawing"
    >
      <rect x="0" y="0" width="400" height="300" fill={palette.sky} />
      {variant === "villa" && <VillaFacade palette={palette} />}
      {variant === "gable" && <GableFacade palette={palette} />}
      {variant === "warehouse" && <WarehouseFacade palette={palette} />}
      {variant === "courtyard" && <CourtyardFacade palette={palette} />}
      {variant === "shed" && <ShedFacade palette={palette} />}
      {variant === "colonnade" && <ColonnadeFacade palette={palette} />}
    </svg>
  );
}

export function HeroIllustration() {
  const p = HERO;
  return (
    <svg
      viewBox="0 0 600 470"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="A modernist house at dusk, drawn as an architectural elevation"
    >
      <defs>
        <linearGradient id="hausSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3ECE1" />
          <stop offset="0.68" stopColor="#EFE1CF" />
          <stop offset="1" stopColor="#E9D4BC" />
        </linearGradient>
        <filter id="hausGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <rect x="0" y="0" width="600" height="470" fill="url(#hausSky)" />
      <circle cx="452" cy="250" r="70" fill="#C9754E" opacity={0.28} filter="url(#hausGlow)" />
      <circle cx="452" cy="250" r="46" fill="#C9754E" className="haus-sun" />
      <rect x="70" y="92" width="150" height="14" rx="7" fill="#FBF3E7" opacity={0.7} className="haus-drift" />
      <rect x="122" y="120" width="90" height="10" rx="5" fill="#FBF3E7" opacity={0.5} className="haus-drift" />
      <rect x="20" y="300" width="90" height="60" fill={p.wallShade} opacity={0.4} />
      <polygon points="20,300 65,276 110,300" fill={p.wallShade} opacity={0.4} />
      <rect x="0" y="360" width="600" height="110" fill={p.ground} />
      <line x1="0" y1="360" x2="600" y2="360" stroke={p.ink} strokeOpacity={0.18} strokeWidth={1} />
      <ellipse cx="300" cy="368" rx="230" ry="10" fill={p.ink} opacity={0.08} />
      <rect x="70" y="250" width="360" height="110" fill={p.wall} />
      <rect x="200" y="196" width="300" height="56" fill={p.wallShade} />
      <rect x="192" y="189" width="316" height="8" fill={p.ink} opacity={0.85} />
      <rect x="470" y="252" width="6" height="108" fill={p.wallShade} />
      <rect x="486" y="252" width="6" height="108" fill={p.wallShade} />
      <WindowGrid x={92} y={270} w={150} h={74} cols={4} rows={2} palette={p} lit={["0-0", "1-1", "0-3"]} />
      <rect x="300" y="300" width="36" height="60" fill={p.ink} opacity={0.8} />
      <line x1="330" y1="326" x2="330" y2="344" stroke={p.wall} strokeWidth={2} />
      <WindowGrid x={220} y={208} w={262} h={32} cols={9} rows={1} palette={p} lit={["0-2", "0-5", "0-6"]} />
      <line x1="70" y1="250" x2="430" y2="250" stroke={p.ink} strokeOpacity={0.15} strokeWidth={1} />
      <line x1="524" y1="360" x2="524" y2="300" stroke={p.ink} strokeOpacity={0.5} strokeWidth={2} />
      <ellipse cx="524" cy="292" rx="18" ry="24" fill="#9BA487" opacity={0.7} />
      <line x1="556" y1="360" x2="556" y2="316" stroke={p.ink} strokeOpacity={0.45} strokeWidth={2} />
      <ellipse cx="556" cy="310" rx="13" ry="18" fill="#9BA487" opacity={0.6} />
      {Array.from({ length: 7 }).map((_, i) => (
        <path key={i} d={`M ${40 + i * 12} 400 q 4 -18 -2 -34`} fill="none" stroke="#9BA487" strokeOpacity={0.6} strokeWidth={1.5} />
      ))}
    </svg>
  );
}

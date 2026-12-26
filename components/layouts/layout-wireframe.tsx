import { cn } from "@/lib/utils";
import { getLayoutStructure, type LayoutStructure } from "@/lib/styles/layout-preview";

function Block({
  x,
  y,
  width,
  height,
  opacity = 0.1,
}: {
  x: number | string;
  y: number | string;
  width: number | string;
  height: number | string;
  opacity?: number;
}) {
  return <rect x={x} y={y} width={width} height={height} rx="2" fill="currentColor" opacity={opacity} />;
}

function wireframeContent(kind: LayoutStructure) {
  switch (kind) {
    case "bento":
      return (
        <>
          <Block x="12" y="12" width="44" height="34" opacity={0.2} />
          <Block x="60" y="12" width="40" height="16" />
          <Block x="104" y="12" width="44" height="16" />
          <Block x="60" y="32" width="88" height="14" />
          <Block x="12" y="50" width="64" height="38" />
          <Block x="80" y="50" width="32" height="38" opacity={0.16} />
          <Block x="116" y="50" width="32" height="38" />
        </>
      );
    case "masonry":
      return (
        <>
          <Block x="12" y="12" width="40" height="30" />
          <Block x="12" y="46" width="40" height="42" opacity={0.18} />
          <Block x="56" y="12" width="40" height="46" opacity={0.16} />
          <Block x="56" y="62" width="40" height="26" />
          <Block x="100" y="12" width="48" height="22" />
          <Block x="100" y="38" width="48" height="50" opacity={0.12} />
        </>
      );
    case "split":
      return (
        <>
          <Block x="12" y="12" width="66" height="76" opacity={0.18} />
          <Block x="82" y="12" width="66" height="76" />
          <Block x="22" y="24" width="36" height="6" opacity={0.22} />
          <Block x="92" y="24" width="36" height="6" />
        </>
      );
    case "full-page":
      return (
        <>
          <Block x="12" y="12" width="136" height="22" opacity={0.18} />
          <Block x="12" y="38" width="136" height="22" />
          <Block x="12" y="64" width="136" height="22" opacity={0.14} />
        </>
      );
    case "timeline":
      return (
        <>
          <rect x="78" y="10" width="2" height="80" fill="currentColor" opacity={0.25} />
          {[18, 40, 62, 84].map((y, index) => (
            <g key={y}>
              <circle cx="79" cy={y} r="4" fill="currentColor" opacity={index === 1 ? 0.7 : 0.22} />
              <Block x={index % 2 === 0 ? "18" : "90"} y={y - 7} width="50" height="14" opacity={0.12} />
            </g>
          ))}
        </>
      );
    case "stack":
      return (
        <>
          <Block x="42" y="28" width="76" height="52" opacity={0.08} />
          <Block x="50" y="22" width="76" height="52" opacity={0.12} />
          <Block x="58" y="16" width="76" height="52" opacity={0.2} />
        </>
      );
    case "sidebar":
      return (
        <>
          <Block x="12" y="12" width="32" height="76" opacity={0.18} />
          <Block x="50" y="12" width="98" height="12" />
          <Block x="50" y="30" width="46" height="58" />
          <Block x="102" y="30" width="46" height="28" opacity={0.14} />
          <Block x="102" y="62" width="46" height="26" opacity={0.1} />
        </>
      );
    case "hero":
      return (
        <>
          <Block x="12" y="12" width="136" height="42" opacity={0.2} />
          <Block x="24" y="24" width="74" height="7" opacity={0.45} />
          <Block x="24" y="36" width="52" height="5" />
          <Block x="12" y="62" width="42" height="26" />
          <Block x="60" y="62" width="42" height="26" opacity={0.14} />
          <Block x="108" y="62" width="40" height="26" />
        </>
      );
    case "f-pattern":
      return (
        <>
          <Block x="12" y="12" width="136" height="16" opacity={0.22} />
          <Block x="12" y="34" width="92" height="14" />
          <Block x="12" y="54" width="70" height="12" opacity={0.16} />
          <Block x="12" y="72" width="48" height="12" opacity={0.1} />
          <Block x="112" y="34" width="36" height="50" opacity={0.08} />
        </>
      );
    case "z-pattern":
      return (
        <>
          <Block x="12" y="12" width="62" height="24" opacity={0.18} />
          <Block x="86" y="12" width="62" height="24" />
          <Block x="48" y="42" width="64" height="16" opacity={0.12} />
          <Block x="12" y="64" width="62" height="24" />
          <Block x="86" y="64" width="62" height="24" opacity={0.16} />
        </>
      );
    case "holy-grail":
      return (
        <>
          <Block x="12" y="12" width="136" height="12" opacity={0.2} />
          <Block x="12" y="30" width="26" height="58" opacity={0.1} />
          <Block x="44" y="30" width="80" height="58" />
          <Block x="130" y="30" width="18" height="58" opacity={0.12} />
        </>
      );
    case "dashboard":
      return (
        <>
          <Block x="12" y="12" width="136" height="10" opacity={0.2} />
          <Block x="12" y="28" width="20" height="60" opacity={0.12} />
          {[38, 76, 114].map((x) => <Block key={x} x={x} y="28" width="32" height="20" />)}
          <Block x="38" y="54" width="68" height="34" opacity={0.14} />
          <Block x="112" y="54" width="36" height="34" opacity={0.1} />
        </>
      );
    case "asymmetric":
      return (
        <>
          <Block x="12" y="12" width="72" height="32" opacity={0.2} />
          <Block x="90" y="12" width="58" height="18" />
          <Block x="90" y="34" width="26" height="30" opacity={0.12} />
          <Block x="120" y="34" width="28" height="54" />
          <Block x="12" y="50" width="72" height="38" />
          <Block x="90" y="70" width="26" height="18" opacity={0.1} />
        </>
      );
    case "parallax":
      return (
        <>
          <Block x="18" y="18" width="124" height="18" opacity={0.08} />
          <Block x="26" y="34" width="108" height="24" opacity={0.12} />
          <Block x="34" y="52" width="92" height="30" opacity={0.18} />
          <Block x="48" y="62" width="64" height="5" opacity={0.4} />
        </>
      );
    case "horizontal":
      return (
        <>
          <Block x="12" y="22" width="40" height="52" opacity={0.12} />
          <Block x="58" y="16" width="44" height="64" opacity={0.2} />
          <Block x="108" y="24" width="40" height="48" opacity={0.1} />
          <rect x="12" y="82" width="136" height="1" fill="currentColor" opacity={0.2} />
        </>
      );
    default:
      return (
        <>
          <Block x="12" y="12" width="136" height="14" opacity={0.2} />
          <Block x="12" y="32" width="60" height="28" />
          <Block x="78" y="32" width="70" height="28" opacity={0.14} />
          <Block x="12" y="66" width="136" height="22" opacity={0.1} />
        </>
      );
  }
}

export function LayoutWireframe({ slug, className }: { slug: string; className?: string }) {
  const kind = getLayoutStructure(slug);
  return (
    <svg
      data-layout={slug}
      viewBox="0 0 160 100"
      className={cn("h-full w-full text-foreground", className)}
      aria-hidden="true"
      fill="none"
    >
      <rect x="1" y="1" width="158" height="98" rx="5" stroke="currentColor" strokeOpacity="0.22" />
      {wireframeContent(kind)}
    </svg>
  );
}

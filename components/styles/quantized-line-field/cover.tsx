import { quantizedLineArtwork } from "@/lib/styles/quantized-line-field-art";

const widths = [0.38, 1.12, 2.28, 3.8];
const opacities = [0.15, 0.64, 0.93, 1];
const taglines = [["Think", "different."], ["Find your next", "possibility."], ["Accelerate", "the future."]];

export function QuantizedLineArtwork({ brand = "apple", className }: { brand?: "apple" | "google" | "tesla"; className?: string }) {
  const mark = quantizedLineArtwork.find((item) => item.id === brand)!;
  return (
    <svg viewBox="0 0 300 300" fill="none" aria-hidden="true" className={className}>
      {mark.paths.map((d, level) => <path key={level} d={d} stroke={mark.ink} strokeWidth={widths[level] * 5 / 5.25} opacity={opacities[level]} />)}
    </svg>
  );
}

export function QuantizedLineCover() {
  return (
    <div
      className="grid h-full w-full grid-cols-3 gap-2 overflow-hidden bg-[#fafaf8] p-2.5"
      aria-hidden="true"
    >
      {quantizedLineArtwork.map((mark, index) => {
        const isLight = index === 0;
        const textColor = isLight ? "#202220" : "#f7faff";
        const ctaColor = index === 1 ? "#bfd3ff" : isLight ? "#686b64" : "#adada7";
        return (
          <div
            key={mark.id}
            className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-[12px] p-2.5"
            style={{ backgroundColor: mark.background, color: textColor }}
          >
            <div className="truncate font-sans text-[8.5px] font-medium opacity-90">
              {mark.name}
            </div>
            <div className="my-auto flex items-center justify-center py-1">
              <svg viewBox="0 0 300 300" fill="none" className="h-[88px] w-[88px] max-w-full">
                {mark.paths.map((d, level) => (
                  <path
                    key={level}
                    d={d}
                    stroke={mark.ink}
                    strokeWidth={(widths[level] * 5) / 5.25}
                    opacity={opacities[level]}
                  />
                ))}
              </svg>
            </div>
            <div>
              <p className="font-sans text-[10.5px] font-medium leading-[1.12] tracking-tight">
                {taglines[index][0]}
                <br />
                {taglines[index][1]}
              </p>
              <p className="mt-1.5 font-sans text-[6.5px]" style={{ color: ctaColor }}>
                Reveal source →
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function QuantizedLineCardPreview() {
  return (
    <div className="relative w-full max-w-72 overflow-hidden rounded-[17px] bg-[#eeeeeb] p-6 text-[#202220]">
      <p className="font-sans text-sm">Apple</p>
      <QuantizedLineArtwork className="my-3 w-full" />
      <p className="font-sans text-3xl leading-none tracking-tight">Think different.</p>
    </div>
  );
}

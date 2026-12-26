import Image from "next/image";
import { ArrowUpRight, CircleCheck, CircleDashed, CircleDot, Menu } from "lucide-react";
import { StyleCoverPreview } from "@/components/style-preview/style-cover-preview";

function Photograph({ src }: { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      loading="eager"
      sizes="(max-width: 639px) 100vw, (max-width: 960px) 384px, (max-width: 1280px) 33vw, 382px"
      className="object-cover"
    />
  );
}

// These are non-interactive compositions for the homepage's wider, shorter frames.
export function ScenarioArtwork({ slug }: { slug: string }) {
  switch (slug) {
    case "immersive-photo":
      return (
        <div className="relative h-full bg-[#405456] text-white">
          <Photograph src="/styles/liquid-glass/mountain.webp" />
          <div className="absolute inset-0 flex flex-col justify-between bg-linear-to-t from-black/65 via-transparent to-black/25 p-[6%]">
            <div className="flex items-center justify-between text-[5cqw] font-semibold tracking-tight">
              Atlas <Menu className="size-[5cqw]" />
            </div>
            <span className="font-serif text-[16cqw] leading-none tracking-tight">Iceland</span>
          </div>
        </div>
      );
    case "corporate-clean":
      return (
        <div className="grid h-full place-items-center bg-[#e3edff] text-[#17294c]">
          <div className="w-[82%] rounded-[3cqw] bg-white p-[5cqw] shadow-[0_8px_24px_#29569a1a]">
            <div className="text-[3.6cqw] font-medium text-[#53688b]">Monthly revenue</div>
            <div className="flex items-center gap-[3cqw] text-[8cqw] font-semibold tracking-tight">
              $48,260
              <span className="flex items-center text-[3.5cqw] text-[#08734b]">
                <ArrowUpRight className="size-[4cqw]" />12.8%
              </span>
            </div>
            <div className="mt-[3cqw] flex h-[22cqw] items-end gap-[2cqw]">
              {[36, 51, 42, 65, 60, 79, 68, 86, 100].map((height) => (
                <span key={height} className="flex-1 rounded-t-[0.8cqw] bg-[#a9c6ff] last:bg-[#235de6]" style={{ height: height + "%" }} />
              ))}
            </div>
          </div>
        </div>
      );
    case "linear-style":
      return (
        <div className="grid h-full place-items-center bg-[#101016] text-[3.6cqw] text-zinc-200">
          <div className="w-[86%] divide-y divide-white/10 rounded-[3cqw] border border-white/15 bg-[#1b1b23] px-[4cqw] shadow-xl">
            <div className="flex items-center justify-between py-[3cqw] font-medium">
              Active cycle <span className="font-mono text-zinc-400">1 / 3</span>
            </div>
            {[
              { icon: CircleCheck, color: "text-indigo-400", task: "Dark mode tokens" },
              { icon: CircleDot, color: "text-amber-300", task: "Keyboard shortcuts" },
              { icon: CircleDashed, color: "text-zinc-400", task: "Contrast audit" },
            ].map(({ icon: Icon, color, task }) => (
              <div key={task} className="flex items-center gap-[3cqw] py-[2.5cqw]">
                <Icon className={color} size="4cqw" />{task}
              </div>
            ))}
          </div>
        </div>
      );
    case "editorial":
      return (
        <div className="flex h-full flex-col gap-[4cqw] bg-[#f4f0e7] p-[5cqw] text-[#27221b]">
          <div className="border-y border-current py-[2cqw] text-center font-serif text-[11cqw] leading-none tracking-tight">
            The <i>Modernist</i>
          </div>
          <div className="relative min-h-0 flex-1">
            <Photograph src="/styles/editorial-showcase/edit1.jpg" />
          </div>
        </div>
      );
    case "natural-organic":
      return (
        <div className="flex h-full items-center justify-between gap-[3cqw] bg-[#ebe5d6] px-[6cqw] text-[#3f4c34]">
          <span className="font-serif text-[11cqw] leading-none tracking-tight">Clay<br /><i>Vessel</i></span>
          <div className="relative h-[83%] w-[51%] overflow-hidden rounded-t-full rounded-b-[3cqw]">
            <div className="absolute inset-0 scale-[1.62]">
              <Photograph src="/styles/wabi-sabi.jpg" />
            </div>
          </div>
        </div>
      );
    case "swiss-poster":
      return (
        <div className="flex h-full items-end justify-between bg-[#f8f7f1] pl-[4cqw] text-black">
          <div className="mb-[5cqw] font-sans text-[15cqw] leading-[0.86] font-black tracking-[-0.075em]">
            SWISS<br />POSTER
          </div>
          <div className="grid h-full w-[31%] place-items-center bg-[#ed3020]">
            <span className="relative size-[20cqw] before:absolute before:inset-x-0 before:inset-y-1/3 before:bg-white after:absolute after:inset-x-1/3 after:inset-y-0 after:bg-white" />
          </div>
        </div>
      );
    default:
      return <StyleCoverPreview styleSlug={slug} interactive={false} />;
  }
}

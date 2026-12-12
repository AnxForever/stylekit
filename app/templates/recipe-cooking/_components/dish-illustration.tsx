import type { ReactNode } from "react";

import type { DishKey } from "../_data";

function Plate({ children, rim = "#ffffff", well = "#f6f1ea" }: { children: ReactNode; rim?: string; well?: string }) {
  return (
    <div
      className="relative rounded-full"
      style={{
        width: "72%",
        aspectRatio: "1",
        background: rim,
        boxShadow: "0 14px 24px -10px rgba(60,30,10,0.35), inset 0 -3px 6px rgba(0,0,0,0.08)",
      }}
    >
      <div
        className="absolute rounded-full"
        style={{
          inset: "11%",
          background: well,
          boxShadow: "inset 0 2px 6px rgba(0,0,0,0.10)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function DishIllustration({ dish }: { dish: DishKey }) {
  if (dish === "salmon") {
    return (
      <Plate well="#fdf6ee">
        {/* salmon fillet */}
        <div
          className="absolute"
          style={{
            left: "16%",
            top: "26%",
            width: "56%",
            height: "40%",
            borderRadius: "48% 52% 55% 45% / 60% 55% 45% 40%",
            background: "linear-gradient(135deg, #fb923c 0%, #f97316 55%, #ea580c 100%)",
            boxShadow: "inset 0 -4px 6px rgba(154,52,18,0.35)",
          }}
        >
          {[28, 48, 68].map((l) => (
            <div
              key={l}
              className="absolute"
              style={{
                left: `${l}%`,
                top: "12%",
                width: "6%",
                height: "76%",
                borderRadius: "999px",
                background: "rgba(255,247,237,0.65)",
                transform: "rotate(14deg)",
              }}
            />
          ))}
        </div>
        {/* lemon slice */}
        <div
          className="absolute rounded-full"
          style={{
            right: "10%",
            top: "18%",
            width: "22%",
            aspectRatio: "1",
            background: "radial-gradient(circle, #fef9c3 0 55%, #facc15 56% 100%)",
            boxShadow: "0 2px 3px rgba(0,0,0,0.12)",
          }}
        />
        {/* asparagus */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${20 + i * 8}%`,
              bottom: "12%",
              width: "5%",
              height: "26%",
              borderRadius: "999px",
              background: "linear-gradient(180deg, #4d7c0f, #65a30d)",
              transform: `rotate(${18 + i * 6}deg)`,
            }}
          />
        ))}
      </Plate>
    );
  }

  if (dish === "risotto") {
    return (
      <Plate well="#f3ede2">
        {/* creamy rice mound */}
        <div
          className="absolute"
          style={{
            left: "12%",
            top: "22%",
            width: "76%",
            height: "58%",
            borderRadius: "50% 50% 46% 54% / 62% 58% 42% 38%",
            background:
              "radial-gradient(circle at 35% 30%, #fef3c7 0 40%, #fde68a 41% 75%, #fbbf24 76% 100%)",
            boxShadow: "inset 0 -5px 8px rgba(180,83,9,0.25)",
          }}
        />
        {/* mushroom slices */}
        {[
          { l: 26, t: 30, r: -18 },
          { l: 52, t: 26, r: 12 },
          { l: 40, t: 48, r: 30 },
          { l: 62, t: 50, r: -8 },
        ].map((m, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${m.l}%`,
              top: `${m.t}%`,
              width: "16%",
              height: "9%",
              borderRadius: "999px 999px 30% 30% / 999px 999px 40% 40%",
              background: "linear-gradient(180deg, #92400e, #b45309)",
              transform: `rotate(${m.r}deg)`,
            }}
          />
        ))}
        {/* parsley flecks */}
        {[34, 50, 66].map((l, i) => (
          <div
            key={l}
            className="absolute rounded-full"
            style={{
              left: `${l}%`,
              top: `${36 + i * 8}%`,
              width: "4%",
              aspectRatio: "1",
              background: "#65a30d",
            }}
          />
        ))}
      </Plate>
    );
  }

  if (dish === "caesar") {
    return (
      <Plate well="#f0f6ec">
        {/* lettuce leaves */}
        {[
          { l: 12, t: 24, r: -24, c: "#86efac" },
          { l: 38, t: 16, r: 8, c: "#4ade80" },
          { l: 56, t: 30, r: 34, c: "#86efac" },
          { l: 20, t: 46, r: 16, c: "#4ade80" },
          { l: 46, t: 48, r: -14, c: "#a3e635" },
        ].map((leaf, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${leaf.l}%`,
              top: `${leaf.t}%`,
              width: "34%",
              height: "26%",
              borderRadius: "80% 20% 75% 25% / 65% 35% 70% 30%",
              background: `linear-gradient(135deg, ${leaf.c}, #22c55e)`,
              transform: `rotate(${leaf.r}deg)`,
              boxShadow: "0 1px 2px rgba(0,0,0,0.10)",
            }}
          />
        ))}
        {/* croutons */}
        {[
          { l: 30, t: 34 },
          { l: 56, t: 52 },
          { l: 44, t: 24 },
        ].map((c, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${c.l}%`,
              top: `${c.t}%`,
              width: "11%",
              aspectRatio: "1",
              borderRadius: "22%",
              background: "linear-gradient(135deg, #fcd34d, #d97706)",
              transform: `rotate(${i * 20}deg)`,
            }}
          />
        ))}
        {/* parmesan shavings */}
        {[
          { l: 24, t: 60 },
          { l: 60, t: 36 },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${p.l}%`,
              top: `${p.t}%`,
              width: "14%",
              height: "5%",
              borderRadius: "999px",
              background: "#fef9c3",
              transform: `rotate(${-20 + i * 40}deg)`,
            }}
          />
        ))}
      </Plate>
    );
  }

  if (dish === "tiramisu") {
    return (
      <Plate rim="#fdf2f8" well="#fbe7ef">
        {/* layered slice */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: "22%",
            top: "22%",
            width: "56%",
            height: "52%",
            borderRadius: "10% 10% 14% 14%",
            boxShadow: "0 5px 10px rgba(80,40,20,0.30)",
          }}
        >
          {["#78350f", "#fef3c7", "#a16207", "#fef3c7", "#78350f"].map((c, i) => (
            <div key={i} className="absolute left-0 w-full" style={{ top: `${i * 20}%`, height: "20%", background: c }} />
          ))}
          {/* cocoa dusting */}
          <div
            className="absolute left-0 top-0 w-full"
            style={{ height: "20%", background: "repeating-linear-gradient(90deg, #451a03 0 6px, #78350f 6px 12px)" }}
          />
        </div>
        {/* coffee bean garnish */}
        <div
          className="absolute"
          style={{
            right: "16%",
            bottom: "14%",
            width: "12%",
            height: "8%",
            borderRadius: "999px",
            background: "#431407",
            transform: "rotate(-24deg)",
          }}
        />
      </Plate>
    );
  }

  if (dish === "tomyum") {
    return (
      <Plate rim="#fff7ed" well="#fff7ed">
        {/* bowl */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: "12%",
            top: "22%",
            width: "76%",
            height: "58%",
            borderRadius: "50% 50% 46% 46% / 40% 40% 62% 62%",
            background: "linear-gradient(180deg, #fecaca 0 8%, #ef4444 8% 100%)",
            boxShadow: "inset 0 -6px 10px rgba(127,29,29,0.4)",
          }}
        >
          {/* broth surface */}
          <div
            className="absolute left-0 top-0 w-full"
            style={{ height: "42%", background: "linear-gradient(180deg, #fb923c, #ea580c)" }}
          />
          {/* shrimp */}
          {[24, 56].map((l, i) => (
            <div
              key={l}
              className="absolute"
              style={{
                left: `${l}%`,
                top: "10%",
                width: "22%",
                height: "22%",
                borderRadius: "999px 999px 999px 20%",
                background: "linear-gradient(135deg, #fda4af, #f43f5e)",
                transform: `rotate(${i === 0 ? -20 : 25}deg)`,
              }}
            />
          ))}
          {/* lime leaf */}
          <div
            className="absolute"
            style={{
              left: "44%",
              top: "22%",
              width: "16%",
              height: "10%",
              borderRadius: "80% 20% 80% 20%",
              background: "#16a34a",
              transform: "rotate(30deg)",
            }}
          />
        </div>
        {/* steam wisps */}
        {[30, 48, 64].map((l, i) => (
          <div
            key={l}
            className="absolute motion-safe:animate-pulse"
            style={{
              left: `${l}%`,
              top: "8%",
              width: "4%",
              height: "14%",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.75)",
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </Plate>
    );
  }

  if (dish === "wellington") {
    return (
      <Plate well="#f5efe6">
        {/* pastry loaf */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: "14%",
            top: "28%",
            width: "72%",
            height: "42%",
            borderRadius: "48% 48% 22% 22% / 90% 90% 20% 20%",
            background: "linear-gradient(180deg, #d97706 0%, #b45309 60%, #92400e 100%)",
            boxShadow: "inset 0 -5px 8px rgba(69,26,3,0.40), 0 4px 8px rgba(69,26,3,0.30)",
          }}
        >
          {/* pastry lattice scoring */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(65deg, transparent 0 12px, rgba(254,243,199,0.45) 12px 15px)",
            }}
          />
        </div>
        {/* cut face showing beef center */}
        <div
          className="absolute"
          style={{
            left: "14%",
            top: "44%",
            width: "20%",
            height: "26%",
            borderRadius: "40% 20% 20% 40% / 50% 30% 30% 50%",
            background: "radial-gradient(circle at 50% 50%, #be123c 0 45%, #9f1239 46% 70%, #fbbf24 71% 100%)",
          }}
        />
        {/* rosemary sprig */}
        <div
          className="absolute"
          style={{
            right: "14%",
            bottom: "14%",
            width: "22%",
            height: "5%",
            borderRadius: "999px",
            background: "linear-gradient(90deg, #14532d, #166534)",
            transform: "rotate(-18deg)",
          }}
        />
      </Plate>
    );
  }

  // bruschetta
  return (
    <Plate rim="#fefce8" well="#faf5e4">
      {[
        { l: 10, t: 26, r: -14 },
        { l: 44, t: 40, r: 10 },
      ].map((slice, i) => (
        <div key={i} className="absolute" style={{ left: `${slice.l}%`, top: `${slice.t}%`, width: "46%", height: "32%", transform: `rotate(${slice.r}deg)` }}>
          {/* toasted bread */}
          <div
            className="absolute inset-0"
            style={{
              borderRadius: "45% 55% 50% 50% / 60% 60% 40% 40%",
              background: "linear-gradient(135deg, #fbbf24, #d97706)",
              boxShadow: "0 3px 5px rgba(120,53,15,0.30)",
            }}
          />
          {/* tomato topping */}
          {[
            { l: 14, t: 12 },
            { l: 44, t: 8 },
            { l: 30, t: 38 },
            { l: 60, t: 34 },
          ].map((tm, j) => (
            <div
              key={j}
              className="absolute rounded-full"
              style={{
                left: `${tm.l}%`,
                top: `${tm.t}%`,
                width: "24%",
                aspectRatio: "1",
                background: "radial-gradient(circle at 35% 30%, #f87171, #dc2626)",
              }}
            />
          ))}
          {/* basil */}
          <div
            className="absolute"
            style={{
              left: "38%",
              top: "22%",
              width: "22%",
              height: "26%",
              borderRadius: "80% 20% 80% 20%",
              background: "#16a34a",
              transform: "rotate(24deg)",
            }}
          />
        </div>
      ))}
    </Plate>
  );
}

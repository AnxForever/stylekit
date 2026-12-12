"use client";

import { useState, type ReactNode } from "react";
import { Palette, Shield, Zap } from "lucide-react";

import { BrutalCard, BrutalSection, BrutalTag } from "@/components/ui/brutal";
import { FEATURES, type FeatureIcon } from "../_data";

const FEATURE_ICONS: Record<FeatureIcon, ReactNode> = {
  zap: <Zap className="w-10 h-10" />,
  palette: <Palette className="w-10 h-10" />,
  shield: <Shield className="w-10 h-10" />,
};

export function FeatureTabs() {
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <BrutalSection id="features" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <BrutalTag className="mb-4">CORE 核心功能</BrutalTag>
          <h2 className="text-4xl md:text-5xl font-black">为什么选择我们？</h2>
          <p className="mt-4 text-zinc-600 font-medium">点击功能卡片了解更多详情</p>
        </div>

        {/* Feature detail panel */}
        <div className="mb-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white p-6 md:p-8">
          <div className="flex items-start gap-6">
            <div
              className={`shrink-0 w-16 h-16 border-4 border-black flex items-center justify-center ${FEATURES[activeFeature].color}`}
            >
              <span className={FEATURES[activeFeature].textColor}>
                {FEATURE_ICONS[FEATURES[activeFeature].icon]}
              </span>
            </div>
            <div>
              <h3 className="text-2xl font-black mb-2">{FEATURES[activeFeature].title}</h3>
              <p className="text-base leading-relaxed text-zinc-700">
                {FEATURES[activeFeature].desc}
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {FEATURES.map((feature, i) => {
            const isActive = activeFeature === i;
            return (
              <BrutalCard
                key={feature.title}
                className={`p-8 cursor-pointer transition-all ${feature.color} ${
                  isActive
                    ? "shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] -translate-y-2 scale-[1.02]"
                    : "opacity-70 hover:opacity-90 hover:-translate-y-1"
                }`}
                onClick={() => setActiveFeature(i)}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveFeature(i);
                  }
                }}
              >
                <span className="block mb-4">{FEATURE_ICONS[feature.icon]}</span>
                <h3 className="text-2xl font-black mb-3">{feature.title}</h3>
                <p className="text-sm">{feature.desc.split("。")[0]}。</p>
                {isActive && (
                  <div className="mt-4 inline-block bg-black text-white text-xs font-black px-3 py-1">
                    当前选中
                  </div>
                )}
              </BrutalCard>
            );
          })}
        </div>
      </div>
    </BrutalSection>
  );
}

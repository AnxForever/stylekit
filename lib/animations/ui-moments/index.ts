import type { Animation } from "../types";
import { loaderMetadata, loaders, momentsSource } from "./catalog";
import { motifs } from "./motifs";
import { loaderSnippet } from "./snippets";

export const momentAnimations: Animation[] = loaders.map((item, index) => ({
  ...loaderMetadata[index],
  descriptionEn: item.descriptionEn,
  easing: "custom",
  cssProperties: ["animation", "--size", "--color", "--period"],
  isGPUAccelerated: false,
  previewBg: "light",
  codeSnippets: [{ label: "React + CSS", language: "tsx", code: loaderSnippet(motifs[item.slug], item) }],
  useCases: ["Asynchronous loading", "Background processing"],
  accessibilityNotes: "Announce the loading state once and remove it on completion. Reduced motion pauses the visual.",
  attribution: { source: "UI Moments", author: "Guanmo", license: "MIT", url: momentsSource },
}));

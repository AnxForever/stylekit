// Recipe Registry - Central registration for all style recipes

import type { StyleRecipes, ComponentRecipe } from "./types";
import { neoBrutalistRecipes } from "./neo-brutalist";
import { glassmorphismRecipes } from "./glassmorphism";
import { editorialRecipes } from "./editorial";
import { neumorphismRecipes } from "./neumorphism";
import { claymorphismRecipes } from "./claymorphism";
import { appleStyleRecipes } from "./apple-style";
import { pixelArtRecipes } from "./pixel-art";
import { vaporwaveRecipes } from "./vaporwave";
import { materialDesignRecipes } from "./material-design";
import { swissStyleRecipes } from "./swiss-style";
import { ghibliStyleRecipes } from "./ghibli-style";
import { darkModeRecipes } from "./dark-mode";
import { macosVibrancyRecipes } from "./macos-vibrancy";
import { stripeStyleRecipes } from "./stripe-style";
import { notionStyleRecipes } from "./notion-style";
import { bentoGridRecipes } from "./bento-grid";
import { corporateCleanRecipes } from "./corporate-clean";
import { minimalistFlatRecipes } from "./minimalist-flat";
import { softUIRecipes } from "./soft-ui";
import { naturalOrganicRecipes } from "./natural-organic";
import { modernGradientRecipes } from "./modern-gradient";
import { retroVintageRecipes } from "./retro-vintage";
import { geometricBoldRecipes } from "./geometric-bold";
import { y2kRecipes } from "./y2k";
import { memphisRecipes } from "./memphis";
import { artDecoRecipes } from "./art-deco";
import { bauhausRecipes } from "./bauhaus";
import { skeuomorphismRecipes } from "./skeuomorphism";
import { fluentDesignRecipes } from "./fluent-design";
import { comicStyleRecipes } from "./comic-style";
import { sketchStyleRecipes } from "./sketch-style";
import { watercolorStyleRecipes } from "./watercolor-style";
import { cyberpunkNeonRecipes } from "./cyberpunk-neon";
import { synthwaveRecipes } from "./synthwave";
import { neoBrutalistSoftRecipes } from "./neo-brutalist-soft";
import { neoBrutalistPlayfulRecipes } from "./neo-brutalist-playful";
import { masonryFlowRecipes } from "./masonry-flow";
import { splitScreenRecipes } from "./split-screen";
import { fullPageScrollRecipes } from "./full-page-scroll";
import { timelineVerticalRecipes } from "./timeline-vertical";
import { cardStackRecipes } from "./card-stack";
import { sidebarFixedRecipes } from "./sidebar-fixed";
import { magazineGridRecipes } from "./magazine-grid";
import { heroFullscreenRecipes } from "./hero-fullscreen";
import { fPatternLayoutRecipes } from "./f-pattern-layout";
import { zPatternLayoutRecipes } from "./z-pattern-layout";
import { holyGrailLayoutRecipes } from "./holy-grail-layout";
import { dashboardLayoutRecipes } from "./dashboard-layout";
// New styles - Batch 4
import { artNouveauRecipes } from "./art-nouveau";
import { surrealismRecipes } from "./surrealism";
import { ukiyoEDigitalRecipes } from "./ukiyo-e-digital";
import { gothicRecipes } from "./gothic";
import { outrunRecipes } from "./outrun";
import { darkAcademiaRecipes } from "./dark-academia";
import { cottagecoreRecipes } from "./cottagecore";
import { risographRecipes } from "./risograph";
import { mechaRecipes } from "./mecha";
import { gothicLolitaRecipes } from "./gothic-lolita";
import { cyberChineseRecipes } from "./cyber-chinese";
// New styles - Batch 5
import { acidGraphicsRecipes } from "./acid-graphics";
import { handDrawnDoodleRecipes } from "./hand-drawn-doodle";
import { swissPosterRecipes } from "./swiss-poster";
import { watercolorArtRecipes } from "./watercolor-art";
import { impressionistOilRecipes } from "./impressionist-oil";
import { immersivePhotoRecipes } from "./immersive-photo";
import { collageArtRecipes } from "./collage-art";
import { glitchArtRecipes } from "./glitch-art";
import { visualNovelRecipes } from "./visual-novel";
import { shoujoMangaRecipes } from "./shoujo-manga";
import { cyberAnimeRecipes } from "./cyber-anime";
import { pixelAnimeRecipes } from "./pixel-anime";
import { japaneseFreshRecipes } from "./japanese-fresh";
import { neonSamuraiRecipes } from "./neon-samurai";
import { magicCircleRecipes } from "./magic-circle";
import { cyberWafuuRecipes } from "./cyber-wafuu";
// New styles - Batch 6
import { steampunkRecipes } from "./steampunk";
import { popArtRecipes } from "./pop-art";
import { solarpunkRecipes } from "./solarpunk";
import { jrpgRecipes } from "./jrpg";
import { asymmetricGridRecipes } from "./asymmetric-grid";
import { parallaxSectionsRecipes } from "./parallax-sections";
// New styles - Batch 7
import { warmDashboardRecipes } from "./warm-dashboard";
import { neonGradientRecipes } from "./neon-gradient";
// New styles - Batch 8
import { liquidGlassRecipes } from "./liquid-glass";
// New styles - Batch 9
import { particleRecipes } from "./particle";
import { parallaxEditorialRecipes } from "./parallax-editorial";
// New styles - Batch 10
import { terracottaRecipes } from "./terracotta";
import { brutalistWebRecipes } from "./brutalist-web";
import { midCenturyModernRecipes } from "./mid-century-modern";
import { constructivismRecipes } from "./constructivism";
import { opArtRecipes } from "./op-art";
import { islamicGeometricRecipes } from "./islamic-geometric";
import { indianFestiveRecipes } from "./indian-festive";
import { africanTextileRecipes } from "./african-textile";
import { koreanMinimalRecipes } from "./korean-minimal";
import { pastelGothRecipes } from "./pastel-goth";
import { maximalismRecipes } from "./maximalism";
import { medievalManuscriptRecipes } from "./medieval-manuscript";
import { graffitiStreetRecipes } from "./graffiti-street";
import { marbleLuxuryRecipes } from "./marble-luxury";
import { victorianBotanicalRecipes } from "./victorian-botanical";
import { cubismRecipes } from "./cubism";
import { tropicalParadiseRecipes } from "./tropical-paradise";
import { githubStyleRecipes } from "./github-style";
import { witchcoreRecipes } from "./witchcore";
import { neonTokyoRecipes } from "./neon-tokyo";
import { paperCraftRecipes } from "./paper-craft";
import { blueprintRecipes } from "./blueprint";
// New styles - Batch 11
import { zenGardenRecipes } from "./zen-garden";
import { inkWashRecipes } from "./ink-wash";
import { monochromeRecipes } from "./monochrome";
// New styles - Batch 12
import { sciFiHudRecipes } from "./sci-fi-hud";
import { scrollytellingRecipes } from "./scrollytelling";
import { kawaiiMinimalRecipes } from "./kawaii-minimal";
import { kineticConstructivismRecipes } from "./kinetic-constructivism";
import { broadcastGlitchRecipes } from "./broadcast-glitch";
import { kineticTypographyRecipes } from "./kinetic-typography";
import { filmNoirRecipes } from "./film-noir";
import { arcadeCrtRecipes } from "./arcade-crt";
import { frutigerAeroRecipes } from "./frutiger-aero";
import { holographicRecipes } from "./holographic";
import { generativeArtRecipes } from "./generative-art";
import { antiDesignRecipes } from "./anti-design";
import { vhsAestheticRecipes } from "./vhs-aesthetic";
import { scandinavianRecipes } from "./scandinavian";
import { celShadingRecipes } from "./cel-shading";
import { cinematicVideoHeroRecipes } from "./cinematic-video-hero";
import { wabiSabiRecipes } from "./wabi-sabi";
// New styles - Batch 13
import { linearStyleRecipes } from "./linear-style";
import { dopamineDesignRecipes } from "./dopamine-design";
import { shopifyCleanRecipes } from "./shopify-clean";
import { luxuryRetailRecipes } from "./luxury-retail";
import { freshMarketRecipes } from "./fresh-market";
import { dataDenseRecipes } from "./data-dense";
import { oversizedTypographyRecipes } from "./oversized-typography";
import { developerTerminalRecipes } from "./developer-terminal";
import { horizontalGalleryRecipes } from "./horizontal-gallery";
import { latexPaperRecipes } from "./latex-paper";
import { distillStyleRecipes } from "./distill-style";
import { studioBoldRecipes } from "./studio-bold";
import { galleryDarkRecipes } from "./gallery-dark";
import { warmOrganicRecipes } from "./warm-organic";
import { launchKeynoteRecipes } from "./launch-keynote";
import { luxeLookbookRecipes } from "./luxe-lookbook";
import { shaderGradientRecipes } from "./shader-gradient";
import { pastelUiRecipes } from "./pastel-ui";
import { mobileEditorialRecipes } from "./mobile-editorial";
import { softUtilityRecipes } from "./soft-utility";
import { quantizedLineFieldRecipes } from "./quantized-line-field";
import { diffractionFoilRecipes } from "./diffraction-foil";
import { eInkRecipes } from "./e-ink";
import { cyanotypeAtlasRecipes } from "./cyanotype-atlas";
import { transitWayfindingRecipes } from "./transit-wayfinding";
import { recordSleeveRecipes } from "./record-sleeve";
import { crateStencilRecipes } from "./crate-stencil";
import { marbledPaperRecipes } from "./marbled-paper";
import { wovenLabelRecipes } from "./woven-label";




// Recipe registry
const recipeRegistry: Record<string, StyleRecipes> = {
  "neo-brutalist": neoBrutalistRecipes,
  "glassmorphism": glassmorphismRecipes,
  "editorial": editorialRecipes,
  "neumorphism": neumorphismRecipes,
  "claymorphism": claymorphismRecipes,
  "apple-style": appleStyleRecipes,
  "pixel-art": pixelArtRecipes,
  "vaporwave": vaporwaveRecipes,
  "material-design": materialDesignRecipes,
  "swiss-style": swissStyleRecipes,
  "ghibli-style": ghibliStyleRecipes,
  "dark-mode": darkModeRecipes,
  "macos-vibrancy": macosVibrancyRecipes,
  "stripe-style": stripeStyleRecipes,
  "notion-style": notionStyleRecipes,
  "bento-grid": bentoGridRecipes,
  "corporate-clean": corporateCleanRecipes,
  "minimalist-flat": minimalistFlatRecipes,
  "soft-ui": softUIRecipes,
  "natural-organic": naturalOrganicRecipes,
  "modern-gradient": modernGradientRecipes,
  "retro-vintage": retroVintageRecipes,
  "geometric-bold": geometricBoldRecipes,
  "y2k": y2kRecipes,
  "memphis": memphisRecipes,
  "art-deco": artDecoRecipes,
  "bauhaus": bauhausRecipes,
  "skeuomorphism": skeuomorphismRecipes,
  "fluent-design": fluentDesignRecipes,
  "comic-style": comicStyleRecipes,
  "sketch-style": sketchStyleRecipes,
  "watercolor-style": watercolorStyleRecipes,
  "cyberpunk-neon": cyberpunkNeonRecipes,
  "synthwave": synthwaveRecipes,
  "neo-brutalist-soft": neoBrutalistSoftRecipes,
  "neo-brutalist-playful": neoBrutalistPlayfulRecipes,
  "masonry-flow": masonryFlowRecipes,
  "split-screen": splitScreenRecipes,
  "full-page-scroll": fullPageScrollRecipes,
  "timeline-vertical": timelineVerticalRecipes,
  "card-stack": cardStackRecipes,
  "sidebar-fixed": sidebarFixedRecipes,
  "magazine-grid": magazineGridRecipes,
  "hero-fullscreen": heroFullscreenRecipes,
  "f-pattern-layout": fPatternLayoutRecipes,
  "z-pattern-layout": zPatternLayoutRecipes,
  "holy-grail-layout": holyGrailLayoutRecipes,
  "dashboard-layout": dashboardLayoutRecipes,
  // New styles - Batch 4
  "art-nouveau": artNouveauRecipes,
  "surrealism": surrealismRecipes,
  "ukiyo-e-digital": ukiyoEDigitalRecipes,
  "gothic": gothicRecipes,
  "outrun": outrunRecipes,
  "dark-academia": darkAcademiaRecipes,
  "cottagecore": cottagecoreRecipes,
  "risograph": risographRecipes,
  "mecha": mechaRecipes,
  "gothic-lolita": gothicLolitaRecipes,
  "cyber-chinese": cyberChineseRecipes,
  // New styles - Batch 5
  "acid-graphics": acidGraphicsRecipes,
  "hand-drawn-doodle": handDrawnDoodleRecipes,
  "swiss-poster": swissPosterRecipes,
  "watercolor-art": watercolorArtRecipes,
  "impressionist-oil": impressionistOilRecipes,
  "immersive-photo": immersivePhotoRecipes,
  "collage-art": collageArtRecipes,
  "glitch-art": glitchArtRecipes,
  "visual-novel": visualNovelRecipes,
  "shoujo-manga": shoujoMangaRecipes,
  "cyber-anime": cyberAnimeRecipes,
  "pixel-anime": pixelAnimeRecipes,
  "japanese-fresh": japaneseFreshRecipes,
  "neon-samurai": neonSamuraiRecipes,
  "magic-circle": magicCircleRecipes,
  "cyber-wafuu": cyberWafuuRecipes,
  // New styles - Batch 6
  "steampunk": steampunkRecipes,
  "pop-art": popArtRecipes,
  "solarpunk": solarpunkRecipes,
  "jrpg": jrpgRecipes,
  "asymmetric-grid": asymmetricGridRecipes,
  "parallax-sections": parallaxSectionsRecipes,
  // New styles - Batch 7
  "warm-dashboard": warmDashboardRecipes,
  "neon-gradient": neonGradientRecipes,
  // New styles - Batch 8
  "liquid-glass": liquidGlassRecipes,
  // New styles - Batch 9
  particle: particleRecipes,
  "parallax-editorial": parallaxEditorialRecipes,
  // New styles - Batch 10
  "terracotta": terracottaRecipes,
  "brutalist-web": brutalistWebRecipes,
  "mid-century-modern": midCenturyModernRecipes,
  "constructivism": constructivismRecipes,
  "op-art": opArtRecipes,
  "islamic-geometric": islamicGeometricRecipes,
  "indian-festive": indianFestiveRecipes,
  "african-textile": africanTextileRecipes,
  "korean-minimal": koreanMinimalRecipes,
  "pastel-goth": pastelGothRecipes,
  "maximalism": maximalismRecipes,
  "medieval-manuscript": medievalManuscriptRecipes,
  "graffiti-street": graffitiStreetRecipes,
  "marble-luxury": marbleLuxuryRecipes,
  "victorian-botanical": victorianBotanicalRecipes,
  "cubism": cubismRecipes,
  "tropical-paradise": tropicalParadiseRecipes,
  "github-style": githubStyleRecipes,
  "witchcore": witchcoreRecipes,
  "neon-tokyo": neonTokyoRecipes,
  "paper-craft": paperCraftRecipes,
  "blueprint": blueprintRecipes,
  // New styles - Batch 11
  "zen-garden": zenGardenRecipes,
  "ink-wash": inkWashRecipes,
  "monochrome": monochromeRecipes,
  // New styles - Batch 12
  "sci-fi-hud": sciFiHudRecipes,
  "scrollytelling": scrollytellingRecipes,
  "kawaii-minimal": kawaiiMinimalRecipes,
  "kinetic-constructivism": kineticConstructivismRecipes,
  "broadcast-glitch": broadcastGlitchRecipes,
  "kinetic-typography": kineticTypographyRecipes,
  "film-noir": filmNoirRecipes,
  "arcade-crt": arcadeCrtRecipes,
  "frutiger-aero": frutigerAeroRecipes,
  "holographic": holographicRecipes,
  "generative-art": generativeArtRecipes,
  "anti-design": antiDesignRecipes,
  "vhs-aesthetic": vhsAestheticRecipes,
  "scandinavian": scandinavianRecipes,
  "cel-shading": celShadingRecipes,
  "cinematic-video-hero": cinematicVideoHeroRecipes,
  "wabi-sabi": wabiSabiRecipes,
  // New styles - Batch 13
  "linear-style": linearStyleRecipes,
  "dopamine-design": dopamineDesignRecipes,
  // New styles - Batch 15 (Scenario Gap Fill)
  "shopify-clean": shopifyCleanRecipes,
  "luxury-retail": luxuryRetailRecipes,
  "fresh-market": freshMarketRecipes,
  "data-dense": dataDenseRecipes,
  "oversized-typography": oversizedTypographyRecipes,
  "developer-terminal": developerTerminalRecipes,
  "horizontal-gallery": horizontalGalleryRecipes,
  "latex-paper": latexPaperRecipes,
  "distill-style": distillStyleRecipes,
  "studio-bold": studioBoldRecipes,
  "gallery-dark": galleryDarkRecipes,
  "warm-organic": warmOrganicRecipes,
  "launch-keynote": launchKeynoteRecipes,
  "luxe-lookbook": luxeLookbookRecipes,
  "shader-gradient": shaderGradientRecipes,
  "pastel-ui": pastelUiRecipes,
  "mobile-editorial": mobileEditorialRecipes,
  "soft-utility": softUtilityRecipes,
  "quantized-line-field": quantizedLineFieldRecipes,
  "diffraction-foil": diffractionFoilRecipes,
  "e-ink": eInkRecipes,
  "cyanotype-atlas": cyanotypeAtlasRecipes,
  "transit-wayfinding": transitWayfindingRecipes,
  "record-sleeve": recordSleeveRecipes,
  "crate-stencil": crateStencilRecipes,
  "marbled-paper": marbledPaperRecipes,
  "woven-label": wovenLabelRecipes,
};

/**
 * Get all recipes for a style
 */
export function getStyleRecipes(styleSlug: string): StyleRecipes | undefined {
  return recipeRegistry[styleSlug];
}

/**
 * Get a specific recipe for a style
 */
export function getRecipe(
  styleSlug: string,
  recipeId: string
): ComponentRecipe | undefined {
  const styleRecipes = recipeRegistry[styleSlug];
  if (!styleRecipes) return undefined;
  return styleRecipes.recipes[recipeId];
}

/**
 * Get all recipe IDs for a style
 */
export function getRecipeIds(styleSlug: string): string[] {
  const styleRecipes = recipeRegistry[styleSlug];
  if (!styleRecipes) return [];
  return Object.keys(styleRecipes.recipes);
}

/**
 * Get all styles that have recipes
 */
export function getStylesWithRecipes(): string[] {
  return Object.keys(recipeRegistry);
}

/**
 * Check if a style has recipes
 */
export function hasRecipes(styleSlug: string): boolean {
  return styleSlug in recipeRegistry;
}

/**
 * Register recipes for a style (for runtime extension)
 */
export function registerRecipes(recipes: StyleRecipes): void {
  recipeRegistry[recipes.styleSlug] = recipes;
}

// Style Tokens Registry Data
// Maps style slugs to their token definitions

import type { StyleTokens } from "./tokens";
import { neoBrutalistTokens } from "./neo-brutalist-tokens";
import { editorialTokens } from "./editorial-tokens";
import { neumorphismTokens } from "./neumorphism-tokens";
import { glassmorphismTokens } from "./glassmorphism-tokens";
import { bentoGridTokens } from "./bento-grid-tokens";
// New style tokens
import { corporateCleanTokens } from "./corporate-clean-tokens";
import { cyberpunkNeonTokens } from "./cyberpunk-neon-tokens";
import { darkModeTokens } from "./dark-mode-tokens";
import { softUITokens } from "./soft-ui-tokens";
import { modernGradientTokens } from "./modern-gradient-tokens";
import { naturalOrganicTokens } from "./natural-organic-tokens";
// New visual style tokens
import { claymorphismTokens } from "./claymorphism-tokens";
import { notionStyleTokens } from "./notion-style-tokens";
import { stripeStyleTokens } from "./stripe-style-tokens";
import { appleStyleTokens } from "./apple-style-tokens";
import { pixelArtTokens } from "./pixel-art-tokens";
// Batch 1 visual style tokens
import { vaporwaveTokens } from "./vaporwave-tokens";
import { y2kTokens } from "./y2k-tokens";
import { memphisTokens } from "./memphis-tokens";
import { artDecoTokens } from "./art-deco-tokens";
import { bauhausTokens } from "./bauhaus-tokens";
// Batch 2 visual style tokens
import { skeuomorphismTokens } from "./skeuomorphism-tokens";
import { swissStyleTokens } from "./swiss-style-tokens";
import { ghibliStyleTokens } from "./ghibli-style-tokens";
import { materialDesignTokens } from "./material-design-tokens";
import { fluentDesignTokens } from "./fluent-design-tokens";
// Batch 3 visual style tokens
import { comicStyleTokens } from "./comic-style-tokens";
import { sketchStyleTokens } from "./sketch-style-tokens";
import { watercolorStyleTokens } from "./watercolor-style-tokens";
import { synthwaveTokens } from "./synthwave-tokens";
// Layout style tokens
import { masonryFlowTokens } from "./masonry-flow-tokens";
import { splitScreenTokens } from "./split-screen-tokens";
import { fullPageScrollTokens } from "./full-page-scroll-tokens";
import { timelineVerticalTokens } from "./timeline-vertical-tokens";
import { cardStackTokens } from "./card-stack-tokens";
import { sidebarFixedTokens } from "./sidebar-fixed-tokens";
import { magazineGridTokens } from "./magazine-grid-tokens";
import { heroFullscreenTokens } from "./hero-fullscreen-tokens";
import { fPatternLayoutTokens } from "./f-pattern-layout-tokens";
import { zPatternLayoutTokens } from "./z-pattern-layout-tokens";
import { holyGrailLayoutTokens } from "./holy-grail-layout-tokens";
import { dashboardLayoutTokens } from "./dashboard-layout-tokens";
// Dedicated tokens for variant styles
import { geometricBoldTokens } from "./geometric-bold-tokens";
import { minimalistFlatTokens } from "./minimalist-flat-tokens";
import { neoBrutalistPlayfulTokens } from "./neo-brutalist-playful-tokens";
import { neoBrutalistSoftTokens } from "./neo-brutalist-soft-tokens";
import { retroVintageTokens } from "./retro-vintage-tokens";
// New styles - Batch 4
import { artNouveauTokens } from "./art-nouveau-tokens";
import { surrealismTokens } from "./surrealism-tokens";
import { ukiyoEDigitalTokens } from "./ukiyo-e-digital-tokens";
import { gothicTokens } from "./gothic-tokens";
import { outrunTokens } from "./outrun-tokens";
import { darkAcademiaTokens } from "./dark-academia-tokens";
import { cottagecoreTokens } from "./cottagecore-tokens";
import { risographTokens } from "./risograph-tokens";
import { mechaTokens } from "./mecha-tokens";
import { gothicLolitaTokens } from "./gothic-lolita-tokens";
import { cyberChineseTokens } from "./cyber-chinese-tokens";
// New styles - Batch 5
import { acidGraphicsTokens } from "./acid-graphics-tokens";
import { handDrawnDoodleTokens } from "./hand-drawn-doodle-tokens";
import { swissPosterTokens } from "./swiss-poster-tokens";
import { watercolorArtTokens } from "./watercolor-art-tokens";
import { impressionistOilTokens } from "./impressionist-oil-tokens";
import { immersivePhotoTokens } from "./immersive-photo-tokens";
import { collageArtTokens } from "./collage-art-tokens";
import { glitchArtTokens } from "./glitch-art-tokens";
import { visualNovelTokens } from "./visual-novel-tokens";
import { shoujoMangaTokens } from "./shoujo-manga-tokens";
import { cyberAnimeTokens } from "./cyber-anime-tokens";
import { pixelAnimeTokens } from "./pixel-anime-tokens";
import { japaneseFreshTokens } from "./japanese-fresh-tokens";
import { neonSamuraiTokens } from "./neon-samurai-tokens";
import { magicCircleTokens } from "./magic-circle-tokens";
import { cyberWafuuTokens } from "./cyber-wafuu-tokens";
// New styles - Batch 6
import { steampunkTokens } from "./steampunk-tokens";
import { popArtTokens } from "./pop-art-tokens";
import { solarpunkTokens } from "./solarpunk-tokens";
import { jrpgTokens } from "./jrpg-tokens";
import { asymmetricGridTokens } from "./asymmetric-grid-tokens";
import { parallaxSectionsTokens } from "./parallax-sections-tokens";
import { particleTokens } from "./particle-tokens";
import { parallaxEditorialTokens } from "./parallax-editorial-tokens";
// Batch 7-11 style tokens
import { warmDashboardTokens } from "./warm-dashboard-tokens";
import { neonGradientTokens } from "./neon-gradient-tokens";
import { liquidGlassTokens } from "./liquid-glass-tokens";
import { sciFiHudTokens } from "./sci-fi-hud-tokens";
import { scrollytellingTokens } from "./scrollytelling-tokens";
import { kawaiiMinimalTokens } from "./kawaii-minimal-tokens";
import { kineticConstructivismTokens } from "./kinetic-constructivism-tokens";
import { broadcastGlitchTokens } from "./broadcast-glitch-tokens";
import { kineticTypographyTokens } from "./kinetic-typography-tokens";
import { filmNoirTokens } from "./film-noir-tokens";
import { arcadeCrtTokens } from "./arcade-crt-tokens";
import { frutigerAeroTokens } from "./frutiger-aero-tokens";
import { holographicTokens } from "./holographic-tokens";
import { generativeArtTokens } from "./generative-art-tokens";
import { antiDesignTokens } from "./anti-design-tokens";
import { brutalistWebTokens } from "./brutalist-web-tokens";
import { vhsAestheticTokens } from "./vhs-aesthetic-tokens";
// Style-optimization batch tokens
import { scandinavianTokens } from "./scandinavian-tokens";
import { celShadingTokens } from "./cel-shading-tokens";
import { cinematicVideoHeroTokens } from "./cinematic-video-hero-tokens";
import { wabiSabiTokens } from "./wabi-sabi-tokens";
// New styles - Batch 12
import { inkWashTokens } from "./ink-wash-tokens";
import { monochromeTokens } from "./monochrome-tokens";
import { zenGardenTokens } from "./zen-garden-tokens";
import { terracottaTokens } from "./terracotta-tokens";
// New styles - Batch 13
import { midCenturyModernTokens } from "./mid-century-modern-tokens";
import { constructivismTokens } from "./constructivism-tokens";
import { opArtTokens } from "./op-art-tokens";
import { islamicGeometricTokens } from "./islamic-geometric-tokens";
import { indianFestiveTokens } from "./indian-festive-tokens";
import { africanTextileTokens } from "./african-textile-tokens";
import { koreanMinimalTokens } from "./korean-minimal-tokens";
import { pastelGothTokens } from "./pastel-goth-tokens";
import { maximalismTokens } from "./maximalism-tokens";
import { medievalManuscriptTokens } from "./medieval-manuscript-tokens";
import { graffitiStreetTokens } from "./graffiti-street-tokens";
import { marbleLuxuryTokens } from "./marble-luxury-tokens";
import { victorianBotanicalTokens } from "./victorian-botanical-tokens";
import { cubismTokens } from "./cubism-tokens";
import { tropicalParadiseTokens } from "./tropical-paradise-tokens";
import { githubStyleTokens } from "./github-style-tokens";
import { witchcoreTokens } from "./witchcore-tokens";
import { neonTokyoTokens } from "./neon-tokyo-tokens";
import { paperCraftTokens } from "./paper-craft-tokens";
import { blueprintTokens } from "./blueprint-tokens";
import { dopamineDesignTokens } from "./dopamine-design-tokens";
import { linearStyleTokens } from "./linear-style-tokens";
import { macosVibrancyTokens } from "./macos-vibrancy-tokens";
import { dataDenseTokens } from "./data-dense-tokens";
import { freshMarketTokens } from "./fresh-market-tokens";
import { luxuryRetailTokens } from "./luxury-retail-tokens";
import { shopifyCleanTokens } from "./shopify-clean-tokens";
import { oversizedTypographyTokens } from "./oversized-typography-tokens";
import { developerTerminalTokens } from "./developer-terminal-tokens";
import { horizontalGalleryTokens } from "./horizontal-gallery-tokens";
import { latexPaperTokens } from "./latex-paper-tokens";
import { distillStyleTokens } from "./distill-style-tokens";
import { studioBoldTokens } from "./studio-bold-tokens";
import { galleryDarkTokens } from "./gallery-dark-tokens";
import { warmOrganicTokens } from "./warm-organic-tokens";
import { launchKeynoteTokens } from "./launch-keynote-tokens";
import { luxeLookbookTokens } from "./luxe-lookbook-tokens";
import { shaderGradientTokens } from "./shader-gradient-tokens";
import { pastelUiTokens } from "./pastel-ui-tokens";
import { mobileEditorialTokens } from "./mobile-editorial-tokens";
import { softUtilityTokens } from "./soft-utility-tokens";
import { quantizedLineFieldTokens } from "./quantized-line-field-tokens";
import { diffractionFoilTokens } from "./diffraction-foil-tokens";
import { eInkTokens } from "./e-ink-tokens";
import { cyanotypeAtlasTokens } from "./cyanotype-atlas-tokens";
import { transitWayfindingTokens } from "./transit-wayfinding-tokens";
import { recordSleeveTokens } from "./record-sleeve-tokens";
import { crateStencilTokens } from "./crate-stencil-tokens";
import { marbledPaperTokens } from "./marbled-paper-tokens";
import { wovenLabelTokens } from "./woven-label-tokens";




// Registry of all style tokens
export const styleTokensRegistry: Record<string, StyleTokens> = {
  "neo-brutalist": neoBrutalistTokens,
  "neo-brutalist-soft": neoBrutalistSoftTokens,
  "neo-brutalist-playful": neoBrutalistPlayfulTokens,
  "editorial": editorialTokens,
  "neumorphism": neumorphismTokens,
  "glassmorphism": glassmorphismTokens,
  "bento-grid": bentoGridTokens,
  // New styles
  "corporate-clean": corporateCleanTokens,
  "minimalist-flat": minimalistFlatTokens,
  "soft-ui": softUITokens,
  "cyberpunk-neon": cyberpunkNeonTokens,
  "natural-organic": naturalOrganicTokens,
  "modern-gradient": modernGradientTokens,
  "retro-vintage": retroVintageTokens,
  "dark-mode": darkModeTokens,
  "geometric-bold": geometricBoldTokens,
  // New visual styles
  "claymorphism": claymorphismTokens,
  "notion-style": notionStyleTokens,
  "stripe-style": stripeStyleTokens,
  "apple-style": appleStyleTokens,
  "pixel-art": pixelArtTokens,
  // Batch 1 visual style tokens
  "vaporwave": vaporwaveTokens,
  "y2k": y2kTokens,
  "memphis": memphisTokens,
  "art-deco": artDecoTokens,
  "bauhaus": bauhausTokens,
  // Batch 2 visual style tokens
  "skeuomorphism": skeuomorphismTokens,
  "swiss-style": swissStyleTokens,
  "ghibli-style": ghibliStyleTokens,
  "material-design": materialDesignTokens,
  "fluent-design": fluentDesignTokens,
  // Batch 3 visual style tokens
  "comic-style": comicStyleTokens,
  "sketch-style": sketchStyleTokens,
  "watercolor-style": watercolorStyleTokens,
  "synthwave": synthwaveTokens,
  // Layout style tokens
  "masonry-flow": masonryFlowTokens,
  "split-screen": splitScreenTokens,
  "full-page-scroll": fullPageScrollTokens,
  "timeline-vertical": timelineVerticalTokens,
  "card-stack": cardStackTokens,
  "sidebar-fixed": sidebarFixedTokens,
  "magazine-grid": magazineGridTokens,
  "hero-fullscreen": heroFullscreenTokens,
  "f-pattern-layout": fPatternLayoutTokens,
  "z-pattern-layout": zPatternLayoutTokens,
  "holy-grail-layout": holyGrailLayoutTokens,
  "dashboard-layout": dashboardLayoutTokens,
  // New styles - Batch 4
  "art-nouveau": artNouveauTokens,
  "surrealism": surrealismTokens,
  "ukiyo-e-digital": ukiyoEDigitalTokens,
  "gothic": gothicTokens,
  "outrun": outrunTokens,
  "dark-academia": darkAcademiaTokens,
  "cottagecore": cottagecoreTokens,
  "risograph": risographTokens,
  "mecha": mechaTokens,
  "gothic-lolita": gothicLolitaTokens,
  "cyber-chinese": cyberChineseTokens,
  // New styles - Batch 5
  "acid-graphics": acidGraphicsTokens,
  "hand-drawn-doodle": handDrawnDoodleTokens,
  "swiss-poster": swissPosterTokens,
  "watercolor-art": watercolorArtTokens,
  "impressionist-oil": impressionistOilTokens,
  "immersive-photo": immersivePhotoTokens,
  "collage-art": collageArtTokens,
  "glitch-art": glitchArtTokens,
  "visual-novel": visualNovelTokens,
  "shoujo-manga": shoujoMangaTokens,
  "cyber-anime": cyberAnimeTokens,
  "pixel-anime": pixelAnimeTokens,
  "japanese-fresh": japaneseFreshTokens,
  "neon-samurai": neonSamuraiTokens,
  "magic-circle": magicCircleTokens,
  "cyber-wafuu": cyberWafuuTokens,
  // New styles - Batch 6
  "steampunk": steampunkTokens,
  "pop-art": popArtTokens,
  "solarpunk": solarpunkTokens,
  "jrpg": jrpgTokens,
  "asymmetric-grid": asymmetricGridTokens,
  "parallax-sections": parallaxSectionsTokens,
  // Particle System
  "particle": particleTokens,
  "parallax-editorial": parallaxEditorialTokens,
  // Batch 7-11
  "warm-dashboard": warmDashboardTokens,
  "neon-gradient": neonGradientTokens,
  "liquid-glass": liquidGlassTokens,
  "sci-fi-hud": sciFiHudTokens,
  "scrollytelling": scrollytellingTokens,
  "kawaii-minimal": kawaiiMinimalTokens,
  "kinetic-constructivism": kineticConstructivismTokens,
  "broadcast-glitch": broadcastGlitchTokens,
  "kinetic-typography": kineticTypographyTokens,
  "film-noir": filmNoirTokens,
  "arcade-crt": arcadeCrtTokens,
  "frutiger-aero": frutigerAeroTokens,
  "holographic": holographicTokens,
  "generative-art": generativeArtTokens,
  "anti-design": antiDesignTokens,
  "brutalist-web": brutalistWebTokens,
  "vhs-aesthetic": vhsAestheticTokens,
  // Style-optimization
  "scandinavian": scandinavianTokens,
  "cel-shading": celShadingTokens,
  "cinematic-video-hero": cinematicVideoHeroTokens,
  "wabi-sabi": wabiSabiTokens,
  // New styles - Batch 12
  "ink-wash": inkWashTokens,
  "monochrome": monochromeTokens,
  "zen-garden": zenGardenTokens,
  "terracotta": terracottaTokens,
  // New styles - Batch 13
  "mid-century-modern": midCenturyModernTokens,
  "constructivism": constructivismTokens,
  "op-art": opArtTokens,
  "islamic-geometric": islamicGeometricTokens,
  "indian-festive": indianFestiveTokens,
  "african-textile": africanTextileTokens,
  "korean-minimal": koreanMinimalTokens,
  "pastel-goth": pastelGothTokens,
  "maximalism": maximalismTokens,
  "medieval-manuscript": medievalManuscriptTokens,
  "graffiti-street": graffitiStreetTokens,
  "marble-luxury": marbleLuxuryTokens,
  "victorian-botanical": victorianBotanicalTokens,
  "cubism": cubismTokens,
  "tropical-paradise": tropicalParadiseTokens,
  "github-style": githubStyleTokens,
  "witchcore": witchcoreTokens,
  "neon-tokyo": neonTokyoTokens,
  "paper-craft": paperCraftTokens,
  "blueprint": blueprintTokens,
  "dopamine-design": dopamineDesignTokens,
  "linear-style": linearStyleTokens,
  "macos-vibrancy": macosVibrancyTokens,
  "data-dense": dataDenseTokens,
  "fresh-market": freshMarketTokens,
  "luxury-retail": luxuryRetailTokens,
  "shopify-clean": shopifyCleanTokens,
  "oversized-typography": oversizedTypographyTokens,
  "developer-terminal": developerTerminalTokens,
  "horizontal-gallery": horizontalGalleryTokens,
  "latex-paper": latexPaperTokens,
  "distill-style": distillStyleTokens,
  "studio-bold": studioBoldTokens,
  "gallery-dark": galleryDarkTokens,
  "warm-organic": warmOrganicTokens,
  "launch-keynote": launchKeynoteTokens,
  "luxe-lookbook": luxeLookbookTokens,
  "shader-gradient": shaderGradientTokens,
  "pastel-ui": pastelUiTokens,
  "mobile-editorial": mobileEditorialTokens,
  "soft-utility": softUtilityTokens,
  "quantized-line-field": quantizedLineFieldTokens,
  "diffraction-foil": diffractionFoilTokens,
  "e-ink": eInkTokens,
  "cyanotype-atlas": cyanotypeAtlasTokens,
  "transit-wayfinding": transitWayfindingTokens,
  "record-sleeve": recordSleeveTokens,
  "crate-stencil": crateStencilTokens,
  "marbled-paper": marbledPaperTokens,
  "woven-label": wovenLabelTokens,
};

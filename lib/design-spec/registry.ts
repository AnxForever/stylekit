import type { DesignSpec } from "./types";
import { appleStyleSpec } from "./samples/apple-style";
import { acidGraphicsSpec } from "./samples/acid-graphics";
import { africanTextileSpec } from "./samples/african-textile";
import { antiDesignSpec } from "./samples/anti-design";
import { arcadeCrtSpec } from "./samples/arcade-crt";
import { asymmetricGridSpec } from "./samples/asymmetric-grid";
import { artDecoSpec } from "./samples/art-deco";
import { artNouveauSpec } from "./samples/art-nouveau";
import { bauhausSpec } from "./samples/bauhaus";
import { bentoGridSpec } from "./samples/bento-grid";
import { comicStyleSpec } from "./samples/comic-style";
import { cardStackSpec } from "./samples/card-stack";
import { celShadingSpec } from "./samples/cel-shading";
import { cinematicVideoHeroSpec } from "./samples/cinematic-video-hero";
import { blueprintSpec } from "./samples/blueprint";
import { broadcastGlitchSpec } from "./samples/broadcast-glitch";
import { brutalistWebSpec } from "./samples/brutalist-web";
import { claymorphismSpec } from "./samples/claymorphism";
import { constructivismSpec } from "./samples/constructivism";
import { corporateCleanSpec } from "./samples/corporate-clean";
import { cottagecoreSpec } from "./samples/cottagecore";
import { collageArtSpec } from "./samples/collage-art";
import { dashboardLayoutSpec } from "./samples/dashboard-layout";
import { darkAcademiaSpec } from "./samples/dark-academia";
import { developerTerminalSpec } from "./samples/developer-terminal";
import { distillStyleSpec } from "./samples/distill-style";
import { diffractionFoilSpec } from "./samples/diffraction-foil";
import { eInkSpec } from "./samples/e-ink";
import { cyanotypeAtlasSpec } from "./samples/cyanotype-atlas";
import { transitWayfindingSpec } from "./samples/transit-wayfinding";
import { recordSleeveSpec } from "./samples/record-sleeve";
import { crateStencilSpec } from "./samples/crate-stencil";
import { marbledPaperSpec } from "./samples/marbled-paper";
import { wovenLabelSpec } from "./samples/woven-label";
import { dopamineDesignSpec } from "./samples/dopamine-design";
import { darkModeSpec } from "./samples/dark-mode";
import { cyberAnimeSpec } from "./samples/cyber-anime";
import { cubismSpec } from "./samples/cubism";
import { cyberChineseSpec } from "./samples/cyber-chinese";
import { cyberWafuuSpec } from "./samples/cyber-wafuu";
import { cyberpunkNeonSpec } from "./samples/cyberpunk-neon";
import { dataDenseSpec } from "./samples/data-dense";
import { editorialSpec } from "./samples/editorial";
import { fPatternLayoutSpec } from "./samples/f-pattern-layout";
import { filmNoirSpec } from "./samples/film-noir";
import { fluentDesignSpec } from "./samples/fluent-design";
import { fullPageScrollSpec } from "./samples/full-page-scroll";
import { galleryDarkSpec } from "./samples/gallery-dark";
import { generativeArtSpec } from "./samples/generative-art";
import { geometricBoldSpec } from "./samples/geometric-bold";
import { freshMarketSpec } from "./samples/fresh-market";
import { frutigerAeroSpec } from "./samples/frutiger-aero";
import { ghibliStyleSpec } from "./samples/ghibli-style";
import { githubStyleSpec } from "./samples/github-style";
import { glitchArtSpec } from "./samples/glitch-art";
import { glassmorphismSpec } from "./samples/glassmorphism";
import { graffitiStreetSpec } from "./samples/graffiti-street";
import { gothicLolitaSpec } from "./samples/gothic-lolita";
import { gothicSpec } from "./samples/gothic";
import { handDrawnDoodleSpec } from "./samples/hand-drawn-doodle";
import { heroFullscreenSpec } from "./samples/hero-fullscreen";
import { holyGrailLayoutSpec } from "./samples/holy-grail-layout";
import { linearStyleSpec } from "./samples/linear-style";
import { horizontalGallerySpec } from "./samples/horizontal-gallery";
import { immersivePhotoSpec } from "./samples/immersive-photo";
import { indianFestiveSpec } from "./samples/indian-festive";
import { islamicGeometricSpec } from "./samples/islamic-geometric";
import { impressionistOilSpec } from "./samples/impressionist-oil";
import { inkWashSpec } from "./samples/ink-wash";
import { japaneseFreshSpec } from "./samples/japanese-fresh";
import { kawaiiMinimalSpec } from "./samples/kawaii-minimal";
import { kineticConstructivismSpec } from "./samples/kinetic-constructivism";
import { kineticTypographySpec } from "./samples/kinetic-typography";
import { magicCircleSpec } from "./samples/magic-circle";
import { koreanMinimalSpec } from "./samples/korean-minimal";
import { launchKeynoteSpec } from "./samples/launch-keynote";
import { latexPaperSpec } from "./samples/latex-paper";
import { liquidGlassSpec } from "./samples/liquid-glass";
import { luxuryRetailSpec } from "./samples/luxury-retail";
import { luxeLookbookSpec } from "./samples/luxe-lookbook";
import { macosVibrancySpec } from "./samples/macos-vibrancy";
import { magazineGridSpec } from "./samples/magazine-grid";
import { masonryFlowSpec } from "./samples/masonry-flow";
import { materialDesignSpec } from "./samples/material-design";
import { medievalManuscriptSpec } from "./samples/medieval-manuscript";
import { memphisSpec } from "./samples/memphis";
import { jrpgSpec } from "./samples/jrpg";
import { midCenturyModernSpec } from "./samples/mid-century-modern";
import { minimalistFlatSpec } from "./samples/minimalist-flat";
import { mobileEditorialSpec } from "./samples/mobile-editorial";
import { modernGradientSpec } from "./samples/modern-gradient";
import { monochromeSpec } from "./samples/monochrome";
import { naturalOrganicSpec } from "./samples/natural-organic";
import { neoBrutalistPlayfulSpec } from "./samples/neo-brutalist-playful";
import { maximalismSpec } from "./samples/maximalism";
import { neoBrutalistSoftSpec } from "./samples/neo-brutalist-soft";
import { marbleLuxurySpec } from "./samples/marble-luxury";
import { neonGradientSpec } from "./samples/neon-gradient";
import { neonSamuraiSpec } from "./samples/neon-samurai";
import { neonTokyoSpec } from "./samples/neon-tokyo";
import { neoBrutalistSpec } from "./samples/neo-brutalist";
import { neumorphismSpec } from "./samples/neumorphism";
import { notionStyleSpec } from "./samples/notion-style";
import { opArtSpec } from "./samples/op-art";
import { outrunSpec } from "./samples/outrun";
import { holographicSpec } from "./samples/holographic";
import { mechaSpec } from "./samples/mecha";
import { oversizedTypographySpec } from "./samples/oversized-typography";
import { parallaxEditorialSpec } from "./samples/parallax-editorial";
import { paperCraftSpec } from "./samples/paper-craft";
import { particleSpec } from "./samples/particle";
import { parallaxSectionsSpec } from "./samples/parallax-sections";
import { pastelUiSpec } from "./samples/pastel-ui";
import { pastelGothSpec } from "./samples/pastel-goth";
import { pixelAnimeSpec } from "./samples/pixel-anime";
import { popArtSpec } from "./samples/pop-art";
import { quantizedLineFieldSpec } from "./samples/quantized-line-field";
import { retroVintageSpec } from "./samples/retro-vintage";
import { risographSpec } from "./samples/risograph";
import { pixelArtSpec } from "./samples/pixel-art";
import { scandinavianSpec } from "./samples/scandinavian";
import { scrollytellingSpec } from "./samples/scrollytelling";
import { sciFiHudSpec } from "./samples/sci-fi-hud";
import { shaderGradientSpec } from "./samples/shader-gradient";
import { shoujoMangaSpec } from "./samples/shoujo-manga";
import { shopifyCleanSpec } from "./samples/shopify-clean";
import { sidebarFixedSpec } from "./samples/sidebar-fixed";
import { skeuomorphismSpec } from "./samples/skeuomorphism";
import { sketchStyleSpec } from "./samples/sketch-style";
import { softUiSpec } from "./samples/soft-ui";
import { softUtilitySpec } from "./samples/soft-utility";
import { solarpunkSpec } from "./samples/solarpunk";
import { splitScreenSpec } from "./samples/split-screen";
import { steampunkSpec } from "./samples/steampunk";
import { stripeStyleSpec } from "./samples/stripe-style";
import { studioBoldSpec } from "./samples/studio-bold";
import { surrealismSpec } from "./samples/surrealism";
import { swissPosterSpec } from "./samples/swiss-poster";
import { synthwaveSpec } from "./samples/synthwave";
import { swissStyleSpec } from "./samples/swiss-style";
import { terracottaSpec } from "./samples/terracotta";
import { timelineVerticalSpec } from "./samples/timeline-vertical";
import { warmDashboardSpec } from "./samples/warm-dashboard";
import { witchcoreSpec } from "./samples/witchcore";
import { warmOrganicSpec } from "./samples/warm-organic";
import { visualNovelSpec } from "./samples/visual-novel";
import { ukiyoEDigitalSpec } from "./samples/ukiyo-e-digital";
import { tropicalParadiseSpec } from "./samples/tropical-paradise";
import { vaporwaveSpec } from "./samples/vaporwave";
import { vhsAestheticSpec } from "./samples/vhs-aesthetic";
import { victorianBotanicalSpec } from "./samples/victorian-botanical";
import { wabiSabiSpec } from "./samples/wabi-sabi";
import { watercolorArtSpec } from "./samples/watercolor-art";
import { watercolorStyleSpec } from "./samples/watercolor-style";
import { y2kSpec } from "./samples/y2k";
import { zPatternLayoutSpec } from "./samples/z-pattern-layout";
import { zenGardenSpec } from "./samples/zen-garden";

/**
 * Specs that have been backfilled by hand.
 *
 * Ordered by traffic, not alphabetically: these are the style detail and
 * showcase pages that carry most of the site's pageviews, so the DESIGN.md
 * section is live on the pages people actually open.
 */
const SPECS: readonly DesignSpec[] = [
  corporateCleanSpec,
  neumorphismSpec,
  glassmorphismSpec,
  editorialSpec,
  softUiSpec,
  macosVibrancySpec,
  neoBrutalistSpec,
  bentoGridSpec,
  notionStyleSpec,
  minimalistFlatSpec,
  appleStyleSpec,
  naturalOrganicSpec,
  sidebarFixedSpec,
  dashboardLayoutSpec,
  stripeStyleSpec,
  swissStyleSpec,
  modernGradientSpec,
  fluentDesignSpec,
  claymorphismSpec,
  darkModeSpec,
  ghibliStyleSpec,
  watercolorStyleSpec,
  masonryFlowSpec,
  liquidGlassSpec,
  heroFullscreenSpec,
  cardStackSpec,
  dataDenseSpec,
  parallaxSectionsSpec,
  holyGrailLayoutSpec,
  geometricBoldSpec,
  pixelArtSpec,
  comicStyleSpec,
  linearStyleSpec,
  quantizedLineFieldSpec,
  bauhausSpec,
  retroVintageSpec,
  sketchStyleSpec,
  cyberpunkNeonSpec,
  handDrawnDoodleSpec,
  softUtilitySpec,
  skeuomorphismSpec,
  y2kSpec,
  neoBrutalistPlayfulSpec,
  fPatternLayoutSpec,
  frutigerAeroSpec,
  scandinavianSpec,
  warmDashboardSpec,
  japaneseFreshSpec,
  memphisSpec,
  immersivePhotoSpec,
  timelineVerticalSpec,
  zPatternLayoutSpec,
  visualNovelSpec,
  materialDesignSpec,
  sciFiHudSpec,
  celShadingSpec,
  neoBrutalistSoftSpec,
  koreanMinimalSpec,
  launchKeynoteSpec,
  solarpunkSpec,
  fullPageScrollSpec,
  shopifyCleanSpec,
  githubStyleSpec,
  shaderGradientSpec,
  cinematicVideoHeroSpec,
  splitScreenSpec,
  magazineGridSpec,
  artDecoSpec,
  vaporwaveSpec,
  developerTerminalSpec,
  distillStyleSpec,
  shoujoMangaSpec,
  darkAcademiaSpec,
  surrealismSpec,
  artNouveauSpec,
  kawaiiMinimalSpec,
  monochromeSpec,
  pixelAnimeSpec,
  inkWashSpec,
  parallaxEditorialSpec,
  mechaSpec,
  holographicSpec,
  diffractionFoilSpec,
  particleSpec,
  swissPosterSpec,
  wabiSabiSpec,
  brutalistWebSpec,
  latexPaperSpec,
  dopamineDesignSpec,
  collageArtSpec,
  scrollytellingSpec,
  watercolorArtSpec,
  cyberAnimeSpec,
  cottagecoreSpec,
  mobileEditorialSpec,
  blueprintSpec,
  luxeLookbookSpec,
  risographSpec,
  ukiyoEDigitalSpec,
  cyberChineseSpec,
  outrunSpec,
  studioBoldSpec,
  horizontalGallerySpec,
  zenGardenSpec,
  constructivismSpec,
  kineticTypographySpec,
  glitchArtSpec,
  galleryDarkSpec,
  antiDesignSpec,
  pastelUiSpec,
  gothicSpec,
  acidGraphicsSpec,
  asymmetricGridSpec,
  synthwaveSpec,
  popArtSpec,
  arcadeCrtSpec,
  oversizedTypographySpec,
  jrpgSpec,
  warmOrganicSpec,
  filmNoirSpec,
  midCenturyModernSpec,
  paperCraftSpec,
  opArtSpec,
  steampunkSpec,
  freshMarketSpec,
  gothicLolitaSpec,
  magicCircleSpec,
  impressionistOilSpec,
  kineticConstructivismSpec,
  islamicGeometricSpec,
  cubismSpec,
  cyberWafuuSpec,
  medievalManuscriptSpec,
  maximalismSpec,
  broadcastGlitchSpec,
  generativeArtSpec,
  neonGradientSpec,
  witchcoreSpec,
  marbleLuxurySpec,
  neonSamuraiSpec,
  terracottaSpec,
  victorianBotanicalSpec,
  tropicalParadiseSpec,
  neonTokyoSpec,
  luxuryRetailSpec,
  africanTextileSpec,
  graffitiStreetSpec,
  indianFestiveSpec,
  pastelGothSpec,
  vhsAestheticSpec,
  eInkSpec,
  cyanotypeAtlasSpec,
  transitWayfindingSpec,
  recordSleeveSpec,
  crateStencilSpec,
  marbledPaperSpec,
  wovenLabelSpec,
];

const BY_SLUG = new Map(SPECS.map((spec) => [spec.slug, spec]));

export function listDesignSpecs(): readonly DesignSpec[] {
  return SPECS;
}

export function getDesignSpec(slug: string): DesignSpec | null {
  return BY_SLUG.get(slug) ?? null;
}

export function hasDesignSpec(slug: string): boolean {
  return BY_SLUG.has(slug);
}

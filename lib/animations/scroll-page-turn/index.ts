/**
 * scroll-page-turn — directory-based animation (Phase 1 pilot)
 *
 * New format: real hook + preview that imports it.
 * The Animation object still carries codeSnippets for backward compat
 * with the detail page's code tabs.
 */

export { useScrollPageTurn } from "./use-scroll-page-turn";
export type { UseScrollPageTurnOptions, PageTurnState } from "./use-scroll-page-turn";
export { scrollPageTurnMeta } from "./meta";
export { ScrollPageTurnPreview } from "./preview";
export { scrollPageTurn } from "./definition";

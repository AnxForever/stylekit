import SiteDocument, { generateSiteMetadata } from "@/components/layout/site-document";
export { viewport } from "@/components/layout/site-document";
import type { ReactNode } from "react";
import { ShowcaseGalleryNav } from "@/components/showcase/showcase-gallery-nav";
import { getShowcaseSequence } from "@/lib/styles/meta";

const sequence = getShowcaseSequence();

export default function StylesLayout({ children }: { children: ReactNode }) {
  return (
    <SiteDocument>
      {children}
      <ShowcaseGalleryNav sequence={sequence} />
    </SiteDocument>
  );
}

export { generateSiteMetadata as generateMetadata };

import type { ReactNode } from "react";
import SiteDocument, { generateSiteMetadata } from "@/components/layout/site-document";

export { viewport } from "@/components/layout/site-document";

export default function LayoutsLayout({ children }: { children: ReactNode }) {
  return <SiteDocument>{children}</SiteDocument>;
}

export { generateSiteMetadata as generateMetadata };

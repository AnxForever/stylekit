import type { Metadata } from "next";
import { StyleAdvisorStandalone } from "@/components/bailian/style-advisor-standalone";

export const metadata: Metadata = {
  title: "AI Style Advisor | StyleKit",
  description: "Match a verified StyleKit visual style from a natural-language brief.",
};

export default function StyleAdvisorPage() {
  return <StyleAdvisorStandalone locale="en" />;
}

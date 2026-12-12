import { Albert_Sans, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";

export const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

export const sans = Albert_Sans({ subsets: ["latin"] });

export const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"] });

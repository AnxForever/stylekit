import { IBM_Plex_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";

export const serif = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"] });
export const sans = Instrument_Sans({ subsets: ["latin"] });
export const mono = IBM_Plex_Mono({ weight: ["400", "500"], subsets: ["latin"] });

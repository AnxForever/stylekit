import { Archivo, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";

export const serif = Instrument_Serif({ weight: "400", subsets: ["latin"], style: ["normal", "italic"] });
export const mono = IBM_Plex_Mono({ weight: ["400", "500"], subsets: ["latin"] });
export const sans = Archivo({ subsets: ["latin"] });

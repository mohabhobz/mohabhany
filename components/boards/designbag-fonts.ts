/* Designbag type: Outfit (Latin), Alexandria (Arabic), JetBrains Mono for
   labels and code, Inter for the recreated Figma panels. Loaded here, not
   in the root layout, so only the Designbag study pays for them. */
import { Alexandria, Inter, JetBrains_Mono, Outfit } from "next/font/google";

const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], display: "swap", variable: "--font-db-outfit" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-db-mono" });
const arabic = Alexandria({ subsets: ["arabic", "latin"], weight: ["400", "500", "700"], display: "swap", variable: "--font-db-arabic" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--font-db-inter" });

export const dbFonts = `${outfit.variable} ${mono.variable} ${arabic.variable} ${inter.variable}`;

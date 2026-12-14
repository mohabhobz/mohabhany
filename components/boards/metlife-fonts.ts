/* MetLife eServices type: Inter for everything, Geist Mono for labels.
   Loaded here, not in the root layout, so only the MetLife study pays
   for them; the variables are set on the study's .ml wrapper. Arabic
   falls through to the site's IBM Plex Sans Arabic (--font-arabic). */
import { Geist_Mono, Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-ml-inter",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-ml-mono",
});

export const mlFonts = `${inter.variable} ${mono.variable}`;

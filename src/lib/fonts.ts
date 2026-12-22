import { Anek_Bangla, IBM_Plex_Mono, Inter } from "next/font/google";

export const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
});

/** Inter and Plex Mono have no taka sign or Bangla letters, so those glyphs fall through to this. */
export const anekBangla = Anek_Bangla({ subsets: ["bengali"], variable: "--font-anek-bangla" });

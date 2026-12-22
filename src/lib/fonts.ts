import { Anek_Bangla, Geist, Inter } from "next/font/google";

export const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

/** Geist and Inter have no taka sign or Bangla letters, so those glyphs fall through to this. */
export const anekBangla = Anek_Bangla({ subsets: ["bengali"], variable: "--font-anek-bangla" });

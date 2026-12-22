import { Anek_Bangla, Anek_Latin } from "next/font/google";

export const anekLatin = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek-latin",
});

export const anekBangla = Anek_Bangla({
  subsets: ["bengali"],
  axes: ["wdth"],
  variable: "--font-anek-bangla",
});

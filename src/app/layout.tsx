import type { Metadata, Viewport } from "next";
import { anekBangla, anekLatin } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Nirmol | Waste collection and recycling in Dhaka",
    template: "%s | Nirmol",
  },
  description:
    "Book a waste pickup for your home or business in Dhaka, pay for the actual weight, and see how much of it was recycled.",
};

export const viewport: Viewport = {
  themeColor: "#f6f8f7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anekLatin.variable} ${anekBangla.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}

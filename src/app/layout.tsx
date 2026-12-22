import type { Metadata, Viewport } from "next";
import { anekBangla, geist, inter } from "@/lib/fonts";
import { Toaster } from "sonner";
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
  themeColor: "#faf8f5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${inter.variable} ${anekBangla.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}
        <Toaster position="top-center" theme="light" richColors />
      </body>
    </html>
  );
}

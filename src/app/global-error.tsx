"use client";

import { anekBangla, geist, inter } from "@/lib/fonts";
import ErrorPage from "./error";
import "./globals.css";

/** Replaces the whole document when the root layout itself fails. */
export default function GlobalError(props: { error: unknown; retry: () => void }) {
  return (
    <html lang="en" className={`${geist.variable} ${inter.variable} ${anekBangla.variable} antialiased`}>
      <body>
        <title>Something went wrong | Nirmol</title>
        <ErrorPage {...props} />
      </body>
    </html>
  );
}

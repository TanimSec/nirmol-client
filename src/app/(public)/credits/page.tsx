import type { Metadata } from "next";
import Image from "next/image";
import { photoCredits } from "@/config/photo-credits";

export const metadata: Metadata = { title: "Photo credits" };

export default function CreditsPage() {
  return (
    <div className="wrap py-14 md:py-20">
      <h1 className="text-4xl md:text-5xl">Photo credits</h1>
      <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">
        These photographs come from Wikimedia Commons. We cropped and resized them.
      </p>
      <ul className="mt-10 grid gap-x-10 border-t md:grid-cols-2">
        {photoCredits.map((photo) => (
          <li key={photo.file} className="flex gap-4 border-b py-5">
            <Image
              src={`/images/${photo.file}.jpg`}
              alt=""
              width={112}
              height={84}
              className="h-21 w-28 shrink-0 rounded-md object-cover"
            />
            <div className="min-w-0">
              <a
                href={photo.source}
                target="_blank"
                rel="noreferrer"
                className="font-medium break-words underline underline-offset-4 hover:text-forest"
              >
                {photo.title}
              </a>
              <p className="mt-1 text-muted-foreground">
                {photo.author}, {photo.license}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

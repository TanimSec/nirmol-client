import Image, { type StaticImageData } from "next/image";
import ewaste from "@/assets/belts/ewaste.webp";
import glass from "@/assets/belts/glass.webp";
import metal from "@/assets/belts/metal.webp";
import organic from "@/assets/belts/organic.webp";
import paper from "@/assets/belts/paper.webp";
import plastic from "@/assets/belts/plastic.webp";

const belts: Record<string, StaticImageData> = {
  paper,
  metal,
  glass,
  plastic,
  "e-waste": ewaste,
  organic,
};

/** Matched by name, so a category without its own footage keeps its photo. */
export const beltFor = (categoryName: string) => belts[categoryName.toLowerCase()];

/** Two copies of a seamless strip. Moving down by one copy brings it back to where it began. */
export function BeltStrip({ strip, paused }: { strip: StaticImageData; paused: boolean }) {
  return (
    <span
      className="belt-strip absolute top-0 left-1/2 block w-full md:w-52 lg:w-72"
      style={{
        // Strips differ in length, so time follows length to keep every belt at one speed.
        animationDuration: `${(strip.height / strip.width) * 6}s`,
        animationPlayState: paused ? "paused" : "running",
      }}
    >
      {[0, 1].map((copy) => (
        <Image
          key={copy}
          src={strip}
          alt=""
          loading="eager"
          sizes="(min-width: 1024px) 288px, (min-width: 768px) 208px, 33vw"
          className="block h-auto w-full"
        />
      ))}
    </span>
  );
}

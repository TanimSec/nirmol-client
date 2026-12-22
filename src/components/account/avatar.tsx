import Image from "next/image";

/** The profile picture, or initials. Decorative: the name always stands next to it. */
export function Avatar({ name, image }: { name: string; image: string | null }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
  return (
    <span
      aria-hidden="true"
      className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-forest-wash text-sm font-semibold text-forest"
    >
      {image ? <Image src={image} alt="" fill sizes="40px" className="object-cover" /> : initials}
    </span>
  );
}

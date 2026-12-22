import Image from "next/image";
import Link from "next/link";
import { streamVar } from "@/lib/streams";
import type { Category } from "@/types/catalog";

/** Up to six categories as side-by-side bands of real material, each under its stream line. */
export function MaterialBands({ categories }: { categories: Category[] }) {
  return (
    <ul className="grid w-full grid-cols-3 gap-x-2 gap-y-5 md:flex md:gap-2.5">
      {categories.slice(0, 6).map((category, index) => (
        <li
          key={category.id}
          className="group flex min-w-0 transition-[flex-grow] duration-500 ease-out-expo md:flex-[1_1_0] md:hover:flex-[1.55_1_0]"
        >
          <Link
            href={`/waste-categories#${category.id}`}
            className="flex w-full flex-col"
          >
            <span
              className="band-line block h-1.5 origin-left"
              style={{ background: streamVar(category.streamColor), animationDelay: `${index * 70}ms` }}
            />
            <span className="py-2.5 text-[0.9375rem] font-medium group-hover:text-forest">
              {category.name}
            </span>
            <span
              className="band-photo relative block min-h-32 flex-1 overflow-hidden rounded-md"
              style={{ animationDelay: `${180 + index * 70}ms` }}
            >
              <Image
                src={category.image}
                alt=""
                fill
                preload={index < 3}
                sizes="(min-width: 768px) 30vw, 33vw"
                className="object-cover"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

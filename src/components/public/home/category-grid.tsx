import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/format";
import { streamVar } from "@/lib/streams";
import type { Category } from "@/types/catalog";

function CategoryCard({ category }: { category: Category }) {
  return (
    <li className="group flex flex-col overflow-hidden rounded-lg border bg-card transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-input">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={category.image}
          alt={`${category.name} waste ready for recycling`}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
        />
      </div>
      <span className="h-1.5" style={{ background: streamVar(category.streamColor) }} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl">{category.name}</h3>
          <p className="tnum text-[0.9375rem] font-semibold whitespace-nowrap">
            {formatMoney(category.pricePerKg)}/kg
          </p>
        </div>
        <p className="mt-2 mb-5 line-clamp-2 text-muted-foreground">{category.description}</p>
        <Link
          href={`/waste-categories#${category.id}`}
          className="mt-auto inline-flex items-center gap-1.5 self-start py-1 font-medium text-forest underline-offset-4 hover:underline"
        >
          Learn more
          <span className="sr-only">about {category.name}</span>
          <ArrowRightIcon aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </li>
  );
}

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="wrap py-20 md:py-28" aria-labelledby="categories-title">
      <div className="mb-10 max-w-2xl">
        <h2 id="categories-title" className="type-section">
          What we collect, and the price per kilogram
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Mix as many categories as you like in one pickup. Each one is weighed and priced
          separately.
        </p>
      </div>
      {categories.length === 0 && (
        <p className="border-t pt-6 text-muted-foreground">
          We are updating our categories. Please check again soon.
        </p>
      )}
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </ul>
    </section>
  );
}

import { CalendarClockIcon, CreditCardIcon, RecycleIcon, ScaleIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/public/page-intro";
import { Button } from "@/components/ui/button";
import { getCategories } from "@/lib/catalog";
import { formatMoney } from "@/lib/format";
import { streamVar } from "@/lib/streams";

export const metadata: Metadata = {
  title: "Our services",
  description: "Doorstep waste collection by category, weighing, online payment and recycling records in Dhaka.",
};

const included = [
  {
    icon: CalendarClockIcon,
    title: "A pickup time you choose",
    text: "Pick a day and a two-hour slot. The operator confirms it, and you get a notification.",
  },
  {
    icon: ScaleIcon,
    title: "Weighing for each category",
    text: "The operator records the actual weight. The fee uses the prices from the day you booked.",
  },
  {
    icon: CreditCardIcon,
    title: "Online payment",
    text: "You pay after the waste is weighed, with a card or mobile banking through SSLCommerz.",
  },
  {
    icon: RecycleIcon,
    title: "A recycling record",
    text: "See how many kilograms were recyclable, how many were not, and which center took them.",
  },
];

export default async function ServicesPage() {
  const categories = await getCategories();
  return (
    <>
      <PageIntro title="Waste collection services in Dhaka">
        Book one category or all of them in a single pickup, from a home, a shop or an office.
      </PageIntro>

      <section className="wrap pb-20 md:pb-28" aria-label="Collection services">
        {categories.length === 0 && (
          <p className="border-t pt-6 text-muted-foreground">
            We are updating our services. Please check again soon.
          </p>
        )}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.id} className="flex flex-col overflow-hidden rounded-lg border bg-card">
              <div className="relative aspect-[16/10]">
                <Image
                  src={category.image}
                  alt={`${category.name} waste ready for recycling`}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <span className="h-1.5" style={{ background: streamVar(category.streamColor) }} />
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-xl">{category.name} collection</h2>
                <p className="mt-2 text-muted-foreground">{category.description}</p>
                <p className="tnum mt-3 mb-5 font-semibold">{formatMoney(category.pricePerKg)} per kg</p>
                <div className="mt-auto flex flex-wrap gap-2.5">
                  <Button asChild>
                    <Link href="/dashboard/request-pickup">
                      Request Pickup<span className="sr-only"> for {category.name}</span>
                    </Link>
                  </Button>
                  <Button asChild variant="ghost">
                    <Link href={`/waste-categories#${category.id}`}>
                      Details<span className="sr-only"> about {category.name}</span>
                    </Link>
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t bg-card" aria-labelledby="included-title">
        <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <h2 id="included-title" className="type-section">
            Included in every pickup
          </h2>
          <ul className="divide-y border-y">
            {included.map((item) => (
              <li key={item.title} className="grid grid-cols-[auto_1fr] gap-x-5 py-7">
                <item.icon aria-hidden="true" className="mt-0.5 size-6 text-forest" />
                <div>
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-2 max-w-[56ch] text-muted-foreground">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

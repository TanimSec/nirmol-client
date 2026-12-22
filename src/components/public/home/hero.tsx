import Link from "next/link";
import { MaterialBands } from "@/components/public/material-bands";
import { Button } from "@/components/ui/button";
import type { Category } from "@/types/catalog";

export function Hero({ categories }: { categories: Category[] }) {
  return (
    <section className="wrap flex flex-col gap-10 pt-12 pb-10 md:min-h-[calc(100svh-4.5rem)] md:pt-16">
      <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_1fr]">
        <h1 className="type-hero">Waste pickup and recycling for homes and businesses in Dhaka</h1>
        <div>
          <p className="max-w-[44ch] text-lg text-muted-foreground">
            Sort it at home, book a time, and we collect. You pay for the weight on our scale and see
            how much of it was recycled.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/dashboard/request-pickup">Request Waste Pickup</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-1 md:min-h-72">
        <MaterialBands categories={categories} />
      </div>
    </section>
  );
}

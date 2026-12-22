"use client";

import { MinusIcon, PlusIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { estimateFee } from "@/lib/fee";
import { formatKg, formatMoney } from "@/lib/format";
import { streamVar } from "@/lib/streams";
import type { Category } from "@/types/catalog";

const MAX_KG = 500;

export function FeeEstimator({ categories }: { categories: Category[] }) {
  const [weights, setWeights] = useState<Record<string, number>>(() =>
    Object.fromEntries(categories.slice(0, 2).map((category, index) => [category.id, 6 - index * 2])),
  );
  const chosen = categories
    .map((category) => ({ ...category, kg: weights[category.id] ?? 0 }))
    .filter((category) => category.kg > 0);
  const totalKg = chosen.reduce((sum, category) => sum + category.kg, 0);

  function setWeight(id: string, kg: number) {
    const safe = Number.isFinite(kg) ? Math.min(MAX_KG, Math.max(0, kg)) : 0;
    setWeights((current) => ({ ...current, [id]: safe }));
  }

  return (
    <section className="wrap py-20 md:py-28" aria-labelledby="estimate-title">
      <div className="mb-10 max-w-2xl">
        <h2 id="estimate-title" className="type-section">
          Estimate your pickup fee
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Set a rough weight for each category. The final fee uses the weight we record at pickup.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        <ul className="divide-y border-y">
          {categories.map((category) => {
            const kg = weights[category.id] ?? 0;
            return (
              <li key={category.id} className="flex items-center gap-4 py-3.5">
                <span
                  aria-hidden="true"
                  className="h-9 w-1.5 shrink-0 rounded-full"
                  style={{ background: streamVar(category.streamColor) }}
                />
                <label htmlFor={`kg-${category.id}`} className="min-w-0 flex-1">
                  <span className="block font-medium">{category.name}</span>
                  <span className="tnum block font-mono text-sm text-muted-foreground">
                    {formatMoney(category.pricePerKg)}/kg
                  </span>
                </label>
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={kg === 0}
                    aria-label={`Less ${category.name}`}
                    onClick={() => setWeight(category.id, kg - 1)}
                  >
                    <MinusIcon />
                  </Button>
                  <input
                    id={`kg-${category.id}`}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={MAX_KG}
                    step="any"
                    value={kg}
                    onChange={(event) => setWeight(category.id, event.target.valueAsNumber)}
                    className="tnum h-11 w-16 [appearance:textfield] rounded-lg border border-input bg-card text-center font-mono [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={`More ${category.name}`}
                    onClick={() => setWeight(category.id, kg + 1)}
                  >
                    <PlusIcon />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="rounded-lg border bg-card p-6 lg:sticky lg:top-24">
          <h3 className="text-xl">Estimate</h3>
          <div className="mt-4 flex h-3 gap-0.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
            {chosen.map((category) => (
              <span
                key={category.id}
                className="transition-[flex-grow] duration-300 ease-out-expo"
                style={{ flexGrow: category.kg, background: streamVar(category.streamColor) }}
              />
            ))}
          </div>
          <dl className="tnum mt-5 space-y-2.5 font-mono text-sm">
            {chosen.map((category) => (
              <div key={category.id} className="flex justify-between gap-4">
                <dt>
                  {category.name} {formatKg(category.kg)}
                </dt>
                <dd>{formatMoney(estimateFee([category]))}</dd>
              </div>
            ))}
            {chosen.length === 0 && (
              <div className="font-sans text-base text-muted-foreground">
                <dt className="sr-only">Nothing added</dt>
                <dd>Add a weight to see the fee.</dd>
              </div>
            )}
          </dl>
          <div className="mt-5 flex items-end justify-between gap-4 border-t pt-5" aria-live="polite">
            <p className="text-muted-foreground">{formatKg(totalKg)} in total</p>
            <p className="tnum font-mono text-3xl font-medium tracking-tight">
              {formatMoney(estimateFee(chosen))}
            </p>
          </div>
          <Button asChild size="lg" className="mt-6 w-full">
            <Link href="/dashboard/request-pickup">Request Pickup</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

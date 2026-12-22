"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { formatMoney } from "@/lib/format";
import { streamVar } from "@/lib/streams";
import type { Category } from "@/types/catalog";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

/** The open category lives in the address, so "Learn more" links and shared links open it directly. */
function useHash() {
  return useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
}

function close() {
  history.replaceState(null, "", window.location.pathname);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function CategoryBrowser({ categories }: { categories: Category[] }) {
  const hash = useHash();
  const open = categories.find((category) => category.id === hash);

  return (
    <>
      <ul className="grid gap-5 md:grid-cols-2">
        {categories.map((category) => (
          <li key={category.id} className="flex flex-col overflow-hidden rounded-lg border bg-card sm:flex-row">
            <div className="relative aspect-[16/10] shrink-0 sm:aspect-auto sm:min-h-72 sm:w-2/5">
              <Image
                src={category.image}
                alt={`${category.name} waste ready for recycling`}
                fill
                sizes="(min-width: 768px) 20vw, (min-width: 640px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <span
              className="h-1.5 shrink-0 sm:h-auto sm:w-1.5"
              style={{ background: streamVar(category.streamColor) }}
            />
            <div className="flex flex-1 flex-col p-5">
              <h2 className="text-2xl">{category.name}</h2>
              <p className="tnum mt-1.5 font-semibold">{formatMoney(category.pricePerKg)} per kg</p>
              <p className="mt-3 text-muted-foreground">{category.description}</p>
              {category.acceptedExamples.length > 0 && (
                <p className="mt-3 mb-5">
                  <span className="font-medium">We take:</span> {category.acceptedExamples.slice(0, 3).join(", ")}
                </p>
              )}
              <Button asChild variant="outline" className="mt-auto self-start">
                <a href={`#${category.id}`}>
                  View details<span className="sr-only"> for {category.name}</span>
                </a>
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <Dialog open={Boolean(open)} onOpenChange={(isOpen) => !isOpen && close()}>
        {open && (
          <DialogContent className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto p-0 sm:max-w-xl">
            <div className="relative aspect-[16/9]">
              <Image
                src={open.image}
                alt={`${open.name} waste ready for recycling`}
                fill
                sizes="(min-width: 640px) 36rem, 100vw"
                className="object-cover"
              />
            </div>
            <span className="h-1.5" style={{ background: streamVar(open.streamColor) }} />
            <div className="p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <DialogTitle className="text-3xl">{open.name}</DialogTitle>
                <p className="tnum text-lg font-semibold">{formatMoney(open.pricePerKg)} per kg</p>
              </div>
              <DialogDescription className="mt-3 text-base">{open.description}</DialogDescription>
              {open.acceptedExamples.length > 0 && (
                <>
                  <h3 className="mt-6 text-lg">What we accept</h3>
                  <ul className="mt-2 grid grid-cols-2 gap-x-6">
                    {open.acceptedExamples.map((example) => (
                      <li key={example} className="border-b py-2.5">
                        {example}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <Button asChild size="lg" className="mt-7 w-full">
                <Link href="/dashboard/request-pickup">Request Pickup</Link>
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}

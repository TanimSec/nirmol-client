"use client";

import { Input } from "@/components/ui/input";
import { useListParams } from "@/lib/use-list-params";

/** Limits a list to requests made between two days. */
export function DateRange() {
  const params = useListParams();
  return (
    <fieldset className="flex w-full min-w-0 items-center gap-2 sm:w-auto">
      <legend className="sr-only">Request date</legend>
      {(["from", "to"] as const).map((name) => (
        <label key={name} className="flex min-w-0 flex-1 items-center gap-2 text-[0.9375rem] text-muted-foreground">
          {name === "from" ? "From" : "To"}
          <Input
            type="date"
            value={params.get(name)}
            min={name === "to" ? params.get("from") : undefined}
            max={name === "from" ? params.get("to") : undefined}
            onChange={(event) => params.set({ [name]: event.target.value })}
            className="text-ink"
          />
        </label>
      ))}
    </fieldset>
  );
}

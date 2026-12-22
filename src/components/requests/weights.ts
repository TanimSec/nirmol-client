import type { CollectionRequest } from "@/types/request";

/** Adds in hundredths, so 0.1 + 0.2 stays 0.3. */
export const addKg = (values: number[]) => values.reduce((sum, kg) => sum + Math.round(kg * 100), 0) / 100;

/** The weighed total, or the estimate until the waste is weighed. */
export function weightOf({ items }: Pick<CollectionRequest, "items">) {
  const isActual = items.every((item) => item.actualKg !== undefined);
  return { kg: addKg(items.map((item) => (isActual ? item.actualKg! : item.estimatedKg))), isActual };
}

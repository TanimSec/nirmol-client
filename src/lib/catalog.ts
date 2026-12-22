import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Area, Category } from "@/types/catalog";

async function read<T>(path: string): Promise<T> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api${path}`, {
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`The API answered ${response.status} for ${path}`);
  const { data } = (await response.json()) as { data: T };
  return data;
}

// The API returns active entries only. A failed refresh keeps showing the last good answer.

export async function getCategories() {
  "use cache";
  cacheTag("catalog");
  cacheLife({ stale: 60, revalidate: 60, expire: 86_400 });
  return read<Category[]>("/categories");
}

export async function getAreas() {
  "use cache";
  cacheTag("catalog");
  cacheLife({ stale: 60, revalidate: 60, expire: 86_400 });
  return read<Area[]>("/areas");
}

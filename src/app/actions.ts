"use server";

import { updateTag } from "next/cache";
import { requireRole } from "@/lib/session";

/** Public pages keep categories and areas for a minute. After an admin's change they refresh at once. */
export async function refreshCatalog() {
  await requireRole("ADMIN");
  updateTag("catalog");
}

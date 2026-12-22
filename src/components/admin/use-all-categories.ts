import { useApi } from "@/lib/use-api";
import type { AdminCategory } from "@/types/admin";
import type { PageMeta } from "@/types/list";

/** For pickers and names. shortcut: the first 50 categories, use a searchable picker beyond that. */
export const useAllCategories = () => useApi<AdminCategory[], PageMeta>("/admin/categories?limit=50");

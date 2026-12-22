import type { Metadata } from "next";
import { CategoriesPage } from "@/components/admin/categories-page";

export const metadata: Metadata = { title: "Waste categories" };

export default function Page() {
  return <CategoriesPage />;
}

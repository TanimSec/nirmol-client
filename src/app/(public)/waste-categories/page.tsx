import type { Metadata } from "next";
import Link from "next/link";
import { CategoryBrowser } from "@/components/public/category-browser";
import { PageIntro } from "@/components/public/page-intro";
import { Button } from "@/components/ui/button";
import { getCategories } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Waste categories and prices",
  description: "Every kind of waste Nirmol collects in Dhaka, with examples and the price per kilogram.",
};

export default async function WasteCategoriesPage() {
  const categories = await getCategories();
  return (
    <>
      <PageIntro title="Waste categories and prices">
        Keep each category in its own bag. We weigh them one by one, so you pay the right price for
        each.
      </PageIntro>
      <div className="wrap pb-20 md:pb-28">
        {categories.length > 0 ? (
          <CategoryBrowser categories={categories} />
        ) : (
          <p className="border-t pt-6 text-muted-foreground">
            We are updating our categories. Please check again soon.
          </p>
        )}
        <div className="mt-14 flex flex-col gap-5 border-t pt-10 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl">Bags sorted? Choose a pickup day.</h2>
          <Button asChild size="lg">
            <Link href="/dashboard/request-pickup">Request Pickup</Link>
          </Button>
        </div>
      </div>
    </>
  );
}

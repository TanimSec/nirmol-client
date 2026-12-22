import { Awareness } from "@/components/public/home/awareness";
import { CategoryGrid } from "@/components/public/home/category-grid";
import { FeeEstimator } from "@/components/public/home/fee-estimator";
import { Hero } from "@/components/public/home/hero";
import { HowItWorks } from "@/components/public/home/how-it-works";
import { ServiceAreas } from "@/components/public/home/service-areas";
import { WhyChooseUs } from "@/components/public/home/why-choose-us";
import { getAreas, getCategories } from "@/lib/catalog";

export default async function HomePage() {
  const [categories, areas] = await Promise.all([getCategories(), getAreas()]);
  return (
    <>
      <Hero categories={categories} />
      <CategoryGrid categories={categories} />
      <WhyChooseUs />
      <HowItWorks />
      <Awareness />
      {categories.length > 0 && <FeeEstimator categories={categories} />}
      <ServiceAreas areas={areas} />
    </>
  );
}

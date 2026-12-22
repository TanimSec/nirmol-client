import { Awareness } from "@/components/public/home/awareness";
import { CategoryGrid } from "@/components/public/home/category-grid";
import { FeeEstimator } from "@/components/public/home/fee-estimator";
import { Hero } from "@/components/public/home/hero";
import { HowItWorks } from "@/components/public/home/how-it-works";
import { ServiceAreas } from "@/components/public/home/service-areas";
import { WhyChooseUs } from "@/components/public/home/why-choose-us";
import { sampleAreas, sampleCategories } from "@/sample/catalog";

export default function HomePage() {
  return (
    <>
      <Hero categories={sampleCategories} />
      <CategoryGrid categories={sampleCategories} />
      <WhyChooseUs />
      <HowItWorks />
      <Awareness />
      <FeeEstimator categories={sampleCategories} />
      <ServiceAreas areas={sampleAreas} />
    </>
  );
}

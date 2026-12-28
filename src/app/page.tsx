import Hero from "@/components/home/Hero";
import AIRecommendations from "@/components/home/AIRecommendations";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import TrendingProducts from "@/components/home/TrendingProducts";
import FeaturedCreators from "@/components/home/FeaturedCreators";
import WhyChoosePixelMart from "@/components/home/WhyChoosePixelMart";
import CustomerReviews from "@/components/home/CustomerReviews";
import BecomeSeller from "@/components/home/BecomeSeller";

export const instant = false;

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <AIRecommendations />
      <FeaturedProducts />
      <TrendingProducts />
      <FeaturedCreators />
      <WhyChoosePixelMart />
      <CustomerReviews />
      <BecomeSeller />
    </main>
  );
}
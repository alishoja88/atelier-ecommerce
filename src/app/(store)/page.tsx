import HeroSection from "@/components/landing/HeroSection";
import ProductShowcase from "@/components/landing/ProductShowcase";
import BrandVideoSection from "@/components/landing/BrandVideoSection";
import BestSellersSection from "@/components/landing/BestSellersSection";
import OurCollectionsSection from "@/components/landing/OurCollectionsSection";
import CustomerReviewsSection from "@/components/landing/CustomerReviewsSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ProductShowcase />
      <BrandVideoSection />
      <BestSellersSection />
      <OurCollectionsSection />
      <CustomerReviewsSection />
    </main>
  );
}

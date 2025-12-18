import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { ConceptSection } from "@/components/concept-section";
import { HousesSection } from "@/components/houses-section";
import { FeaturesSection } from "@/components/features-section";
import { ServicesSection } from "@/components/services-section";
import { PromotionsSection } from "@/components/promotions-section";
import { GallerySection } from "@/components/gallery-section";
import { FaqSection } from "@/components/faq-section";
import { BookingSection } from "@/components/booking-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <ConceptSection />
        <HousesSection />
        <FeaturesSection />
        <ServicesSection />
        <PromotionsSection />
        <GallerySection />
        <FaqSection />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}

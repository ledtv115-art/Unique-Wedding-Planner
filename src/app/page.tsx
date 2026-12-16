import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { DecorPillarsSection } from "@/components/DecorPillarsSection";
import { SignatureWeddingsSection } from "@/components/SignatureWeddingsSection";
import { DestinationWeddingsSection } from "@/components/DestinationWeddingsSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { PlanningProcessSection } from "@/components/PlanningProcessSection";
import { WeddingGallerySection } from "@/components/WeddingGallerySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { InstagramFeedSection } from "@/components/InstagramFeedSection";
import { RoyalCTASection } from "@/components/RoyalCTASection";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";
import { FooterSection } from "@/components/FooterSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <DecorPillarsSection />
        <SignatureWeddingsSection />
        <DestinationWeddingsSection />
        <WhyChooseUsSection />
        <PlanningProcessSection />
        <WeddingGallerySection />
        <TestimonialsSection />
        <InstagramFeedSection />
        <RoyalCTASection />
        <EnquiryFormSection />
      </main>
      <FooterSection />
    </div>
  );
}

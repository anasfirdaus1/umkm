import HeroSection from "@/components/HeroSection";
import POBanner from "@/components/POBanner";
import ValueProposition from "@/components/ValueProposition";
import CatalogSection from "@/components/CatalogSection";
import AboutDapur from "@/components/AboutDapur";
import Testimoni from "@/components/Testimoni";

import TestimonialForm from "@/components/TestimonialForm";
import MapSection from "@/components/MapSection";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <POBanner />
      <ValueProposition />
      <CatalogSection />
      <AboutDapur />
      <Testimoni />
      <TestimonialForm />
      <MapSection />
    </div>
  );
}

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutInstructor } from "@/components/AboutInstructor";
import { PlansSection } from "@/components/PlansSection";
import { GallerySection } from "@/components/GallerySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FAQSection } from "@/components/FAQSection";
import { ContactSection } from "@/components/ContactSection";
import { AboutSection } from "@/components/AboutSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutInstructor />
      <PlansSection />
      <GallerySection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      {/* <AboutSection /> */}
      <Footer />
    </div>
  );
};

export default Index;

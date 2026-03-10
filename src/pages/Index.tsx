import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { PlansSection } from '@/components/PlansSection';
import { AboutSection } from '@/components/AboutSection';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PlansSection />
      <AboutSection />
      <Footer />
    </div>
  );
};

export default Index;

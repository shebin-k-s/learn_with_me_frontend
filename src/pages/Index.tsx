import { Navbar } from "@/components/layout";
import { Footer } from "@/components/layout";
import { HeroSection } from "@/components/hero";
import { BridgeSection } from "@/components/bridge";
import { MissionSection } from "@/components/mission";
import { TestimonialsSection } from "@/components/testimonials";
import { SignUpSection } from "@/components/signup";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <BridgeSection />
    <MissionSection />
    <TestimonialsSection />
    <SignUpSection />
    <Footer />
  </div>
);

export default Index;

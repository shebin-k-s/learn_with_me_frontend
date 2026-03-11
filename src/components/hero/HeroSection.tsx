import heroImage from "@/assets/hero-road.jpg";
import HeroContent from "./HeroContent";
import HeroActions from "./HeroActions";

const HeroSection = () => (
  <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroImage} alt="Road scene illustration" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 to-background/70" />
    </div>

    <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
      <HeroContent>
        <HeroActions />
      </HeroContent>
    </div>
  </section>
);

export default HeroSection;

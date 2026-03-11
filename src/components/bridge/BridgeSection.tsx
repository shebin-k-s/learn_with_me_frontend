import BridgeHeader from "./BridgeHeader";
import FeatureCard from "./FeatureCard";
import { features } from "./BridgeData";

const BridgeSection = () => (
  <section className="py-20 px-6 bg-background">
    <div className="max-w-6xl mx-auto">
      <BridgeHeader />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <FeatureCard key={feature.title} {...feature} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default BridgeSection;

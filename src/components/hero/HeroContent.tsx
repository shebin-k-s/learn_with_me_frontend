import { motion } from "framer-motion";

interface HeroContentProps {
  children?: React.ReactNode;
}

const HeroContent = ({ children }: HeroContentProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
  >
    <span className="inline-block text-6xl mb-4">🚦</span>
    <h1 className="text-4xl md:text-6xl font-black text-foreground leading-tight mb-4">
      Let's Start Your{" "}
      <span className="text-gradient-primary">Driving Journey!</span>
    </h1>
    <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto">
      Learn to drive confidently with expert instructors who care about your safety.
    </p>
    {children}
  </motion.div>
);

export default HeroContent;

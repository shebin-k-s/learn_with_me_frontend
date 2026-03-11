import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  text: string;
  index: number;
  animationKey: string;
}

const TestimonialCard = ({ name, text, index, animationKey }: TestimonialCardProps) => (
  <motion.div
    key={animationKey}
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
    className="bg-card rounded-2xl p-6 shadow-md border border-border"
  >
    <div className="flex gap-1 mb-3">
      {[...Array(5)].map((_, si) => (
        <Star key={si} className="w-4 h-4 fill-accent text-accent" />
      ))}
    </div>
    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">"{text}"</p>
    <p className="font-bold text-card-foreground">{name}</p>
  </motion.div>
);

export default TestimonialCard;

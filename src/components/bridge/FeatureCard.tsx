import { motion } from "framer-motion";

interface FeatureCardProps {
  icon: string;
  title: string;
  desc: string;
  index: number;
}

const FeatureCard = ({ icon, title, desc, index }: FeatureCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="bg-card rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow border border-border"
  >
    <span className="text-4xl block mb-4">{icon}</span>
    <h3 className="text-xl font-bold text-card-foreground mb-2">{title}</h3>
    <p className="text-muted-foreground">{desc}</p>
  </motion.div>
);

export default FeatureCard;

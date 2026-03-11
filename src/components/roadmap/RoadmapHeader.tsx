import { motion } from "framer-motion";

const RoadmapHeader = () => (
  <div className="bg-background py-12 text-center">
    <motion.h1
      className="text-4xl md:text-5xl font-black text-foreground mb-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      Your <span className="text-gradient-primary">Driving Journey</span>
    </motion.h1>
    <motion.p
      className="text-muted-foreground text-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      12 hours · 6 milestones · Scroll to drive ↓
    </motion.p>
  </div>
);

export default RoadmapHeader;

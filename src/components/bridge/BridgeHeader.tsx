import { motion } from "framer-motion";

const BridgeHeader = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="text-center mb-16"
  >
    <h2 className="text-3xl md:text-5xl font-black text-foreground mb-2">
      Let's Bridge the Gap Between You and
    </h2>
    <span className="text-3xl md:text-5xl font-black text-gradient-primary">The Wheel</span>
  </motion.div>
);

export default BridgeHeader;

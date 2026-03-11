import { motion } from "framer-motion";

const ZeroFatalitiesCard = () => (
  <div className="inline-block bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/20">
    <span className="text-7xl md:text-9xl font-black text-accent">ZERO</span>
    <p className="text-2xl font-bold text-primary-foreground mt-2">Road Fatalities</p>
  </div>
);

export default ZeroFatalitiesCard;

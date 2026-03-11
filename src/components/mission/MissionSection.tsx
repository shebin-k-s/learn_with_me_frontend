import { motion } from "framer-motion";
import ZeroFatalitiesCard from "./ZeroFatalitiesCard";

const MissionSection = () => (
  <section className="py-20 px-6 bg-primary">
    <div className="max-w-4xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block text-5xl mb-4">🏁</span>
        <h2 className="text-3xl md:text-5xl font-black text-primary-foreground mb-6">
          Ready To Drive Confidently?
        </h2>
        <p className="text-xl text-primary-foreground/80 mb-8">Help us create a world with</p>
        <ZeroFatalitiesCard />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-12"
      >
        <a
          href="#signup"
          className="bg-accent text-accent-foreground font-bold px-10 py-4 rounded-full text-lg hover:scale-105 transition-transform inline-block"
        >
          Start Now! 🚗
        </a>
      </motion.div>
    </div>
  </section>
);

export default MissionSection;

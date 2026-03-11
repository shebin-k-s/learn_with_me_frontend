import { motion } from "framer-motion";

const HeroActions = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: 0.3 }}
    className="flex flex-col sm:flex-row gap-4 justify-center"
  >
    <a
      href="#signup"
      className="bg-primary text-primary-foreground font-bold px-8 py-4 rounded-full text-lg hover:scale-105 transition-transform shadow-lg"
    >
      Sign Up 🚀
    </a>
    <a
      href="#testimonials"
      className="bg-accent text-accent-foreground font-bold px-8 py-4 rounded-full text-lg hover:scale-105 transition-transform"
    >
      See Reviews ⭐
    </a>
  </motion.div>
);

export default HeroActions;

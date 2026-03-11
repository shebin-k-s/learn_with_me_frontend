import { motion } from "framer-motion";
import SignUpForm from "./SignUpForm";

const SignUpSection = () => (
  <section id="signup" className="py-20 px-6 bg-primary">
    <div className="max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-card rounded-3xl p-8 shadow-2xl"
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-card-foreground">
            Start Your Driving Journey! 🚗
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Fill in your details and we'll get you started.
          </p>
        </div>
        <SignUpForm />
      </motion.div>
    </div>
  </section>
);

export default SignUpSection;

import { motion } from "framer-motion";
import { useState } from "react";
import { testimonials } from "./TestimonialsData";
import TestimonialCard from "./TestimonialCard";
import CarouselControls from "./CarouselControls";

const VISIBLE_COUNT = 3;

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  const getVisible = () =>
    Array.from({ length: VISIBLE_COUNT }, (_, i) => testimonials[(current + i) % testimonials.length]);

  return (
    <section id="testimonials" className="py-20 px-6 bg-muted">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4">
            What Our Students Say ⭐
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {getVisible().map((t, i) => (
            <TestimonialCard
              key={`${t.name}-${current}-${i}`}
              name={t.name}
              text={t.text}
              index={i}
              animationKey={`${t.name}-${current}-${i}`}
            />
          ))}
        </div>

        <CarouselControls onPrev={prev} onNext={next} />
      </div>
    </section>
  );
};

export default TestimonialsSection;

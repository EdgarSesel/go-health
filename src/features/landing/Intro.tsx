"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const AnimatedTitle = ({ text }: { text: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const words = text.split(" ");

  return (
    <h2 ref={ref} className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight flex flex-wrap justify-center gap-x-3 md:gap-x-4 overflow-hidden pb-2">
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={isInView ? { y: "0%" } : {}}
            transition={{ 
              duration: 0.7, 
              ease: [0.33, 1, 0.68, 1], 
              delay: i * 0.05 
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h2>
  );
};

export const Intro = () => {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center space-y-8 md:space-y-10">
        
        <AnimatedTitle text="Made with Power and Purpose" />

        <motion.p 
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="text-lg md:text-2xl text-gray-600 leading-relaxed font-medium max-w-3xl mx-auto"
        >
          We create health tech apps people love to use — intuitive, joyful, and seamlessly integrated into daily life. From heart health to diabetes, we turn complex challenges into smart, scalable solutions.
        </motion.p>

        <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
            className="w-16 h-1 bg-orange-500 mx-auto rounded-full origin-center"
        />
      </div>
    </section>
  );
};
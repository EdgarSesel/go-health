"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const Phrase = ({ text }: { text: string }) => {
  return (
    <div className="overflow-hidden pb-2"> {/* Mask container */}
      <motion.h2 
        initial={{ y: "100%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: false, margin: "-10%" }}
        transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
        className="text-6xl md:text-8xl lg:text-9xl font-bold text-center tracking-tight text-black leading-tight"
      >
        {text}
      </motion.h2>
    </div>
  );
};

export const ReadyToMeetText = () => {
  return (
    <section className="py-32 min-h-[60vh] flex flex-col items-center justify-center bg-[#f2f2f2]">
      <div className="flex flex-col items-center">
         {/* Sentence's split to control the animation per line */}
         <Phrase text="Ready to meet" />
         <Phrase text="our team?" />
      </div>
    </section>
  );
};
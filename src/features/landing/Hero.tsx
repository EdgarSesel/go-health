"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import { SectionCard } from '@/components/layout/SectionCard';

export const Hero = () => {
  return (
    <SectionCard className="p-0 md:p-0 relative flex flex-col overflow-hidden">
      
      {/* The Image Hero */}
      <div className="relative w-full min-h-[85vh] bg-black">
         <Image 
           src="https://gohealth.solutions/app/uploads/2025/10/gohealth-hero-1-scaled.jpg" 
           alt="Hero Background"
           fill
           className="object-cover opacity-85" 
           priority
         />
         <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

         {/* Text Overlay */}
         <div className="relative z-10 h-full flex flex-col justify-center min-h-[85vh] px-8 md:px-16 py-12">
            <div className="max-w-4xl mt-16">
                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  className="text-5xl md:text-7xl lg:text-[7rem] font-bold text-white leading-[0.95] tracking-tight mb-10"
                >
                  Fast Forward from Insight to <span className="text-orange-500">Impact</span>
                </motion.h1>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="bg-white/10 backdrop-blur-md p-8 rounded-3xl inline-block max-w-2xl border border-white/10"
                >
                    <p className="text-xl md:text-2xl text-white leading-relaxed font-medium">
                        We’re driven to grow and redefine wellness. Bringing energy and grit, we build health-tech products that shake up healthcare.
                    </p>
                    <p className="text-xl md:text-2xl text-orange-400 font-bold mt-4">
                        It’s wellness, with momentum.
                    </p>
                </motion.div>
            </div>
         </div>
      </div>

      {/* The Merged Values Section */}
      <div className="bg-white w-full px-8 md:px-16 py-16 md:py-24 border-t border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            
            <div className="border-l-4 border-orange-500 pl-6">
              <h3 className="text-2xl font-bold mb-3">Health, made simple</h3>
              <p className="text-gray-600 leading-relaxed text-lg">We believe in health that’s simple and joyful. Do you?</p>
            </div>

            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-2xl font-bold mb-3">Design with purpose</h3>
              <p className="text-gray-600 leading-relaxed text-lg">Our purpose is to design easy-to-use tech that delivers measurable results.</p>
            </div>

            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-2xl font-bold mb-3">100 Million Strong</h3>
              <p className="text-gray-600 leading-relaxed text-lg">Our goal is to reach 100M people with our health solutions – sustainably.</p>
            </div>

        </div>
      </div>

    </SectionCard>
  );
};
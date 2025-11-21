"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionCard } from "@/components/layout/SectionCard";

const PRODUCTS = [
  {
    id: "mybody",
    title: "MyBody – sustainable health coach",
    desc: "MyBody makes sustainable weight loss achievable anytime, anywhere. It combines personalized meal planning, flexible tracking, and at-home workouts.",
    image: "https://gohealth.solutions/app/uploads/2025/09/MyBody-cortisoldetox-3.jpg",
    stats: [
      { value: "1 in 3", label: "long-term users reduced their BMI category" },
      { value: "≤8 kg", label: "3–4× more weight loss in active users" },
    ],
    color: "bg-[#FFF0F0]"
  },
  {
    id: "mydiabetes",
    title: "MyDiabetes – tackling diabetes",
    desc: "MyDiabetes tackles the physical, financial, and emotional burdens of diabetes while driving lasting wellness.",
    image: "https://gohealth.solutions/app/uploads/2025/09/MyDiabetes-1.jpg",
    stats: [
      { value: "25%", label: "of users see a clinically meaningful drop in HbA1c" },
      { value: "50%", label: "of users reduced HbA1c" },
    ],
    color: "bg-[#F0F4FF]"
  },
  {
    id: "joggo",
    title: "Joggo – running made joyful",
    desc: "Designed by elite coaches and powered by data-driven insights, Joggo transforms running into a joyful, goal-oriented journey.",
    image: "https://gohealth.solutions/app/uploads/2025/09/Joggo-1.jpg",
    stats: [
      { value: "85%", label: "of users see results in 4 weeks" },
      { value: "2x", label: "more likely to stay active with consistent app use" },
    ],
    color: "bg-[#F0FFF4]"
  },
];
// DESKTOP IMPLEMENTATION (Sticky Stack with Scaling)
const DesktopProductCard = ({ product, index, progress, range, targetScale }: { product: any, index: number, progress: MotionValue<number>, range: number[], targetScale: number }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div ref={containerRef} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div 
        style={{ 
          scale,
          top: `calc(5vh + ${index * 25}px)` 
        }} 
        className={`relative flex flex-row gap-8 w-full max-w-7xl h-[80vh] rounded-[3rem] p-12 shadow-2xl border border-gray-100 overflow-hidden origin-top ${product.color}`}
      >
        <div className="w-1/2 flex flex-col justify-center space-y-8 relative z-10">
          <h3 className="text-6xl font-bold leading-[1.1] tracking-tight">{product.title}</h3>
          <p className="text-xl text-gray-700 leading-relaxed">{product.desc}</p>
          <div className="grid grid-cols-2 gap-6 pt-4">
            {product.stats.map((stat: any, i: number) => (
              <div key={i}>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-600 mt-1 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
          <button className="w-fit bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-600 transition-colors flex items-center gap-2 group mt-auto">
             Get the app <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
          </button>
        </div>
        <div className="w-1/2 relative h-full rounded-[2rem] overflow-hidden shadow-inner">
           <motion.div style={{ scale: imageScale }} className="w-full h-full relative">
             <Image src={product.image} alt={product.title} fill className="object-cover" />
           </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

const DesktopStack = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  return (
    <div ref={containerRef} className="relative pb-20">
      {PRODUCTS.map((product, i) => {
        const targetScale = 1 - ((PRODUCTS.length - i) * 0.05);
        return (
          <DesktopProductCard 
            key={i} 
            index={i} 
            product={product} 
            progress={scrollYProgress}
            range={[i * 0.25, 1]}
            targetScale={targetScale}
          />
        );
      })}
    </div>
  );
};


// MOBILE/TABLET IMPLEMENTATION (Strict Snap Carousel)
const MobileCarousel = () => {  
  return (
    <SectionCard>
        <div className="py-4 w-full">
            <div className="mb-8 px-4">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">Our Products</h2>
            </div>
            
            {/* Container with CSS Snap - full card visible */}
            <div className="flex overflow-x-auto no-scrollbar pb-6 snap-x snap-mandatory">
                {PRODUCTS.map((product, index) => (
                    <div 
                      key={index}
                      className={`snap-center flex-shrink-0 relative flex flex-col justify-between rounded-3xl p-5 sm:p-6 ${product.color} shadow-lg mx-auto`}
                      style={{ width: 'calc(100vw - 5rem)' }}
                    >
                  <div className="space-y-3 relative z-10 mb-4 pointer-events-none">
                    <h3 className="text-xl sm:text-2xl font-bold leading-tight">{product.title}</h3>
                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed line-clamp-4">{product.desc}</p>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                                {product.stats.map((stat: any, i: number) => (
                      <div key={i} className="text-left">
                        <p className="text-lg sm:text-xl font-bold text-gray-900">{stat.value}</p>
                                </div>
                                ))}
                            </div>
                        </div>
                  <div className="mt-auto flex flex-col-reverse gap-4">
                    <button className="w-fit bg-black text-white px-5 py-3 rounded-full font-semibold text-sm pointer-events-auto">
                                Get the app
                            </button>
                    <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-sm">
                                <Image src={product.image} alt={product.title} fill className="object-cover pointer-events-none" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </SectionCard>
  );
};

export const ProductsSection = () => {
  return (
    <div className="relative">
      <div id="products" className="absolute -top-24 lg:-top-12 w-full h-0" />

      {/* Show Carousel on Mobile/Tablet (lg and below) */}
      <div className="block lg:hidden">
        <MobileCarousel />
      </div>

      {/* Show Sticky Stack on Desktop (lg and above) */}
      <div className="hidden lg:block px-4">
        <DesktopStack />
      </div>
    </div>
  );
};
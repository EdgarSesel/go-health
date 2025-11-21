"use client";

import { SectionCard } from "@/components/layout/SectionCard";
import { useDraggableScroll } from "@/lib/useDraggableScroll";
import { useSnapDraggableScroll } from '@/lib/useSnapDraggableScroll';

// Testimonials data
const TESTIMONIALS = [
  { name: "Monica D.", quote: "The best thing that I have ever done for my diabetes is purchasing the MyDiabetes app. I’ve lost 33 pounds." },
  { name: "Nick P.", quote: "The app has been central to me making the necessary changes to my lifestyle. The food tracking is excellent." },
  { name: "Kelly W.", quote: "It feels great to be back to running, and the Joggo app has helped me reach my goals again." },
  { name: "Sarah M.", quote: "After years of battling high cholesterol, the app’s meal and activity guidance finally helped me lower my numbers." },
  { name: "Mark T.", quote: "Daily use of the app has completely changed my routine. I feel healthier and more energized." },
];

export const Testimonials = () => {
  const { ref: desktopRef, events: desktopEvents } = useDraggableScroll();
  const { ref: mobileRef, events: mobileEvents } = useSnapDraggableScroll();

  return (
    <SectionCard id="stories" className="bg-black text-white">
      <div className="w-full py-4 md:py-8">
          <div className="mb-16 md:mb-24">
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
                  Happy<br />customers say
              </h2>
          </div>

          {/* Desktop: original draggable testimonials*/}
          <div className="hidden lg:block">
            <div
              ref={desktopRef}
              {...desktopEvents}
              className="flex overflow-x-auto space-x-6 pb-8 no-scrollbar cursor-none drag-cursor-area active:cursor-grabbing select-none"
            >
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="flex-shrink-0 w-[85vw] md:w-[450px] bg-gray-900 p-10 rounded-[2rem] border border-gray-800 flex flex-col justify-between min-h-[350px] hover:bg-gray-800 transition-colors duration-300">
                  <div className="relative pointer-events-none">
                    <span className="text-6xl text-purple-600 font-serif absolute -top-4 -left-2">“</span>
                    <p className="text-xl md:text-2xl leading-relaxed text-gray-200 font-medium relative z-10 pt-6">{t.quote}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-8 pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center font-bold text-lg">{t.name[0]}</div>
                    <p className="font-bold text-lg">{t.name}</p>
                  </div>
                </div>
              ))}
              <div className="w-4 md:w-12 flex-shrink-0"></div>
            </div>
          </div>

          {/* Mobile: snap carousel, one item per swipe(mobile only)!!! */}
          <div className="block lg:hidden">
            <div
              ref={mobileRef}
              {...mobileEvents}
              className="flex overflow-x-auto pb-6 no-scrollbar cursor-grab select-none snap-x snap-mandatory"
            >
              {TESTIMONIALS.map((t, i) => (
                 <div key={i} className="snap-center flex-shrink-0 bg-gray-900 p-6 sm:p-8 rounded-2xl border border-gray-800 flex flex-col justify-between min-h-[320px] hover:bg-gray-800 transition-colors duration-300 mx-auto"
                   style={{ width: 'calc(100vw - 5rem)' }}>
                  <div className="relative pointer-events-none">
                    <span className="text-5xl sm:text-6xl text-purple-600 font-serif absolute -top-3 -left-2">“</span>
                    <p className="text-base sm:text-lg leading-relaxed text-gray-200 font-medium relative z-10 pt-4">{t.quote}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-6 pointer-events-none">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-black flex items-center justify-center font-bold text-base sm:text-lg">{t.name[0]}</div>
                    <p className="font-semibold text-sm sm:text-base">{t.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
      </div>
    </SectionCard>
  );
};
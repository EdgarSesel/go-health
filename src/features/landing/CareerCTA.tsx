"use client";

import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export const CareerCTA = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-sm flex flex-col lg:flex-row items-center gap-16 overflow-hidden relative">
          
          {/* Text Content */}
          <div className="lg:w-1/2 space-y-8 relative z-10">
            <h2 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight">
              Want to power health with us?
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              If you’re ready to push boundaries and grow at scale, you’ll fit right in. We show up in sneakers, move with purpose, and bring the mindset of true professionals.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button className="px-8 py-4 text-lg bg-purple-600 hover:bg-purple-700 border-none">
                Send CV
              </Button>
              <button className="flex items-center gap-2 px-8 py-4 rounded-full border border-gray-300 font-bold hover:bg-gray-50 transition text-lg group">
                Connect on LinkedIn 
                <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"/>
              </button>
            </div>
          </div>

          {/* Image Composition */}
          <div className="lg:w-1/2 w-full relative h-[400px] md:h-[500px]">
             <div className="absolute right-0 top-0 w-3/4 h-3/4 rounded-3xl overflow-hidden shadow-lg z-10 bg-gray-200">
                 <Image 
                    src="https://gohealth.solutions/app/uploads/2025/09/career2-min.png" 
                    alt="Office Culture" 
                    fill 
                    className="object-cover"
                 />
             </div>
             <div className="absolute left-0 bottom-0 w-3/4 h-3/4 rounded-3xl overflow-hidden shadow-lg bg-gray-300">
                 <Image 
                    src="https://gohealth.solutions/app/uploads/2025/09/career1-min-scaled.png" 
                    alt="Team Working" 
                    fill 
                    className="object-cover"
                 />
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};
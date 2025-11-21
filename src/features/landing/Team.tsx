"use client";

import Image from "next/image";
import { useEffect, useState } from 'react';
import { SectionCard } from "@/components/layout/SectionCard";
import { useDraggableScroll } from "@/lib/useDraggableScroll";
import { useSnapDraggableScroll } from '@/lib/useSnapDraggableScroll';
import { DragCursor } from '@/components/ui/DragCursor';

const TEAM_DATA = [
  { name: "Toms Zālmanis", role: "CEO", img: "https://gohealth.solutions/app/uploads/2025/10/Toms.png", color: "bg-blue-500" },
  { name: "Eimantas Rudminas", role: "CTO", img: "https://gohealth.solutions/app/uploads/2025/10/Eimantas.png", color: "bg-purple-500" },
  { name: "Philippe Schlink", role: "CPO", img: "https://gohealth.solutions/app/uploads/2025/10/Philippe.png", color: "bg-indigo-500" },
  { name: "Agnė Balčytė", role: "CMO", img: "https://gohealth.solutions/app/uploads/2025/10/Agne.png", color: "bg-pink-500" },
  { name: "Žygintas Narkus", role: "CRO", img: "https://gohealth.solutions/app/uploads/2025/10/Zygintas-1.png", color: "bg-orange-500" },
];

// Duplicated data
const TEAM_CAROUSEL = [...TEAM_DATA, ...TEAM_DATA, ...TEAM_DATA];

const CULTURE_IMAGES = [
    "https://gohealth.solutions/app/uploads/2025/10/team1.png",
    "https://gohealth.solutions/app/uploads/2025/10/team2.png",
    "https://gohealth.solutions/app/uploads/2025/10/team5.png",
    "https://gohealth.solutions/app/uploads/2025/10/team7.png",
    "https://gohealth.solutions/app/uploads/2025/10/team1.png",
    "https://gohealth.solutions/app/uploads/2025/10/team2.png",
];

// Sub-Component for the Individual Member Card
const TeamCard = ({ member }: { member: typeof TEAM_DATA[0] }) => {
  return (
    <div className="relative w-[300px] md:w-[350px] aspect-[3/4] rounded-3xl overflow-hidden group cursor-pointer shrink-0">
      {/* Background Color (Visible if image takes time to load or transparent) */}
      <div className={`absolute inset-0 ${member.color} opacity-20`} />

      <Image 
        src={member.img} 
        alt={member.name} 
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Purple Hover Badge (Hidden by default, slides up/fades in on hover) */}
      <div className="absolute bottom-6 left-0 w-full flex justify-center px-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out z-10">
        <div className="bg-[#7c3aed] text-white py-3 px-6 rounded-2xl shadow-lg text-center w-full max-w-[90%]">
          <h4 className="font-bold text-lg leading-tight">{member.name}</h4>
          <p className="text-sm font-medium text-purple-100 mt-0.5">{member.role}</p>
        </div>
      </div>
    </div>
  );
};

export const Team = () => {
  const { ref: cultureDesktopRef, events: cultureDesktopEvents } = useDraggableScroll();
  const { ref: cultureMobileRef, events: cultureMobileEvents } = useSnapDraggableScroll();
  const { ref: membersRef, events: membersEvents } = useSnapDraggableScroll();

  const [isMobileWidth, setIsMobileWidth] = useState(false);
  useEffect(() => {
    const check = () => setIsMobileWidth(typeof window !== 'undefined' ? window.innerWidth < 1024 : false);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <>
    <SectionCard id="team">
        <div className="w-full py-8 overflow-hidden">
            <div className="mb-24">
                {/* Mobile: snap(mobile only)!!! */}
                <div className="block lg:hidden">
                  <div
                    ref={cultureMobileRef}
                    {...cultureMobileEvents}
                    className="flex gap-4 overflow-x-auto no-scrollbar pb-8 cursor-grab select-none snap-x snap-mandatory"
                  >
                    {CULTURE_IMAGES.map((src, i) => (
                      <div key={i} className="snap-center flex-shrink-0 min-w-full sm:min-w-[300px] md:min-w-[400px] aspect-[3/4] relative rounded-3xl overflow-hidden">
                        <Image
                          src={src}
                          alt="Office Culture"
                          fill
                          className="object-cover hover:scale-110 transition-transform duration-700 pointer-events-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Desktop: draggable slider with custom drag cursor */}
                <div className="hidden lg:block">
                  <div
                    ref={cultureDesktopRef}
                    {...cultureDesktopEvents}
                    className="flex gap-6 overflow-x-auto no-scrollbar pb-8 cursor-none drag-cursor-area active:cursor-grabbing select-none"
                  >
                    {CULTURE_IMAGES.map((src, i) => (
                      <div key={i} className="w-[300px] md:w-[400px] aspect-[3/4] relative rounded-3xl overflow-hidden shrink-0">
                        <Image
                          src={src}
                          alt="Office Culture"
                          fill
                          className="object-cover hover:scale-110 transition-transform duration-700 pointer-events-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
            </div>

            {/* Just a text content */}
            <div className="max-w-3xl mx-auto text-center mb-24 px-4">
                <h3 className="text-4xl font-bold mb-6">Inside the Team</h3>
                <p className="text-xl text-gray-600 leading-relaxed">
                    We’re a dynamic, product-focused team that balances world-class standards with a culture that’s easy, joyful, and grounded. Made up of passionate optimists in sneakers, we pursue daring goals.
                </p>
            </div>

            {/* Team members */}
            <div className="hidden lg:block hover-pause overflow-hidden -mx-8 md:-mx-16 w-[calc(100%+4rem)] md:w-[calc(100%+8rem)]">
              <div className="flex gap-8 animate-marquee w-max px-4">
                {TEAM_CAROUSEL.map((member, i) => (
                  <TeamCard key={`${member.name}-${i}`} member={member} />
                ))}
              </div>
            </div>

            {/* Mobile: manual snap carousel showing one member per swipe(mobile only)!!! */}
            <div className="block lg:hidden">
              <div ref={membersRef} {...membersEvents} className="flex overflow-x-auto gap-4 no-scrollbar snap-x snap-mandatory pb-8 cursor-grab select-none">
                {TEAM_DATA.map((member, i) => (
                  <div key={i} className="snap-center flex-shrink-0 min-w-full px-4">
                    <TeamCard member={member} />
                  </div>
                ))}
              </div>
            </div>
            
        </div>
    </SectionCard>
    <DragCursor />
    </>
  );
};
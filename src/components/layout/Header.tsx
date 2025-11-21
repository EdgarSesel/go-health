"use client";
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { useUIStore } from '@/store/useUIStore';
import Image from 'next/image'; 

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { openContact, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUIStore();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50 && !isScrolled) setIsScrolled(true);
    if (latest <= 50 && isScrolled) setIsScrolled(false);
  });

  return (
    <>
      <div className="fixed top-0 left-0 w-full z-50 flex justify-center transition-all duration-500 pt-0 md:pt-2">
        <motion.nav 
          layout
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className={`
              bg-white/90 backdrop-blur-md transition-all duration-500
              flex justify-between items-center px-6 md:px-8
              ${isScrolled 
                  ? 'w-[96%] md:w-[90%] rounded-full shadow-lg h-16 mt-2' 
                  : 'w-full rounded-none border-b border-gray-100 h-20 mt-0'
              }
          `}
        >
          <Link href="/" className="flex-shrink-0 cursor-pointer" onClick={closeMobileMenu}>
            <div className="relative h-6 md:h-8 w-[120px] md:w-[160px]"> 
              <Image 
                src="https://gohealth.solutions/app/uploads/2025/09/HoHealth-Logo-Header.svg" 
                alt="Go Health Logo" 
                fill
                className="object-contain" 
                priority // Important for LCP (Largest Contentful Paint)
              />
            </div>
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center font-medium text-sm lg:text-base">
            <Link href="#products" className="hover:text-orange-600 transition">Products</Link>
            <Link href="#team" className="hover:text-orange-600 transition">Team</Link>
            <Link href="#stories" className="hover:text-orange-600 transition">Stories</Link>
            
            <Button 
              onClick={openContact}
              className={`
                  ${isScrolled ? 'py-1.5 text-sm' : 'py-2.5'} 
                  bg-purple-600 border-none
                  hover:bg-purple-700 hover:scale-105 hover:shadow-purple-200 hover:shadow-lg
                  active:scale-95
                  transition-all duration-200 ease-in-out
              `}
            >
              Contact Us
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={toggleMobileMenu} className="md:hidden p-2 text-black" aria-label="Toggle menu">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </motion.nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-6 text-xl font-bold">
              <Link href="#products" onClick={closeMobileMenu} className="border-b pb-4">Products</Link>
              <Link href="#team" onClick={closeMobileMenu} className="border-b pb-4">Team</Link>
              <Link href="#stories" onClick={closeMobileMenu} className="border-b pb-4">Stories</Link>
              <Button 
                onClick={() => {
                  closeMobileMenu();
                  openContact();
                }}
                className="bg-purple-600 text-white py-4 text-lg justify-center"
              >
                Contact Us
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
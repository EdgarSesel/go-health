"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";

export const ContactDrawer = () => {
  const { isContactOpen, closeContact } = useUIStore();

  useEffect(() => {
    if (isContactOpen) {
      // Prevent scrolling but add padding to prevent layout shift (scrollbar width)
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      document.body.style.overflow = "unset";
      document.body.style.paddingRight = "0px";
    }
    
    // Cleanup
    return () => {
      document.body.style.overflow = "unset";
      document.body.style.paddingRight = "0px";
    };
  }, [isContactOpen]);

  return (
    <AnimatePresence>
      {isContactOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeContact}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            //'easeInOut' animation for smoother effect
            transition={{ type: "tween", ease: "easeInOut", duration: 0.4 }}
            className="fixed top-0 right-0 h-full w-full md:w-[40%] bg-white z-[70] shadow-2xl overflow-y-auto"
          >
            <div className="p-8 md:p-12 flex flex-col h-full">
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-bold text-black">Contact Us</h2>
                <button 
                  onClick={closeContact}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
                >
                  <X size={24} className="group-hover:scale-110 transition-transform" />
                </button>
              </div>

              <form className="space-y-6 flex-1" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500 ml-1">Name*</label>
                    <input type="text" placeholder="Your Name" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-purple-500 outline-none transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-500 ml-1">Email*</label>
                        <input type="email" placeholder="Your Email" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-purple-500 outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-500 ml-1">Phone</label>
                        <input type="tel" placeholder="+1 234..." className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-purple-500 outline-none transition-all" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500 ml-1">What would you like to ask us?</label>
                    <textarea rows={4} className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-purple-500 outline-none transition-all resize-none" />
                </div>
                <div className="flex items-start gap-3 pt-2">
                    <input type="checkbox" id="privacy" className="mt-1.5 w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500" />
                    <label htmlFor="privacy" className="text-sm text-gray-500 leading-relaxed">
                        I have read <a href="#" className="text-black underline font-medium">Privacy Policy</a>...
                    </label>
                </div>
                <div className="pt-4">
                    <button className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white font-bold py-4 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all active:scale-95">
                        Send Message
                    </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
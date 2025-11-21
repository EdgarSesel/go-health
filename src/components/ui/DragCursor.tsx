"use client";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const DragCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      // Check if hovering a drag area
      const isDragArea = target.closest('.drag-cursor-area');
      setIsVisible(!!isDragArea);
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      className={`fixed top-0 left-0 pointer-events-none z-[100] flex items-center gap-2 px-5 py-3 rounded-full uppercase font-bold text-sm tracking-widest transition-colors duration-200
        ${isPressed ? 'bg-white text-orange-600 scale-110' : 'bg-black text-white scale-100'}
      `}
      animate={{
        x: mousePosition.x - 60, // Centered based on wider width
        y: mousePosition.y - 25,
      }}
      transition={{ type: "tween", ease: "linear", duration: 0 }}
    >
      <ArrowLeft size={14} className={isPressed ? "stroke-[3px]" : ""} />
      DRAG
      <ArrowRight size={14} className={isPressed ? "stroke-[3px]" : ""} />
    </motion.div>
  );
};
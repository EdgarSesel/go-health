import { useRef, useState } from 'react';

export const useSnapDraggableScroll = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const startScroll = useRef(0);

  const getItemSize = () => {
    const el = ref.current;
    if (!el || !el.firstElementChild) return 0;
    const first = el.firstElementChild as HTMLElement;
    const style = getComputedStyle(el);
    const gap = parseFloat(style.columnGap || style.gap || '0') || 0;
    return first.offsetWidth + gap;
  };

  const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

  const onPointerDown = (e: React.PointerEvent) => {
    if (!ref.current) return;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    setIsDragging(true);
    startX.current = e.clientX;
    startScroll.current = ref.current.scrollLeft;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !ref.current) return;
    e.preventDefault();
    const dx = e.clientX - startX.current;
    ref.current.scrollLeft = startScroll.current - dx;
  };

  const snapTo = (index: number) => {
    const el = ref.current;
    if (!el) return;
    const item = getItemSize();
    const target = Math.round(index) * item;
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!ref.current) return;
    setIsDragging(false);
    try { (e.target as Element).releasePointerCapture?.(e.pointerId); } catch {}

    const el = ref.current;
    const item = getItemSize();
    if (item <= 0) return;

    const moved = startScroll.current - el.scrollLeft;
    const currentIndex = Math.round(startScroll.current / item);

    // Determine direction: if moved magnitude small -> snap back, else move by one
    const threshold = item * 0.15; // 15% of width 
    let target = currentIndex;
    if (Math.abs(moved) > threshold) {
      target = moved > 0 ? currentIndex + 1 : currentIndex - 1;
    }

    // clamp to available children
    const maxIndex = Math.max(0, el.children.length - 1);
    const finalIndex = clamp(target, 0, maxIndex);
    snapTo(finalIndex);
  };

  const onPointerCancel = (e: React.PointerEvent) => {
    setIsDragging(false);
  };

  return { ref, events: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel } };
};

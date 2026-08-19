'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HorizontalScrollContainerProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  step?: number;
  showChevrons?: boolean;
  gradientFades?: boolean;
  showProgressBar?: boolean;
  itemGap?: string;
}

export default function HorizontalScrollContainer({
  children,
  className = '',
  containerClassName = '',
  step = 260,
  showChevrons = true,
  gradientFades = true,
  showProgressBar = false,
}: HorizontalScrollContainerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);
  const [hasMoved, setHasMoved] = useState(false);

  const checkScrollability = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = scrollWidth - clientWidth;

    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(maxScroll > 4 && scrollLeft < maxScroll - 4);

    if (maxScroll > 0) {
      setScrollProgress(Math.min(100, Math.max(0, (scrollLeft / maxScroll) * 100)));
    } else {
      setScrollProgress(0);
    }
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    checkScrollability();

    const handleScroll = () => checkScrollability();
    el.addEventListener('scroll', handleScroll, { passive: true });

    // Resize listener
    const resizeObserver = new ResizeObserver(() => {
      checkScrollability();
    });
    resizeObserver.observe(el);

    return () => {
      el.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();
    };
  }, [checkScrollability]);

  const scrollBy = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;

    const distance = direction === 'left' ? -step : step;
    el.scrollBy({ left: distance, behavior: 'smooth' });
  };

  // Mouse drag handling
  const handleMouseDown = (e: React.MouseEvent) => {
    const el = scrollRef.current;
    if (!el) return;

    setIsDragging(true);
    setHasMoved(false);
    setStartX(e.pageX - el.offsetLeft);
    setScrollLeftState(el.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const el = scrollRef.current;
    if (!el) return;

    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX) * 1.4; // Scroll multiplier

    if (Math.abs(walk) > 4) {
      setHasMoved(true);
    }
    el.scrollLeft = scrollLeftState - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className={`relative group/slider select-none ${containerClassName}`}>
      {/* Left Gradient Mask */}
      {gradientFades && canScrollLeft && (
        <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none transition-opacity duration-200" />
      )}

      {/* Right Gradient Mask */}
      {gradientFades && canScrollRight && (
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none transition-opacity duration-200" />
      )}

      {/* Left Navigation Chevron Button */}
      {showChevrons && canScrollLeft && (
        <button
          type="button"
          onClick={() => scrollBy('left')}
          aria-label="Scroll Left"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 text-slate-700 shadow-md shadow-slate-200/80 border border-slate-200/80 flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 hover:scale-110 active:scale-95 transition-all duration-150 backdrop-blur-xs cursor-pointer focus:outline-none"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}

      {/* Right Navigation Chevron Button */}
      {showChevrons && canScrollRight && (
        <button
          type="button"
          onClick={() => scrollBy('right')}
          aria-label="Scroll Right"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 text-slate-700 shadow-md shadow-slate-200/80 border border-slate-200/80 flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 hover:scale-110 active:scale-95 transition-all duration-150 backdrop-blur-xs cursor-pointer focus:outline-none"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}

      {/* Scrollable Container */}
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className={`flex items-center overflow-x-auto no-scrollbar scrollbar-none scroll-smooth py-1 px-1 cursor-grab active:cursor-grabbing ${
          isDragging ? 'pointer-events-none' : ''
        } ${className}`}
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {children}
      </div>

      {/* Sleek Micro-Progress Indicator (Optional) */}
      {showProgressBar && (canScrollLeft || canScrollRight) && (
        <div className="mt-1.5 w-24 mx-auto h-1 bg-slate-200/70 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 rounded-full transition-all duration-150 ease-out"
            style={{ width: `${Math.max(15, scrollProgress)}%`, transform: `translateX(${(scrollProgress / 100) * 80}%)` }}
          />
        </div>
      )}
    </div>
  );
}

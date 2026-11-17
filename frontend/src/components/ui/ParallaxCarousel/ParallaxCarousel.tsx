"use client";

import React, {
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle,
  forwardRef,
} from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { TemplatePreview } from "@/src/modules/templates/components/TemplatePreview";

export interface ParallaxCarouselItem {
  id: string;
  name: string;
  image?: string;
  category?: string;
  filterCategory?: string;
  atsScore?: string | number;
  description?: string;
  tagline?: string;
  badge?: string;
  defaultTheme?: string;
  href?: string;
}

export interface ParallaxCarouselProps {
  items?: ParallaxCarouselItem[];
  images?: string[];
  cardWidth?: number;
  cardHeight?: number;
  imageWidth?: number;
  imageHeight?: number;
  gap?: number;
  parallaxIntensity?: number; // 0 to 1
  uvScale?: number;
  lerp?: number; // 0 to 1
  autoplaySpeed?: number; // px/s
  loop?: boolean;
  dragSensitivity?: number;
  wheelSensitivity?: number;
  className?: string;
  onItemClick?: (item: ParallaxCarouselItem, index: number) => void;
}

export interface ParallaxCarouselRef {
  scrollToIndex: (index: number) => void;
  reset: () => void;
  next: () => void;
  prev: () => void;
}

export const ParallaxCarousel = forwardRef<
  ParallaxCarouselRef,
  ParallaxCarouselProps
>(function ParallaxCarousel(
  {
    items = [],
    images = [],
    cardWidth = 310,
    cardHeight = 440,
    imageWidth,
    imageHeight,
    gap = 24,
    parallaxIntensity = 0.45,
    lerp = 0.09,
    autoplaySpeed = 16,
    loop = true,
    dragSensitivity = 1.15,
    wheelSensitivity = 0.85,
    className = "",
    onItemClick,
  },
  ref
) {
  const effectiveWidth = imageWidth || cardWidth;
  const effectiveHeight = imageHeight || cardHeight;

  // Normalize items
  const baseItems: ParallaxCarouselItem[] =
    items.length > 0
      ? items
      : images.map((img, i) => ({
          id: `item-${i}`,
          name: `Template ${i + 1}`,
          image: img,
          href: "/resume/builder",
        }));

  // Duplicate items for infinite seamless looping
  const displayItems = loop && baseItems.length > 0
    ? [...baseItems, ...baseItems, ...baseItems]
    : baseItems;

  const count = displayItems.length;
  const singleLoopWidth = baseItems.length * (effectiveWidth + gap);

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [currentOffset, setCurrentOffset] = useState<number>(loop ? singleLoopWidth : 0);
  const currentOffsetRef = useRef<number>(loop ? singleLoopWidth : 0);
  const targetOffsetRef = useRef<number>(loop ? singleLoopWidth : 0);
  const velocityRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const isHoveredRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartOffsetRef = useRef<number>(0);
  const lastDragXRef = useRef<number>(0);
  const lastDragTimeRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);

  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [viewportWidth, setViewportWidth] = useState<number>(1200);
  const [activeCenterIdx, setActiveCenterIdx] = useState<number>(0);

  // Resize listener
  useEffect(() => {
    const updateVp = () => {
      if (containerRef.current) {
        setViewportWidth(containerRef.current.clientWidth);
      }
    };
    updateVp();
    window.addEventListener("resize", updateVp);
    return () => window.removeEventListener("resize", updateVp);
  }, []);

  // Expose Imperative API
  useImperativeHandle(
    ref,
    () => ({
      scrollToIndex: (index: number) => {
        const target = index * (effectiveWidth + gap);
        targetOffsetRef.current = target;
      },
      reset: () => {
        targetOffsetRef.current = loop ? singleLoopWidth : 0;
        currentOffsetRef.current = loop ? singleLoopWidth : 0;
        velocityRef.current = 0;
        setCurrentOffset(loop ? singleLoopWidth : 0);
      },
      next: () => {
        targetOffsetRef.current += (effectiveWidth + gap) * 1.5;
      },
      prev: () => {
        targetOffsetRef.current -= (effectiveWidth + gap) * 1.5;
      },
    }),
    [effectiveWidth, gap, loop, singleLoopWidth]
  );

  // Animation frame physics loop (Autoplay, Lerping, Seamless Infinite Wrapping)
  useEffect(() => {
    let animId: number;

    const tick = (time: number) => {
      const dt = lastFrameTimeRef.current ? Math.min((time - lastFrameTimeRef.current) / 1000, 0.1) : 0.016;
      lastFrameTimeRef.current = time;

      // Autoplay drift when idle
      if (!isDraggingRef.current && !isHoveredRef.current && autoplaySpeed > 0) {
        targetOffsetRef.current += autoplaySpeed * dt;
      }

      // Smooth lerp toward target
      const diff = targetOffsetRef.current - currentOffsetRef.current;
      currentOffsetRef.current += diff * lerp;

      // Infinite loop wrap check
      if (loop && singleLoopWidth > 0) {
        if (currentOffsetRef.current >= singleLoopWidth * 2) {
          currentOffsetRef.current -= singleLoopWidth;
          targetOffsetRef.current -= singleLoopWidth;
        } else if (currentOffsetRef.current < singleLoopWidth * 0.5) {
          currentOffsetRef.current += singleLoopWidth;
          targetOffsetRef.current += singleLoopWidth;
        }
      }

      setCurrentOffset(currentOffsetRef.current);

      // Track active center card
      const centerPos = currentOffsetRef.current + viewportWidth / 2;
      const rawIdx = Math.floor(centerPos / (effectiveWidth + gap));
      const modIdx = ((rawIdx % baseItems.length) + baseItems.length) % baseItems.length;
      setActiveCenterIdx(modIdx);

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [autoplaySpeed, baseItems.length, effectiveWidth, gap, lerp, loop, singleLoopWidth, viewportWidth]);

  // Pointer Drag Handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = targetOffsetRef.current;
    lastDragXRef.current = e.clientX;
    lastDragTimeRef.current = performance.now();
    velocityRef.current = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    targetOffsetRef.current = dragStartOffsetRef.current - dx * dragSensitivity;

    const now = performance.now();
    const dt = Math.max(now - lastDragTimeRef.current, 1);
    const dragDelta = e.clientX - lastDragXRef.current;
    velocityRef.current = (dragDelta / dt) * 1000;
    lastDragXRef.current = e.clientX;
    lastDragTimeRef.current = now;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }

    // Apply release momentum
    if (Math.abs(velocityRef.current) > 80) {
      targetOffsetRef.current -= velocityRef.current * 0.3 * dragSensitivity;
    }
  };

  // Mouse wheel horizontal scrolling
  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      targetOffsetRef.current += e.deltaX * wheelSensitivity;
    } else if (e.shiftKey) {
      e.preventDefault();
      targetOffsetRef.current += e.deltaY * wheelSensitivity;
    }
  };

  return (
    <div
      className={`relative w-full select-none ${className}`}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onWheel={handleWheel}
    >
      {/* ── Carousel Viewport Container ── */}
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        } py-4`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Horizontal Track */}
        <div
          ref={trackRef}
          className="flex items-start will-change-transform"
          style={{
            gap: `${gap}px`,
            transform: `translate3d(${-currentOffset}px, 0, 0)`,
          }}
        >
          {displayItems.map((item, idx) => {
            // Compute card center relative to viewport center
            const cardX = idx * (effectiveWidth + gap) - currentOffset + effectiveWidth / 2;
            const distFromCenter = cardX - viewportWidth / 2;
            const normalizedDist = Math.max(-1.5, Math.min(1.5, distFromCenter / (viewportWidth / 2)));
            
            // Smooth Parallax Counter-Shift inside the resume preview
            const innerParallaxShift = -normalizedDist * (parallaxIntensity * 32);

            return (
              <div
                key={`${item.id}-${idx}`}
                style={{
                  width: `${effectiveWidth}px`,
                  minWidth: `${effectiveWidth}px`,
                }}
                className="group shrink-0 flex flex-col justify-between transition-all duration-200"
              >
                {/* ── A4 Resume Card Surface ── */}
                <div
                  style={{
                    width: `${effectiveWidth}px`,
                    height: `${effectiveHeight}px`,
                  }}
                  className="relative rounded-2xl overflow-hidden bg-white border border-[#E4E0DD] shadow-[0_8px_24px_rgba(0,0,0,0.06)] group-hover:border-[#6941F5]/40 group-hover:shadow-[0_16px_36px_rgba(45, 7, 21,0.12)] transition-all duration-300 flex flex-col cursor-pointer"
                >
                  {/* High-Resolution Resume Preview Canvas with Parallax Counter-Shift */}
                  <div
                    className="relative w-full h-full overflow-hidden bg-[#FAF8FF] flex items-center justify-center pointer-events-none select-none"
                  >
                    <img
                      src={item.image || `/templates/previews/${item.id}.svg`}
                      alt={item.name}
                      draggable={false}
                      className="w-full h-full object-cover object-top select-none pointer-events-none will-change-transform bg-white"
                      style={{
                        transform: `translateX(${innerParallaxShift}px) scale(1.05)`,
                        transition: isDragging ? "none" : "transform 0.08s ease-out",
                      }}
                      loading="eager"
                    />
                  </div>

                  {/* Top Left ATS Compliance Badge */}
                  {item.atsScore && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-mono font-bold uppercase bg-white/95 text-[#16A34A] border border-emerald-200/80 shadow-xs backdrop-blur-xs">
                        <ShieldCheck size={12} strokeWidth={2.4} />
                        <span>{item.atsScore}</span>
                      </span>
                    </div>
                  )}

                  {/* Top Right Category Pill */}
                  {item.category && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="inline-flex items-center px-2 py-0.8 rounded-full text-[10px] font-semibold bg-black/65 text-white backdrop-blur-xs shadow-xs">
                        {item.category}
                      </span>
                    </div>
                  )}

                  {/* Dark Glass Hover Overlay with "Use Template" CTA */}
                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-3 p-6 z-20">
                    <Link
                      href={item.href || `/resume/builder?template=${item.id}`}
                      onClick={(e) => {
                        if (onItemClick) {
                          e.preventDefault();
                          onItemClick(item, idx);
                        }
                      }}
                      className="no-underline inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#7D0020] text-white text-xs font-bold tracking-tight shadow-xl transition-all scale-95 group-hover:scale-100"
                    >
                      <span>Use Template</span>
                      <ArrowRight size={13} />
                    </Link>
                    <span className="text-[11.5px] font-medium text-white/95 text-center leading-snug drop-shadow-sm">
                      {item.tagline || "ATS-verified single & double column design"}
                    </span>
                  </div>
                </div>

                {/* ── Bottom Card Meta ── */}
                <div className="pt-3 px-1 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="text-[14px] font-bold text-[#181818] tracking-tight truncate group-hover:text-[#6941F5] transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-[11.5px] text-[#6E6E6E] truncate mt-0.5">
                      {item.description || item.category || "Professional ATS Resume"}
                    </p>
                  </div>

                  <Link
                    href={item.href || `/resume/builder?template=${item.id}`}
                    onClick={(e) => {
                      if (onItemClick) {
                        e.preventDefault();
                        onItemClick(item, idx);
                      }
                    }}
                    className="no-underline shrink-0 text-xs font-bold text-[#17143F] hover:underline inline-flex items-center gap-1 mt-0.5"
                  >
                    <span>Select</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Navigation Arrows & Controls ── */}
      <div className="mt-3 flex items-center justify-between px-2 sm:px-4">
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={() => {
            targetOffsetRef.current -= (effectiveWidth + gap) * 1.5;
          }}
          className="w-10 h-10 rounded-full bg-white border border-[#E6E2DF] text-[#181818] hover:text-[#6941F5] hover:border-[#6941F5]/40 shadow-xs flex items-center justify-center transition-all cursor-pointer group active:scale-95"
          aria-label="Previous template"
        >
          <ChevronLeft
            size={18}
            className="group-hover:-translate-x-0.5 transition-transform"
          />
        </button>

        {/* Drag Hint & Position Counter */}
        <div className="flex items-center gap-3 text-xs text-[#8A8A8A] font-medium">
          <span className="hidden sm:inline font-mono text-[11.5px] font-bold text-[#17143F]">
            {activeCenterIdx + 1} / {baseItems.length}
          </span>
          <span className="w-1 h-1 rounded-full bg-[#D5D0CC]" />
          <span className="text-[12px] text-[#6E6E6E]">
            Drag horizontally • Wheel scroll • Click card to use
          </span>
        </div>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={() => {
            targetOffsetRef.current += (effectiveWidth + gap) * 1.5;
          }}
          className="w-10 h-10 rounded-full bg-white border border-[#E6E2DF] text-[#181818] hover:text-[#6941F5] hover:border-[#6941F5]/40 shadow-xs flex items-center justify-center transition-all cursor-pointer group active:scale-95"
          aria-label="Next template"
        >
          <ChevronRight
            size={18}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </button>
      </div>
    </div>
  );
});

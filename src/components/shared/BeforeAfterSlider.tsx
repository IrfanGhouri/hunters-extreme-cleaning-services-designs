"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BEFORE_AFTER_PAIRS, type BeforeAfterPair } from "@/data/site-data";
import { SliderArrowsIcon } from "./MinimalIcons";

interface BeforeAfterSliderProps {
  pairs?: BeforeAfterPair[];
  accentBgClass?: string;
  accentTextClass?: string;
  activeTabClass?: string;
  inactiveTabClass?: string;
  roundedClass?: string;
  darkSurface?: boolean;
}

export function BeforeAfterSlider({
  pairs = BEFORE_AFTER_PAIRS,
  accentBgClass = "bg-neutral-900",
  accentTextClass = "text-white",
  activeTabClass = "bg-neutral-900 text-white",
  inactiveTabClass = "bg-neutral-100 text-neutral-700 hover:bg-neutral-200",
  roundedClass = "rounded-xl",
  darkSurface = false,
}: BeforeAfterSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(50);

  const current = pairs[activeIndex] ?? pairs[0];

  return (
    <div className="w-full">
      {pairs.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-5">
          {pairs.map((pair, idx) => (
            <button
              key={pair.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setPosition(50);
              }}
              className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${roundedClass} ${
                idx === activeIndex ? activeTabClass : inactiveTabClass
              }`}
            >
              {pair.label}
            </button>
          ))}
        </div>
      )}

      <div
        className={`relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden select-none ${roundedClass} border ${
          darkSurface ? "border-white/15" : "border-black/10"
        }`}
      >
        {/* After image (full base) */}
        <Image
          src={current.afterImage}
          alt={current.afterAlt}
          fill
          sizes="(max-width: 768px) 100vw, 80vw"
          className="object-cover"
          priority={false}
        />

        {/* Before image (clipped left side) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={current.beforeImage}
            alt={current.beforeAlt}
            fill
            sizes="(max-width: 768px) 100vw, 80vw"
            className="object-cover"
            priority={false}
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-4 left-4 bg-black/70 text-white text-xs font-medium tracking-wide uppercase px-3 py-1.5 rounded">
          Before
        </span>
        <span className="pointer-events-none absolute top-4 right-4 bg-white/90 text-neutral-900 text-xs font-medium tracking-wide uppercase px-3 py-1.5 rounded">
          After
        </span>

        {/* Divider line + handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.45)]"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        >
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full ${accentBgClass} ${accentTextClass} flex items-center justify-center shadow-lg border-2 border-white`}
          >
            <SliderArrowsIcon className="w-5 h-5" />
          </div>
        </div>

        {/* Accessible range control */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label={`Slide to compare before and after for ${current.label}`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="ba-range absolute inset-0 w-full h-full z-10 m-0"
        />
      </div>

      <p
        className={`mt-3 text-sm leading-relaxed ${
          darkSurface ? "text-white/75" : "text-neutral-600"
        }`}
      >
        {current.caption} Drag the handle left or right to compare.
      </p>
    </div>
  );
}

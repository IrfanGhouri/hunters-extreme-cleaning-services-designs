"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface GsapMarqueeProps {
  items: readonly string[];
  highlightCity: string;
  direction?: "left" | "right";
  duration?: number;
  containerClass?: string;
  itemClass?: string;
  highlightClass?: string;
  separator?: string;
  separatorClass?: string;
}

export function GsapMarquee({
  items,
  highlightCity,
  direction = "left",
  duration = 28,
  containerClass = "",
  itemClass = "text-lg sm:text-xl font-heading font-semibold",
  highlightClass = "underline underline-offset-4",
  separator = "•",
  separatorClass = "opacity-40 mx-5",
}: GsapMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (direction === "left") {
        tweenRef.current = gsap.fromTo(
          track,
          { xPercent: 0 },
          {
            xPercent: -50,
            duration,
            ease: "none",
            repeat: -1,
          }
        );
      } else {
        tweenRef.current = gsap.fromTo(
          track,
          { xPercent: -50 },
          {
            xPercent: 0,
            duration,
            ease: "none",
            repeat: -1,
          }
        );
      }
    }, track);

    return () => {
      ctx.revert();
    };
  }, [direction, duration]);

  const repeated = [...items, ...items];

  return (
    <div
      className={`overflow-hidden w-full select-none ${containerClass}`}
      onMouseEnter={() => tweenRef.current?.timeScale(0.35)}
      onMouseLeave={() => tweenRef.current?.timeScale(1)}
    >
      <div ref={trackRef} className="marquee-track items-center">
        {repeated.map((area, i) => {
          const isPrimary =
            area.toLowerCase() === highlightCity.toLowerCase();
          return (
            <div
              key={`${area}-${i}`}
              className="flex items-center shrink-0"
              aria-hidden={i >= items.length}
            >
              <span className={`${itemClass} ${isPrimary ? highlightClass : ""}`}>
                {area}
              </span>
              <span className={separatorClass} aria-hidden="true">
                {separator}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCATION_ROUTES } from "@/data/site-data";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "./MinimalIcons";

export function LocationSwitcher() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const activeIndex = LOCATION_ROUTES.findIndex((route) => {
    if (route.slug === "puyallup") {
      return pathname === "/" || pathname === "/puyallup";
    }
    return pathname === route.href;
  });

  const currentIdx = activeIndex === -1 ? 0 : activeIndex;
  const current = LOCATION_ROUTES[currentIdx];
  const prev =
    LOCATION_ROUTES[
      (currentIdx - 1 + LOCATION_ROUTES.length) % LOCATION_ROUTES.length
    ];
  const next = LOCATION_ROUTES[(currentIdx + 1) % LOCATION_ROUTES.length];

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[90] flex flex-col items-center"
      aria-label="Switch homepage location design"
    >
      {open && (
        <div className="mb-2 bg-black/95 backdrop-blur-md text-white rounded-2xl p-1.5 shadow-2xl border border-[#ffd700]/35 flex flex-wrap justify-center gap-1 max-w-[92vw]">
          {LOCATION_ROUTES.map((route, idx) => {
            const isActive = idx === currentIdx;
            return (
              <Link
                key={route.slug}
                href={route.href}
                onClick={() => setOpen(false)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-[#ffd700] text-black font-semibold"
                    : "text-white/80 hover:text-[#ffd700] hover:bg-white/10"
                }`}
              >
                {idx + 1}. {route.designLabel}
              </Link>
            );
          })}
        </div>
      )}

      <div className="flex items-center bg-black/95 backdrop-blur-md text-white rounded-full shadow-xl border border-[#ffd700]/40 p-1">
        <Link
          href={prev.href}
          aria-label={`Previous design: ${prev.designLabel}`}
          onClick={() => setOpen(false)}
          className="p-2 rounded-full text-white/75 hover:text-[#ffd700] hover:bg-white/10 transition-colors"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="px-3 py-1.5 flex items-center gap-2 text-xs sm:text-sm font-medium tracking-tight cursor-pointer whitespace-nowrap"
          aria-expanded={open}
        >
          <span className="text-white/60">Design {currentIdx + 1}/5:</span>
          <span className="text-[#ffd700] font-semibold">{current.designLabel}</span>
          <ChevronDownIcon
            className={`w-3.5 h-3.5 text-[#ffd700] transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        <Link
          href={next.href}
          aria-label={`Next design: ${next.designLabel}`}
          onClick={() => setOpen(false)}
          className="p-2 rounded-full text-white/75 hover:text-[#ffd700] hover:bg-white/10 transition-colors"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

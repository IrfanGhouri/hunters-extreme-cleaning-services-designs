"use client";

import React, { useState } from "react";
import type { FaqItem } from "@/data/site-data";
import { ChevronDownIcon } from "./MinimalIcons";

interface FaqAccordionProps {
  items: FaqItem[];
  borderClass?: string;
  questionClass?: string;
  answerClass?: string;
  itemBgClass?: string;
}

export function FaqAccordion({
  items,
  borderClass = "border-neutral-200",
  questionClass = "text-neutral-900",
  answerClass = "text-neutral-600",
  itemBgClass = "",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-transparent space-y-0">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`border-b ${borderClass} ${itemBgClass}`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span
                className={`font-heading font-semibold text-base sm:text-lg leading-snug ${questionClass}`}
              >
                {item.question}
              </span>
              <ChevronDownIcon
                className={`w-5 h-5 shrink-0 transition-transform duration-300 ${questionClass} ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100 pb-5"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className={`text-sm sm:text-base leading-relaxed pr-6 ${answerClass}`}>
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

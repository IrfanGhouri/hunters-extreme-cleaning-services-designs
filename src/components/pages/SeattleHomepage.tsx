"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTACT, SERVICE_AREAS_BY_CITY } from "@/data/site-data";
import { CITY_CONTENT } from "@/data/city-content";
import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { GoogleMapEmbed } from "@/components/shared/GoogleMapEmbed";
import { GsapMarquee } from "@/components/shared/GsapMarquee";
import {
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/shared/MinimalIcons";

gsap.registerPlugin(ScrollTrigger);

export function SeattleHomepage() {
  const { services, steps, beforeAfter, faqs } = CITY_CONTENT.seattle;
  const pageRef = useRef<HTMLDivElement>(null);
  const sheetBackdropRef = useRef<HTMLDivElement>(null);
  const sheetPanelRef = useRef<HTMLDivElement>(null);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // GSAP scroll animations
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".sea-hero-anim", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".sea-service-card", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".sea-services-grid",
          start: "top 84%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".sea-reveal").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const hasMountedMenu = useRef(false);

  // UNIQUE MOBILE MENU #4: Floating Bottom-Sheet Card Expansion
  useEffect(() => {
    const backdrop = sheetBackdropRef.current;
    const panel = sheetPanelRef.current;
    if (!backdrop || !panel) return;

    if (!hasMountedMenu.current) {
      hasMountedMenu.current = true;
      gsap.set(backdrop, { autoAlpha: 0, pointerEvents: "none" });
      gsap.set(panel, { yPercent: 100, autoAlpha: 0, pointerEvents: "none" });
      return;
    }

    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      const tl = gsap.timeline();
      tl.set([backdrop, panel], { pointerEvents: "auto" })
        .set(panel, { autoAlpha: 1 })
        .to(backdrop, { autoAlpha: 1, duration: 0.3 }, 0)
        .fromTo(
          panel,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.52, ease: "power4.out" },
          0.06
        );
    } else {
      document.body.style.overflow = "";
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set([backdrop, panel], {
            autoAlpha: 0,
            pointerEvents: "none",
          });
        },
      });
      tl.to(panel, { yPercent: 100, duration: 0.35, ease: "power3.in" }).to(
        backdrop,
        { autoAlpha: 0, duration: 0.22 },
        "-=0.18"
      );
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const [leadService, ...gridServices] = services;

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F6F5F2] text-[#141816]">
      {/* 1. HEADER — Crisp Minimal Editorial Bar */}
      <header className="sticky top-0 z-50 bg-[#F6F5F2]/95 backdrop-blur-md border-b border-[#DCDAD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
          <a href="#top" className="flex items-baseline gap-2.5">
            <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight text-[#141816]">
              {CONTACT.brandName}
            </span>
            <span className="hidden sm:inline text-xs uppercase tracking-[0.18em] text-[#5C635F]">
              Seattle
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#2E3430]"
          >
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen(true)}
                aria-expanded={dropdownOpen}
                className="flex items-center gap-1.5 py-2 hover:text-[#141816] cursor-pointer"
              >
                <span>Services</span>
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="bg-white border border-[#DCDAD3] shadow-lg py-2">
                    {services.map((service) => (
                      <a
                        key={service.id}
                        href="#services"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 text-sm text-[#2E3430] hover:bg-[#F6F5F2] hover:text-[#2E5339]"
                      >
                        {service.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a href="#areas" className="hover:text-[#2E5339]">
              Areas
            </a>
            <a href="#steps" className="hover:text-[#2E5339]">
              Process
            </a>
            <a href="#about" className="hover:text-[#2E5339]">
              About
            </a>
            <a href="#before-after" className="hover:text-[#2E5339]">
              Before &amp; After
            </a>
            <a href="#faq" className="hover:text-[#2E5339]">
              FAQ
            </a>
          </nav>

          <div className="hidden lg:block">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center bg-[#141816] hover:bg-[#2E5339] text-white font-semibold text-sm px-6 py-3 transition-colors"
            >
              {CONTACT.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open Seattle menu"
            className="lg:hidden p-2.5 text-[#141816] hover:bg-black/5 cursor-pointer"
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* UNIQUE MOBILE MENU #4: Bottom-Sheet Card Expansion */}
      <div
        ref={sheetBackdropRef}
        onClick={() => setMobileOpen(false)}
        className="fixed inset-0 z-[95] bg-black/50 backdrop-blur-[2px] lg:hidden invisible pointer-events-none"
      />
      <div
        ref={sheetPanelRef}
        className="fixed left-0 right-0 bottom-0 z-[100] bg-white text-[#141816] rounded-t-3xl shadow-2xl max-h-[86vh] overflow-y-auto px-6 pt-4 pb-8 lg:hidden invisible pointer-events-none"
      >
        <div className="w-12 h-1.5 rounded-full bg-[#D7D5CE] mx-auto mb-5" />
        <div className="flex items-center justify-between pb-4 border-b border-[#EAE8E1]">
          <div>
            <p className="font-heading font-bold text-base">
              {CONTACT.brandName}
            </p>
            <p className="text-xs text-[#606763]">Seattle, Washington</p>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="p-2 rounded-full bg-[#F2F1EC] text-[#141816] cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 space-y-1">
          <div className="border-b border-[#F0EFEA] pb-3">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((v) => !v)}
              className="w-full py-2 flex items-center justify-between font-heading font-semibold text-lg cursor-pointer"
            >
              <span>Services</span>
              <ChevronDownIcon
                className={`w-5 h-5 transition-transform ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="grid grid-cols-2 gap-2 pt-2">
                {services.map((s) => (
                  <a
                    key={s.id}
                    href="#services"
                    onClick={() => setMobileOpen(false)}
                    className="text-sm bg-[#F6F5F2] text-[#2A302C] px-3 py-2.5 rounded-lg"
                  >
                    {s.title}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-3">
            {[
              { label: "Service Areas", href: "#areas" },
              { label: "4 Steps", href: "#steps" },
              { label: "About Us", href: "#about" },
              { label: "Why Choose Us", href: "#why-us" },
              { label: "Before & After", href: "#before-after" },
              { label: "FAQs", href: "#faq" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-heading font-semibold text-base py-2.5 text-[#141816] hover:text-[#2E5339]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-[#EAE8E1] grid grid-cols-1 gap-2.5">
          <a
            href={CONTACT.phoneHref}
            className="w-full text-center bg-[#2E5339] text-white font-semibold py-3.5 rounded-xl"
          >
            Call {CONTACT.phoneDisplay}
          </a>
          <a
            href={CONTACT.emailHref}
            className="w-full text-center text-sm text-[#4F5652] py-2"
          >
            {CONTACT.email}
          </a>
        </div>
      </div>

      {/* 2. HERO SECTION — High-Contrast Urban Editorial Grid */}
      <section id="top" className="pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[#DCDAD3] items-end">
            <div className="lg:col-span-8">
              <p className="sea-hero-anim text-xs font-semibold uppercase tracking-[0.2em] text-[#2E5339]">
                Seattle Cleaning &amp; Moving
              </p>
              <h1 className="sea-hero-anim mt-4 font-heading font-extrabold text-3xl sm:text-5xl lg:text-[3.6rem] leading-[1.07] tracking-tight text-[#141816]">
                Quiet, thorough cleaning for Seattle homes and offices.
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="sea-hero-anim text-base leading-relaxed text-[#49504C]">
                Townhomes, condos, family houses, and local workspaces &mdash;
                cleaned cleanly and on schedule by a dependable local crew.
              </p>
              <div className="sea-hero-anim mt-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center justify-center bg-[#2E5339] hover:bg-[#223F2B] text-white font-semibold text-sm px-6 py-3.5 transition-colors"
                >
                  Call {CONTACT.phoneDisplay}
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center border border-[#141816] text-[#141816] hover:bg-[#141816] hover:text-white font-semibold text-sm px-6 py-3.5 transition-colors"
                >
                  View Services
                </a>
              </div>
            </div>
          </div>

          <div className="sea-hero-anim mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-9 relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden border border-[#DCDAD3]">
              <Image
                src="/images/hero-seattle.jpg"
                alt="Clean contemporary Seattle townhome living room with large windows"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 75vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-3 bg-white border border-[#DCDAD3] p-6 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#5C635F]">
                  Direct Booking
                </p>
                <p className="mt-3 font-heading font-bold text-lg text-[#141816]">
                  No call centers or third-party dispatch.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4E5551]">
                  Tell us your Seattle neighborhood, room count, and preferred
                  day. We reply promptly with a clear quote.
                </p>
              </div>
              <div className="pt-4 border-t border-[#EAE8E1] space-y-1.5 text-sm">
                <a
                  href={CONTACT.phoneHref}
                  className="block font-semibold text-[#141816] hover:text-[#2E5339]"
                >
                  {CONTACT.phoneDisplay}
                </a>
                <a
                  href={CONTACT.emailHref}
                  className="block text-[#4E5551] hover:text-[#2E5339] break-all"
                >
                  {CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICE AREAS — High-Contrast Dark Ink Marquee */}
      <section id="areas" className="bg-[#141816] text-white py-9 sm:py-11">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-xs uppercase tracking-[0.2em] text-white/60">
            Seattle Neighborhoods &amp; Service Areas
          </p>
          <p className="text-xs sm:text-sm text-white/75">
            West Seattle to Ballard, Queen Anne to Beacon Hill &amp; beyond
          </p>
        </div>

        <GsapMarquee
          items={SERVICE_AREAS_BY_CITY.seattle}
          highlightCity="Seattle"
          duration={26}
          itemClass="font-heading font-bold text-xl sm:text-3xl tracking-tight text-white/85"
          highlightClass="bg-[#2E5339] text-white px-4 py-1"
          separator="—"
          separatorClass="mx-5 text-white/30"
        />
      </section>

      {/* 4. SERVICES — Asymmetric Editorial Showcase (1 Lead + 2x2 Grid) */}
      <section id="services" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="sea-reveal max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2E5339]">
              What We Offer
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#141816]">
              Five focused services for city living and workspaces.
            </h2>
          </div>

          <div className="sea-services-grid mt-10 space-y-6">
            {/* Lead Full-Width Card */}
            <article className="sea-service-card bg-white border border-[#DCDAD3] grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 relative min-h-[250px] sm:min-h-[340px]">
                <Image
                  src={leadService.image}
                  alt={leadService.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2E5339]">
                    01 &mdash; Most Requested
                  </span>
                  <h3 className="mt-2 font-heading font-bold text-2xl sm:text-3xl text-[#141816]">
                    {leadService.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#49504C]">
                    {leadService.details}
                  </p>
                  <ul className="mt-5 space-y-1.5 text-sm text-[#242A26]">
                    {leadService.highlights.map((h) => (
                      <li key={h}>&mdash; {h}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7">
                  <a
                    href={CONTACT.phoneHref}
                    className="inline-flex items-center justify-center bg-[#141816] hover:bg-[#2E5339] text-white font-semibold text-sm px-6 py-3 transition-colors"
                  >
                    Schedule {leadService.title}
                  </a>
                </div>
              </div>
            </article>

            {/* 2x2 Grid for Remaining 4 Services */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {gridServices.map((service, idx) => (
                <article
                  key={service.id}
                  className="sea-service-card bg-white border border-[#DCDAD3] flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2E5339]">
                        0{idx + 2}
                      </span>
                      <h3 className="mt-1.5 font-heading font-bold text-xl sm:text-2xl text-[#141816]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#49504C]">
                        {service.shortDesc}
                      </p>
                      <ul className="mt-4 pt-4 border-t border-[#ECEAE3] space-y-1.5 text-sm text-[#242A26]">
                        {service.highlights.map((h) => (
                          <li key={h}>&mdash; {h}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4 SIMPLE STEPS — Interactive Step Strip */}
      <section
        id="steps"
        className="py-16 sm:py-24 bg-white border-y border-[#DCDAD3]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="sea-reveal max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2E5339]">
              How It Works
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#141816]">
              Four steady steps from inquiry to walkthrough.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#DCDAD3]">
            {steps.map((step, idx) => {
              const isSelected = idx === activeStepIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`text-left p-6 sm:p-8 border-r border-b border-[#DCDAD3] transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#141816] text-white"
                      : "bg-white hover:bg-[#F6F5F2] text-[#141816]"
                  }`}
                >
                  <span
                    className={`font-heading font-bold text-2xl ${
                      isSelected ? "text-[#92C4A0]" : "text-[#2E5339]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-heading font-bold text-lg">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isSelected ? "text-white/80" : "text-[#49504C]"
                    }`}
                  >
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ABOUT US */}
      <section id="about" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="sea-reveal lg:col-span-6 order-2 lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2E5339]">
              About Hunter&apos;s Extreme
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#141816] leading-tight">
              Built around respect for your home and your time.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#49504C]">
              City schedules fill up quickly. Whether you live in a West Seattle
              bungalow, a Ballard townhome, or manage an office near downtown,
              you want a crew that arrives ready, works quietly, and leaves the
              space noticeably fresh.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#49504C]">
              We bring our own gear, work carefully around wood floors and
              stone counters, and stay easy to reach by phone or email.
            </p>
          </div>

          <div className="sea-reveal lg:col-span-6 order-1 lg:order-2">
            <div className="relative aspect-[4/3] border border-[#DCDAD3] overflow-hidden">
              <Image
                src="/images/about-team.jpg"
                alt="Hunter's Extreme cleaner carefully wiping a wood counter"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US + REAL GOOGLE MAP */}
      <section
        id="why-us"
        className="py-16 sm:py-24 bg-white border-y border-[#DCDAD3]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="sea-reveal border border-[#DCDAD3] grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2E5339]">
                  Why Choose Us
                </p>
                <h2 className="mt-3 font-heading font-bold text-2xl sm:text-3xl text-[#141816]">
                  Reliable cleaning across Seattle neighborhoods.
                </h2>

                <dl className="mt-8 space-y-5">
                  {[
                    {
                      term: "Clear arrival windows",
                      desc: "We communicate ahead of arrival and respect building access or parking instructions.",
                    },
                    {
                      term: "Move-out inspection ready",
                      desc: "Detailed attention to appliances, drawers, tracks, and carpets when leases end.",
                    },
                    {
                      term: "Commercial after-hours care",
                      desc: "Tidy offices and studios cleaned outside your workday so nobody is interrupted.",
                    },
                    {
                      term: "Straightforward local pricing",
                      desc: "Clear quotes upfront with no surprise add-ons when the job finishes.",
                    },
                  ].map((item) => (
                    <div
                      key={item.term}
                      className="pt-4 border-t border-[#ECEAE3] first:border-t-0 first:pt-0"
                    >
                      <dt className="font-heading font-semibold text-base text-[#141816]">
                        {item.term}
                      </dt>
                      <dd className="mt-1 text-sm text-[#49504C] leading-relaxed">
                        {item.desc}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[340px] lg:min-h-[480px] border-t lg:border-t-0 lg:border-l border-[#DCDAD3]">
              <GoogleMapEmbed
                query="Seattle, WA"
                title="Hunter's Extreme service area map centered on Seattle, WA"
                className="w-full h-full min-h-[340px] sm:min-h-[440px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. BEFORE & AFTER */}
      <section id="before-after" className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="sea-reveal max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2E5339]">
              Before &amp; After
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#141816]">
              Honest results you can inspect up close.
            </h2>
          </div>

          <div className="sea-reveal">
            <BeforeAfterSlider
              pairs={beforeAfter}
              accentBgClass="bg-[#2E5339]"
              accentTextClass="text-white"
              activeTabClass="bg-[#141816] text-white"
              inactiveTabClass="bg-white border border-[#DCDAD3] text-[#141816] hover:bg-[#ECEAE3]"
              roundedClass="rounded-none"
            />
          </div>
        </div>
      </section>

      {/* 9. FAQS */}
      <section
        id="faq"
        className="py-16 sm:py-24 bg-white border-t border-[#DCDAD3]"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="sea-reveal mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2E5339]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#141816]">
              Quick details before we come by.
            </h2>
          </div>

          <div className="sea-reveal">
            <FaqAccordion
              items={faqs}
              borderClass="border-[#DCDAD3]"
              questionClass="text-[#141816]"
              answerClass="text-[#49504C]"
            />
          </div>
        </div>
      </section>

      {/* 10. CALL TO ACTION */}
      <section className="bg-[#2E5339] text-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-heading font-bold text-2xl sm:text-4xl leading-tight">
              Ready for a clean start in Seattle?
            </h2>
            <p className="mt-3 text-base sm:text-lg text-white/85">
              Call or email Hunter&apos;s Extreme for a clear quote and open
              dates.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center bg-white text-[#141816] hover:bg-[#F0EFEA] font-semibold px-7 py-4 transition-colors"
            >
              Call {CONTACT.phoneDisplay}
            </a>
            <a
              href={CONTACT.emailHref}
              className="inline-flex items-center justify-center border border-white/50 hover:bg-white/10 text-white font-semibold px-7 py-4 transition-colors"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="bg-[#141816] text-white/75 pt-14 pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <p className="font-heading font-bold text-lg text-white">
              {CONTACT.brandName}
            </p>
            <p className="mt-3 text-sm text-white/65 leading-relaxed">
              House cleaning, carpet cleaning, moving, move-out clean, and
              commercial cleaning serving Seattle, WA.
            </p>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-white">
              Services
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-white">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-white">
              Seattle Coverage
            </p>
            <p className="mt-3 text-sm text-white/65 leading-relaxed">
              West Seattle, Ballard, Queen Anne, Capitol Hill, Beacon Hill,
              Columbia City, and nearby King County neighborhoods.
            </p>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-white">
              Contact
            </p>
            <div className="mt-3 space-y-2 text-sm">
              <p>
                <a href={CONTACT.phoneHref} className="hover:text-white">
                  {CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={CONTACT.emailHref} className="hover:text-white break-all">
                  {CONTACT.email}
                </a>
              </p>
              <p className="text-white/55">{CONTACT.hours}</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-12 pt-6 border-t border-white/10 text-xs text-white/50 flex flex-col sm:flex-row justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} {CONTACT.brandName}</span>
          <span>Seattle, Washington</span>
        </div>
      </footer>
    </div>
  );
}

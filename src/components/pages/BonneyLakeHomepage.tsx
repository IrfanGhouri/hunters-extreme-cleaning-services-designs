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

export function BonneyLakeHomepage() {
  const { services, steps, beforeAfter, faqs } = CITY_CONTENT.bonneyLake;
  const pageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // GSAP scroll reveals
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".bl-hero-anim", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".bl-service-card", {
        y: 30,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".bl-services-wrap",
          start: "top 84%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".bl-reveal").forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.72,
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

  // UNIQUE MOBILE MENU #5: Full-overlay scale + fade with left-to-right staggered links
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (!hasMountedMenu.current) {
      hasMountedMenu.current = true;
      gsap.set(overlay, { autoAlpha: 0, scale: 0.94, pointerEvents: "none" });
      return;
    }

    const links = overlay.querySelectorAll(".bl-menu-item");

    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      const tl = gsap.timeline();
      tl.set(overlay, { pointerEvents: "auto" })
        .fromTo(
          overlay,
          { autoAlpha: 0, scale: 0.94 },
          { autoAlpha: 1, scale: 1, duration: 0.42, ease: "power3.out" }
        )
        .fromTo(
          links,
          { x: -24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.36,
            stagger: 0.055,
            ease: "power2.out",
          },
          "-=0.2"
        );
    } else {
      document.body.style.overflow = "";
      gsap.to(overlay, {
        autoAlpha: 0,
        scale: 0.96,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(overlay, { pointerEvents: "none" });
        },
      });
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const topThreeServices = services.slice(0, 3);
  const bottomTwoServices = services.slice(3, 5);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F9FAF8] text-[#1B2B2D]">
      {/* 1. HEADER — Soft Floating Rounded Bar */}
      <div className="sticky top-0 z-50 px-3 sm:px-6 pt-3">
        <header className="max-w-7xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl border border-[#DCE4E2] shadow-sm px-5 sm:px-7 h-18 flex items-center justify-between gap-6">
          <a href="#top" className="leading-none">
            <span className="font-heading font-bold text-lg sm:text-xl text-[#1E464A] block">
              {CONTACT.brandName}
            </span>
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#5B7275] mt-1 block">
              Bonney Lake, WA
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#2E4649]"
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
                className="flex items-center gap-1.5 py-2 hover:text-[#1E464A] cursor-pointer"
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
                  <div className="bg-white rounded-xl border border-[#DCE4E2] shadow-xl py-2">
                    {services.map((service) => (
                      <a
                        key={service.id}
                        href="#services"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 text-sm text-[#2E4649] hover:bg-[#EDF2F0] hover:text-[#1E464A]"
                      >
                        {service.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a href="#areas" className="hover:text-[#1E464A]">
              Service Areas
            </a>
            <a href="#steps" className="hover:text-[#1E464A]">
              4 Steps
            </a>
            <a href="#about" className="hover:text-[#1E464A]">
              About
            </a>
            <a href="#before-after" className="hover:text-[#1E464A]">
              Before &amp; After
            </a>
            <a href="#faq" className="hover:text-[#1E464A]">
              FAQs
            </a>
          </nav>

          <div className="hidden lg:block">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center bg-[#C88332] hover:bg-[#AE6F25] text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
            >
              {CONTACT.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open Bonney Lake menu"
            className="lg:hidden p-2.5 rounded-xl text-[#1E464A] hover:bg-[#EDF2F0] cursor-pointer"
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        </header>
      </div>

      {/* UNIQUE MOBILE MENU #5: Staggered Editorial Scale & Fade Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[100] bg-[#F9FAF8] text-[#1B2B2D] p-6 sm:p-8 flex flex-col justify-between lg:hidden overflow-y-auto invisible pointer-events-none"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#DCE4E2]">
          <div>
            <span className="font-heading font-bold text-lg text-[#1E464A] block">
              {CONTACT.brandName}
            </span>
            <span className="text-xs text-[#5B7275]">
              Bonney Lake &amp; Lake Tapps
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="p-2.5 rounded-xl bg-[#EDF2F0] text-[#1E464A] cursor-pointer"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="my-7 flex flex-col gap-3.5">
          <div className="bl-menu-item bg-white rounded-2xl border border-[#DCE4E2] p-4">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((v) => !v)}
              className="w-full flex items-center justify-between font-heading font-bold text-xl text-[#1E464A] cursor-pointer"
            >
              <span>Services</span>
              <ChevronDownIcon
                className={`w-5 h-5 transition-transform ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="mt-3 pt-3 border-t border-[#EDF2F0] flex flex-col gap-2">
                {services.map((s) => (
                  <a
                    key={s.id}
                    href="#services"
                    onClick={() => setMobileOpen(false)}
                    className="text-base text-[#365053] hover:text-[#C88332] py-1"
                  >
                    {s.title}
                  </a>
                ))}
              </div>
            )}
          </div>

          {[
            { label: "Service Areas", href: "#areas" },
            { label: "How It Works", href: "#steps" },
            { label: "About Us", href: "#about" },
            { label: "Why Choose Us", href: "#why-us" },
            { label: "Before & After", href: "#before-after" },
            { label: "FAQs", href: "#faq" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="bl-menu-item font-heading font-semibold text-2xl text-[#1E464A] hover:text-[#C88332] px-1"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="pt-5 border-t border-[#DCE4E2] space-y-2.5">
          <a
            href={CONTACT.phoneHref}
            className="block w-full text-center bg-[#C88332] text-white font-semibold py-3.5 rounded-xl"
          >
            Call {CONTACT.phoneDisplay}
          </a>
          <a
            href={CONTACT.emailHref}
            className="block w-full text-center text-sm text-[#4D6366] py-1.5"
          >
            {CONTACT.email}
          </a>
        </div>
      </div>

      {/* 2. HERO SECTION — Bright Airy Layered Neighborhood Hero */}
      <section id="top" className="pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="bl-hero-anim text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-[#4C6D70]">
              Bonney Lake &amp; Lake Tapps Local Crew
            </p>
            <h1 className="bl-hero-anim mt-4 font-heading font-bold text-3xl sm:text-5xl lg:text-[3.2rem] leading-[1.13] text-[#1E464A]">
              Fresh, cared-for homes around Bonney Lake.
            </h1>
            <p className="bl-hero-anim mt-5 text-base sm:text-lg leading-relaxed text-[#465D60] max-w-xl">
              Whether it is weekly house cleaning, deep carpet cleaning after
              wet Washington winters, or a careful local move, Hunter&apos;s
              Extreme shows up ready to help.
            </p>

            <div className="bl-hero-anim mt-8 flex flex-col sm:flex-row gap-3.5">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center justify-center bg-[#C88332] hover:bg-[#AE6F25] text-white font-semibold px-7 py-4 rounded-xl transition-colors"
              >
                Call {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.emailHref}
                className="inline-flex items-center justify-center border border-[#1E464A] text-[#1E464A] hover:bg-[#1E464A] hover:text-white font-semibold px-7 py-4 rounded-xl transition-colors"
              >
                Email for Pricing
              </a>
            </div>

            <div className="bl-hero-anim mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-[#DCE4E2] text-sm">
              <div>
                <p className="font-heading font-semibold text-[#1E464A]">
                  5 Services
                </p>
                <p className="text-xs text-[#5B7275] mt-0.5">
                  Cleaning &amp; Moving
                </p>
              </div>
              <div>
                <p className="font-heading font-semibold text-[#1E464A]">
                  Local Team
                </p>
                <p className="text-xs text-[#5B7275] mt-0.5">
                  Direct phone &amp; email
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-heading font-semibold text-[#1E464A]">
                  Clear Estimates
                </p>
                <p className="text-xs text-[#5B7275] mt-0.5">
                  Agreed upfront
                </p>
              </div>
            </div>
          </div>

          <div className="bl-hero-anim lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#DCE4E2] shadow-md">
              <Image
                src="/images/hero-bonney-lake.jpg"
                alt="Bright sunlit Bonney Lake family living space with clean carpet and hardwood floors"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Subtle layered secondary frame on desktop only */}
            <div className="hidden lg:block absolute -bottom-7 -left-7 w-52 aspect-[4/3] rounded-2xl overflow-hidden border-4 border-[#F9FAF8] shadow-xl">
              <Image
                src="/images/service-house-cleaning.jpg"
                alt="Clean kitchen island and dining space"
                fill
                sizes="220px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICE AREAS — Highlighted Lake Teal Marquee */}
      <section id="areas" className="bg-[#1E464A] text-white py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-xs uppercase tracking-[0.18em] text-[#B6D0D2]">
            Where We Drive Every Week
          </p>
          <p className="text-xs sm:text-sm text-[#DCE9EA]">
            Bonney Lake, Lake Tapps, Tehaleh, Sumner, and surrounding Pierce
            County
          </p>
        </div>

        <GsapMarquee
          items={SERVICE_AREAS_BY_CITY.bonneyLake}
          highlightCity="Bonney Lake"
          duration={29}
          itemClass="font-heading font-semibold text-xl sm:text-2xl text-white/85"
          highlightClass="bg-[#C88332] text-white px-4 py-1 rounded-full"
          separator="·"
          separatorClass="mx-5 text-[#7CA2A6]"
        />
      </section>

      {/* 4. SERVICES — 3-Up Top Row + 2-Up Wide Bottom Row */}
      <section id="services" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bl-reveal max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#4C6D70]">
              Our Services
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#1E464A]">
              Helpful residential &amp; commercial work for every season.
            </h2>
          </div>

          <div className="bl-services-wrap mt-10 space-y-6">
            {/* Top 3 vertical cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {topThreeServices.map((service) => (
                <article
                  key={service.id}
                  className="bl-service-card bg-white rounded-2xl border border-[#DCE4E2] overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading font-bold text-xl text-[#1E464A]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#465D60]">
                        {service.shortDesc}
                      </p>
                      <ul className="mt-4 pt-4 border-t border-[#EDF2F0] space-y-1.5 text-sm text-[#284043]">
                        {service.highlights.map((h) => (
                          <li key={h}>&mdash; {h}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom 2 wide side-by-side cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {bottomTwoServices.map((service) => (
                <article
                  key={service.id}
                  className="bl-service-card bg-white rounded-2xl border border-[#DCE4E2] overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5 relative min-h-[210px]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading font-bold text-xl text-[#1E464A]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#465D60]">
                        {service.details}
                      </p>
                      <ul className="mt-4 space-y-1.5 text-sm text-[#284043]">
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

      {/* 5. 4 SIMPLE STEPS — Staggered Airy Cards */}
      <section
        id="steps"
        className="py-16 sm:py-24 bg-[#EDF2F0] border-y border-[#DCE4E2]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bl-reveal text-center max-w-2xl mx-auto">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#4C6D70]">
              How It Works
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#1E464A]">
              Four easy steps from calling us to a finished home.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:pb-6">
            {steps.map((step, idx) => (
              <div
                key={step.number}
                className={`bl-reveal bg-white rounded-2xl p-6 sm:p-7 border border-[#DCE4E2] ${
                  idx % 2 === 1 ? "lg:translate-y-5" : ""
                }`}
              >
                <span className="inline-block font-heading font-bold text-sm px-3 py-1 rounded-full bg-[#EDF2F0] text-[#1E464A]">
                  Step {step.number}
                </span>
                <h3 className="mt-4 font-heading font-bold text-lg text-[#1E464A]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#465D60]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ABOUT US */}
      <section id="about" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="bl-reveal lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#DCE4E2]">
              <Image
                src="/images/about-team.jpg"
                alt="Friendly Hunter's Extreme team member cleaning a kitchen counter"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="bl-reveal lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#4C6D70]">
              About Us
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#1E464A] leading-tight">
              Neighborly help you feel comfortable inviting inside.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#465D60]">
              Around Bonney Lake, Tehaleh, and Lake Tapps, families juggle
              work, kids, pets, and weekend time outdoors. Hunter&apos;s
              Extreme steps in with steady, thorough cleaning and careful
              moving help so your weekends don&apos;t disappear into chores.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#465D60]">
              We don&apos;t rush through rooms or hide behind fine print. You
              always know who is coming, what is included, and how to reach us.
            </p>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US + REAL GOOGLE MAP */}
      <section
        id="why-us"
        className="py-16 sm:py-24 bg-white border-y border-[#DCE4E2]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="bl-reveal lg:col-span-5 bg-[#1E464A] text-white rounded-3xl p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#B6D0D2]">
                Why Local Families Call Back
              </p>
              <h2 className="mt-3 font-heading font-bold text-2xl sm:text-3xl leading-tight">
                Steady work across Bonney Lake &amp; East Pierce County.
              </h2>

              <ul className="mt-7 space-y-5">
                {[
                  {
                    t: "Family & pet mindful",
                    d: "We rinse carpets thoroughly and keep surfaces clean without overpowering fumes.",
                  },
                  {
                    t: "Dependable scheduling",
                    d: "Clear arrival windows that respect nap times, work calls, and moving trucks.",
                  },
                  {
                    t: "Complete move-out option",
                    d: "Move your belongings and deep clean the empty home with one local crew.",
                  },
                  {
                    t: "Final walkthrough every time",
                    d: "We check our work with you before we pack up the van.",
                  },
                ].map((item) => (
                  <li
                    key={item.t}
                    className="pb-4 border-b border-white/15 last:border-b-0 last:pb-0"
                  >
                    <p className="font-heading font-semibold text-base text-white">
                      {item.t}
                    </p>
                    <p className="mt-1 text-sm text-[#D2E3E5] leading-relaxed">
                      {item.d}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bl-reveal lg:col-span-7 flex flex-col">
            <GoogleMapEmbed
              query="Bonney Lake, WA"
              title="Hunter's Extreme service area map centered on Bonney Lake, WA"
              className="w-full flex-1 min-h-[340px] sm:min-h-[440px] rounded-3xl border border-[#DCE4E2]"
            />
          </div>
        </div>
      </section>

      {/* 8. BEFORE & AFTER */}
      <section id="before-after" className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="bl-reveal max-w-2xl mb-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#4C6D70]">
              Before &amp; After
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#1E464A]">
              Clean counters and refreshed carpets, side by side.
            </h2>
          </div>

          <div className="bl-reveal bg-white p-4 sm:p-6 rounded-3xl border border-[#DCE4E2]">
            <BeforeAfterSlider
              pairs={beforeAfter}
              accentBgClass="bg-[#1E464A]"
              accentTextClass="text-white"
              activeTabClass="bg-[#1E464A] text-white"
              inactiveTabClass="bg-[#EDF2F0] text-[#1E464A] hover:bg-[#DFE8E5]"
              roundedClass="rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* 9. FAQS */}
      <section
        id="faq"
        className="py-16 sm:py-24 bg-[#EDF2F0] border-t border-[#DCE4E2]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="bl-reveal lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#4C6D70]">
              FAQs
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-3xl text-[#1E464A]">
              Helpful answers before your first visit.
            </h2>
            <div className="mt-6 bg-white rounded-2xl border border-[#DCE4E2] p-5 space-y-2 text-sm">
              <p className="font-heading font-semibold text-[#1E464A]">
                Prefer to talk directly?
              </p>
              <p>
                <a
                  href={CONTACT.phoneHref}
                  className="text-[#C88332] font-semibold hover:underline"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={CONTACT.emailHref}
                  className="text-[#465D60] hover:underline break-all"
                >
                  {CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          <div className="bl-reveal lg:col-span-8 bg-white rounded-3xl border border-[#DCE4E2] px-6 sm:px-9 py-2">
            <FaqAccordion
              items={faqs}
              borderClass="border-[#E6ECEA]"
              questionClass="text-[#1E464A]"
              answerClass="text-[#465D60]"
            />
          </div>
        </div>
      </section>

      {/* 10. CALL TO ACTION */}
      <section className="py-16 sm:py-20 px-5 sm:px-8 bg-[#F9FAF8]">
        <div className="max-w-6xl mx-auto bg-[#1E464A] text-white rounded-3xl p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-heading font-bold text-2xl sm:text-4xl leading-tight">
              Get a clear estimate for your Bonney Lake home or office.
            </h2>
            <p className="mt-3 text-base text-[#D2E3E5]">
              Call or email us with your address area and what needs cleaning or
              moving.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center bg-[#C88332] hover:bg-[#AE6F25] text-white font-semibold px-7 py-4 rounded-xl transition-colors"
            >
              Call {CONTACT.phoneDisplay}
            </a>
            <a
              href={CONTACT.emailHref}
              className="inline-flex items-center justify-center border border-white/40 hover:bg-white hover:text-[#1E464A] text-white font-semibold px-7 py-4 rounded-xl transition-colors"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="bg-[#143134] text-[#CBE0E2] pt-14 pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <p className="font-heading font-bold text-lg text-white">
              {CONTACT.brandName}
            </p>
            <p className="mt-3 text-sm text-[#A5C3C6] leading-relaxed">
              House cleaning, carpet cleaning, moving, move-out clean, and
              commercial cleaning serving Bonney Lake and East Pierce County.
            </p>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-white">
              Services
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#A5C3C6]">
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
              Local Area
            </p>
            <p className="mt-3 text-sm text-[#A5C3C6] leading-relaxed">
              Bonney Lake, Lake Tapps, Tehaleh, Sumner, Buckley, Orting, and
              Prairie Ridge.
            </p>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-white">
              Contact
            </p>
            <div className="mt-3 space-y-2 text-sm text-[#A5C3C6]">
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
              <p>{CONTACT.hours}</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-12 pt-6 border-t border-white/10 text-xs text-[#86A9AC] flex flex-col sm:flex-row justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} {CONTACT.brandName}</span>
          <span>Bonney Lake, Washington</span>
        </div>
      </footer>
    </div>
  );
}

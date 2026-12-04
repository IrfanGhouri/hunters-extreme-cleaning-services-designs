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
  PhoneIcon,
} from "@/components/shared/MinimalIcons";

gsap.registerPlugin(ScrollTrigger);

export function PuyallupHomepage() {
  const { services, steps, beforeAfter, faqs } = CITY_CONTENT.puyallup;
  const pageRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileLinksRef = useRef<HTMLDivElement>(null);
  const servicePanelRef = useRef<HTMLDivElement>(null);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  // Page scroll animations (GSAP)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".puy-hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.to(".puy-hero-img", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: ".puy-hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".puy-reveal").forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.from(".puy-step-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".puy-steps-grid",
          start: "top 84%",
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const hasMountedMenu = useRef(false);

  // Unique GSAP Mobile Menu #1: Circular clip-path curtain from top-right
  useEffect(() => {
    const menuEl = mobileMenuRef.current;
    const linksEl = mobileLinksRef.current;
    if (!menuEl || !linksEl) return;

    if (!hasMountedMenu.current) {
      hasMountedMenu.current = true;
      gsap.set(menuEl, {
        clipPath: "circle(0% at 92% 36px)",
        autoAlpha: 0,
        pointerEvents: "none",
      });
      return;
    }

    const items = linksEl.querySelectorAll(".puy-mobile-item");

    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      const tl = gsap.timeline();
      tl.set(menuEl, { autoAlpha: 1, pointerEvents: "auto" })
        .fromTo(
          menuEl,
          { clipPath: "circle(0% at 92% 36px)" },
          {
            clipPath: "circle(155% at 92% 36px)",
            duration: 0.65,
            ease: "power3.inOut",
          }
        )
        .fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.06,
            ease: "power2.out",
          },
          "-=0.25"
        );
    } else {
      document.body.style.overflow = "";
      gsap.to(menuEl, {
        clipPath: "circle(0% at 92% 36px)",
        duration: 0.45,
        ease: "power3.in",
        onComplete: () => {
          gsap.set(menuEl, { autoAlpha: 0, pointerEvents: "none" });
        },
      });
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Desktop vertical tab carousel transition
  useEffect(() => {
    if (!servicePanelRef.current) return;
    gsap.fromTo(
      servicePanelRef.current,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
    );
  }, [activeServiceIdx]);

  const activeService = services[activeServiceIdx];

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#F8F6F1] text-[#1B2420]"
    >
      {/* 1. HEADER */}
      <header className="sticky top-0 z-50 bg-[#F8F6F1]/95 backdrop-blur-md border-b border-[#E2DFD6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
          <a href="#top" className="flex flex-col leading-none">
            <span className="font-heading font-bold text-lg sm:text-xl tracking-tight text-[#1D3C34]">
              {CONTACT.brandName}
            </span>
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#5C6B64] mt-1">
              Puyallup, WA
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#2E3A35]"
          >
            <div
              className="relative"
              onMouseEnter={() => setDesktopDropdownOpen(true)}
              onMouseLeave={() => setDesktopDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDesktopDropdownOpen(true)}
                aria-expanded={desktopDropdownOpen}
                className="flex items-center gap-1.5 py-2 hover:text-[#1D3C34] transition-colors cursor-pointer"
              >
                <span>Services</span>
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform duration-200 ${
                    desktopDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {desktopDropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="bg-white rounded-xl shadow-lg border border-[#E2DFD6] py-2">
                    {services.map((service, idx) => (
                      <a
                        key={service.id}
                        href="#services"
                        onClick={() => {
                          setActiveServiceIdx(idx);
                          setDesktopDropdownOpen(false);
                        }}
                        className="block px-4 py-2.5 text-sm text-[#2E3A35] hover:bg-[#F3F0E8] hover:text-[#1D3C34] transition-colors"
                      >
                        {service.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a
              href="#steps"
              className="hover:text-[#1D3C34] transition-colors"
            >
              How It Works
            </a>
            <a
              href="#about"
              className="hover:text-[#1D3C34] transition-colors"
            >
              About Us
            </a>
            <a
              href="#before-after"
              className="hover:text-[#1D3C34] transition-colors"
            >
              Before &amp; After
            </a>
            <a href="#faq" className="hover:text-[#1D3C34] transition-colors">
              FAQ
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 bg-[#C86D4B] hover:bg-[#B25B3B] text-white font-medium text-sm px-5 py-3 rounded-lg transition-colors"
            >
              <PhoneIcon className="w-4 h-4" />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2.5 rounded-lg text-[#1D3C34] hover:bg-[#ECE8DD] transition-colors cursor-pointer"
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* UNIQUE MOBILE MENU #1: Full-screen circular clip-path curtain */}
      <div
        ref={mobileMenuRef}
        className="fixed inset-0 z-[100] bg-[#1D3C34] text-[#F8F6F1] flex flex-col justify-between p-6 sm:p-8 lg:hidden overflow-y-auto invisible pointer-events-none"
      >
        <div className="flex items-center justify-between">
          <div className="flex flex-col leading-none">
            <span className="font-heading font-bold text-lg text-white">
              {CONTACT.brandName}
            </span>
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#B8CEC6] mt-1">
              Puyallup, WA
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="p-2.5 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        <div ref={mobileLinksRef} className="my-8 flex flex-col gap-4">
          <div className="puy-mobile-item border-b border-white/15 pb-4">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((v) => !v)}
              className="w-full flex items-center justify-between font-heading font-semibold text-2xl text-white cursor-pointer"
            >
              <span>Services</span>
              <ChevronDownIcon
                className={`w-6 h-6 transition-transform duration-200 ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="mt-3 pl-3 flex flex-col gap-2.5 border-l border-white/25">
                {services.map((service) => (
                  <a
                    key={service.id}
                    href="#services"
                    onClick={() => setMobileOpen(false)}
                    className="text-base text-[#D7E4DF] hover:text-white py-0.5"
                  >
                    {service.title}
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
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="puy-mobile-item font-heading font-semibold text-2xl text-white/95 hover:text-[#E8A58B] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="pt-5 border-t border-white/15 flex flex-col gap-3">
          <a
            href={CONTACT.phoneHref}
            className="w-full text-center bg-[#C86D4B] text-white font-semibold py-3.5 rounded-lg"
          >
            Call {CONTACT.phoneDisplay}
          </a>
          <a
            href={CONTACT.emailHref}
            className="w-full text-center text-sm text-[#D7E4DF] py-2"
          >
            {CONTACT.email}
          </a>
        </div>
      </div>

      {/* 2. HERO SECTION — Warm Editorial Split */}
      <section
        id="top"
        className="puy-hero-section relative pt-10 pb-14 lg:pt-14 lg:pb-20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="puy-hero-stagger text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#5C6B64]">
              Puyallup Cleaning &amp; Moving Services
            </p>
            <h1 className="puy-hero-stagger mt-4 font-heading font-bold text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.12] tracking-tight text-[#1D3C34]">
              A clean home in Puyallup, done with real care.
            </h1>
            <p className="puy-hero-stagger mt-5 text-base sm:text-lg leading-relaxed text-[#46524D] max-w-xl">
              Hunter&apos;s Extreme handles house cleaning, carpet extraction,
              local moving, move-out cleans, and commercial workspaces. Clear
              pricing, dependable arrival times, and work you can see the moment
              you walk through the door.
            </p>

            <div className="puy-hero-stagger mt-8 flex flex-col sm:flex-row gap-3.5">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center justify-center bg-[#C86D4B] hover:bg-[#B25B3B] text-white font-semibold text-sm sm:text-base px-7 py-4 rounded-lg transition-colors"
              >
                Call {CONTACT.phoneDisplay}
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center border border-[#1D3C34] text-[#1D3C34] hover:bg-[#1D3C34] hover:text-white font-semibold text-sm sm:text-base px-7 py-4 rounded-lg transition-colors"
              >
                Explore Services
              </a>
            </div>

            <div className="puy-hero-stagger mt-9 pt-6 border-t border-[#E2DFD6] flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#4D5A54]">
              <span>Local Pierce County Crew</span>
              <span className="text-[#C86D4B]">/</span>
              <span>Supplies Included</span>
              <span className="text-[#C86D4B]">/</span>
              <span>Final Walkthrough Included</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] lg:aspect-[5/4] rounded-2xl overflow-hidden shadow-lg border border-[#E2DFD6]">
              <div className="puy-hero-img relative w-full h-[112%] -top-[6%]">
                <Image
                  src="/images/hero-puyallup.jpg"
                  alt="Sunlit cleaned Puyallup living room with oak hardwood floors"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICE AREAS — Prominent Highlighted GSAP Marquee */}
      <section
        id="areas"
        className="bg-[#1D3C34] text-[#F8F6F1] py-7 sm:py-9 border-y border-[#152E27]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B8CEC6]">
            Service Areas Around Puyallup
          </p>
          <p className="text-sm text-[#D7E4DF]">
            Serving Puyallup neighborhoods daily &mdash; {CONTACT.hours}
          </p>
        </div>

        <GsapMarquee
          items={SERVICE_AREAS_BY_CITY.puyallup}
          highlightCity="Puyallup"
          duration={30}
          itemClass="font-heading font-semibold text-xl sm:text-2xl tracking-tight text-[#F8F6F1]/85"
          highlightClass="text-white bg-[#C86D4B] px-3.5 py-1 rounded-md"
          separator="—"
          separatorClass="mx-5 text-[#7CA094]"
        />
      </section>

      {/* 4. SERVICES SECTION — Desktop Vertical Tab Carousel / Simple Mobile Cards */}
      <section id="services" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="puy-reveal max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5C6B64]">
              What We Do
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#1D3C34] leading-tight">
              Five practical services under one local roof.
            </h2>
            <p className="mt-3 text-base text-[#46524D] leading-relaxed">
              Book a single visit, set up a regular schedule, or combine moving
              with a full move-out clean.
            </p>
          </div>

          {/* Mobile & Tablet Simple Layout */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
            {services.map((service, index) => (
              <article
                key={service.id}
                className="bg-white rounded-xl overflow-hidden border border-[#E2DFD6] flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-semibold text-[#C86D4B]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-1 font-heading font-bold text-xl text-[#1D3C34]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#46524D]">
                    {service.shortDesc}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-[#ECE8DD] space-y-1.5 text-sm text-[#2E3A35]">
                    {service.highlights.map((item) => (
                      <li key={item}>&mdash; {item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop Vertical Tab Carousel */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-10 mt-12 items-stretch">
            <div
              role="tablist"
              aria-label="Hunter's Extreme Services"
              className="lg:col-span-5 flex flex-col border-t border-[#DDD9CE]"
            >
              {services.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`text-left py-5 px-5 border-b border-[#DDD9CE] transition-colors cursor-pointer relative ${
                      isActive
                        ? "bg-white text-[#1D3C34]"
                        : "hover:bg-[#F1EEE5] text-[#4D5A54]"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-[#C86D4B]" />
                    )}
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-xs font-semibold ${
                          isActive ? "text-[#C86D4B]" : "text-[#83908A]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <span className="font-heading font-bold text-lg block">
                          {service.title}
                        </span>
                        <span className="text-sm text-[#5A6761] mt-1 block line-clamp-2">
                          {service.shortDesc}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2DFD6] overflow-hidden flex flex-col">
              <div ref={servicePanelRef} className="flex-1 flex flex-col">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    fill
                    sizes="60vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-bold text-2xl text-[#1D3C34]">
                      {activeService.title} in Puyallup
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#46524D]">
                      {activeService.details}
                    </p>
                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#2E3A35]">
                      {activeService.highlights.map((point) => (
                        <li key={point}>&mdash; {point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#ECE8DD] flex items-center justify-between gap-4">
                    <a
                      href={CONTACT.phoneHref}
                      className="inline-flex items-center justify-center bg-[#1D3C34] hover:bg-[#152D27] text-white font-medium text-sm px-6 py-3 rounded-lg transition-colors"
                    >
                      Ask About {activeService.title}
                    </a>
                    <span className="text-xs text-[#6B7872]">
                      0{activeServiceIdx + 1} / 0{services.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4 SIMPLE STEPS */}
      <section
        id="steps"
        className="py-16 sm:py-24 bg-[#EFECE4] border-y border-[#E2DFD6]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="puy-reveal max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5C6B64]">
              How It Works
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#1D3C34]">
              Four simple steps from first call to finished job.
            </h2>
          </div>

          <div className="puy-steps-grid mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className="puy-step-card bg-[#F8F6F1] rounded-xl p-6 sm:p-7 border border-[#DDD9CE]"
              >
                <span className="font-heading font-bold text-3xl text-[#C86D4B]">
                  {step.number}
                </span>
                <h3 className="mt-4 font-heading font-bold text-lg text-[#1D3C34]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#46524D]">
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
          <div className="puy-reveal lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2DFD6]">
              <Image
                src="/images/about-team.jpg"
                alt="Hunter's Extreme local cleaning specialist wiping a sunlit kitchen counter"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="puy-reveal lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5C6B64]">
              About Hunter&apos;s Extreme
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#1D3C34] leading-tight">
              A local team built on showing up and doing the job properly.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#46524D]">
              Letting someone into your home or workplace takes trust. We keep
              things straightforward: we answer the phone directly, give honest
              estimates, and take our time on the details people actually notice
              — clean baseboards, clear glass, fresh carpets, and dry, streak-free
              floors.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#46524D]">
              Across South Hill, Downtown Puyallup, Sumner, and nearby
              neighborhoods, most of our work comes from repeat customers and
              neighbors passing along our number.
            </p>

            <div className="mt-7 flex flex-wrap gap-6 text-sm font-medium text-[#1D3C34]">
              <a
                href={CONTACT.phoneHref}
                className="underline underline-offset-4 hover:text-[#C86D4B]"
              >
                {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.emailHref}
                className="underline underline-offset-4 hover:text-[#C86D4B]"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US + REAL GOOGLE MAP */}
      <section
        id="why-us"
        className="py-16 sm:py-24 bg-white border-y border-[#E2DFD6]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="puy-reveal lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5C6B64]">
              Why Puyallup Neighbors Call Us
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#1D3C34]">
              Straightforward service without the runaround.
            </h2>

            <div className="mt-8 divide-y divide-[#ECE8DD]">
              {[
                {
                  title: "Direct communication",
                  body: "You speak with real people who schedule and oversee the job — not a call center in another state.",
                },
                {
                  title: "Respect for your space",
                  body: "We protect hardwood floors, move carefully around furniture, and leave rooms neat and locked up.",
                },
                {
                  title: "Cleaning and moving in one call",
                  body: "Need boxes moved out and the empty home deep cleaned the same week? We coordinate both cleanly.",
                },
                {
                  title: "Honest pricing upfront",
                  body: "We agree on the scope and price before we begin so there are no surprises at the end.",
                },
              ].map((reason, idx) => (
                <div key={reason.title} className="py-4 first:pt-0">
                  <h3 className="font-heading font-semibold text-base sm:text-lg text-[#1D3C34]">
                    0{idx + 1}. {reason.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#46524D]">
                    {reason.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="puy-reveal lg:col-span-6">
            <GoogleMapEmbed
              query="Puyallup, WA"
              title="Hunter's Extreme service area map centered on Puyallup, WA"
              className="w-full h-[340px] sm:h-[440px] rounded-2xl border border-[#DDD9CE]"
            />
            <p className="mt-3 text-xs sm:text-sm text-[#5C6B64]">
              Local service across Puyallup, South Hill, Sumner, Edgewood, and
              surrounding Pierce &amp; King County neighborhoods.
            </p>
          </div>
        </div>
      </section>

      {/* 8. BEFORE & AFTER SECTION */}
      <section id="before-after" className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="puy-reveal max-w-2xl mb-8">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5C6B64]">
              Before &amp; After
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-[#1D3C34]">
              See the difference a thorough clean makes.
            </h2>
            <p className="mt-3 text-base text-[#46524D]">
              Switch between kitchen and carpet results, then drag the slider to
              compare.
            </p>
          </div>

          <div className="puy-reveal">
            <BeforeAfterSlider
              pairs={beforeAfter}
              accentBgClass="bg-[#1D3C34]"
              accentTextClass="text-white"
              activeTabClass="bg-[#1D3C34] text-white"
              inactiveTabClass="bg-[#EAE6DC] text-[#2E3A35] hover:bg-[#DFDACD]"
              roundedClass="rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* 9. FAQS */}
      <section
        id="faq"
        className="py-16 sm:py-24 bg-[#EFECE4] border-t border-[#E2DFD6]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="puy-reveal lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5C6B64]">
              Common Questions
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-3xl text-[#1D3C34]">
              Clear answers before you book.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#46524D] leading-relaxed">
              Have a specific question about your Puyallup home or office? Give
              us a quick call or send an email.
            </p>
            <div className="mt-6 flex flex-col gap-1.5 text-sm font-medium text-[#1D3C34]">
              <a href={CONTACT.phoneHref} className="hover:text-[#C86D4B]">
                {CONTACT.phoneDisplay}
              </a>
              <a href={CONTACT.emailHref} className="hover:text-[#C86D4B]">
                {CONTACT.email}
              </a>
            </div>
          </div>

          <div className="puy-reveal lg:col-span-8">
            <FaqAccordion
              items={faqs}
              borderClass="border-[#D8D3C6]"
              questionClass="text-[#1D3C34]"
              answerClass="text-[#46524D]"
            />
          </div>
        </div>
      </section>

      {/* 10. CALL TO ACTION */}
      <section className="bg-[#1D3C34] text-[#F8F6F1] py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-heading font-bold text-2xl sm:text-4xl text-white leading-tight">
            Ready to schedule cleaning or moving in Puyallup?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#D7E4DF] max-w-2xl mx-auto">
            Tell us what needs attention and when works best. We will give you a
            clear, honest estimate with no pressure.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center bg-[#C86D4B] hover:bg-[#B25B3B] text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Call {CONTACT.phoneDisplay}
            </a>
            <a
              href={CONTACT.emailHref}
              className="inline-flex items-center justify-center border border-white/35 hover:bg-white hover:text-[#1D3C34] text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Email {CONTACT.email}
            </a>
          </div>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="bg-[#142B25] text-[#D7E4DF] pt-14 pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <p className="font-heading font-bold text-lg text-white">
              {CONTACT.brandName}
            </p>
            <p className="mt-3 text-sm text-[#B8CEC6] leading-relaxed">
              Local house cleaning, carpet cleaning, moving, move-out clean, and
              commercial cleaning serving Puyallup and Pierce County.
            </p>
          </div>

          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-white">
              Services
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#B8CEC6]">
              {services.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-white transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-white">
              Primary Area
            </p>
            <p className="mt-3 text-sm text-[#B8CEC6] leading-relaxed">
              Puyallup, South Hill, Sumner, Edgewood, Fife, and surrounding
              Washington communities.
            </p>
          </div>

          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-white">
              Contact
            </p>
            <div className="mt-3 space-y-2 text-sm text-[#B8CEC6]">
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

        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-12 pt-6 border-t border-white/10 text-xs text-[#8FA89F] flex flex-col sm:flex-row justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} {CONTACT.brandName}. All rights reserved.</span>
          <span>Puyallup, Washington</span>
        </div>
      </footer>
    </div>
  );
}

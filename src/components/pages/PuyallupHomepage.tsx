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
  const hasMountedMenu = useRef(false);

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

  const activeService = services[activeServiceIdx] ?? services[0];

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F8F7F4] text-black">
      {/* 1. HEADER — Pure Black background for white transparent logo */}
      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-white/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
          <a href="#top" className="flex items-center shrink-0">
            <Image
              src={CONTACT.logoWhite}
              alt="Hunter's Extreme Cleaning Services"
              width={200}
              height={100}
              priority
              className="h-18 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/90"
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
                className="flex items-center gap-1.5 py-2 hover:text-[#ffd700] transition-colors cursor-pointer"
              >
                <span>Services</span>
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform duration-200 ${
                    desktopDropdownOpen ? "rotate-180 text-[#ffd700]" : ""
                  }`}
                />
              </button>

              {desktopDropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="bg-black rounded-xl shadow-2xl border border-white/15 py-2">
                    {services.map((service, idx) => (
                      <a
                        key={service.id}
                        href="#services"
                        onClick={() => {
                          setActiveServiceIdx(idx);
                          setDesktopDropdownOpen(false);
                        }}
                        className="block px-4 py-2.5 text-sm text-white/85 hover:bg-[#ffd700] hover:text-black font-medium transition-colors"
                      >
                        {service.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a href="#steps" className="hover:text-[#ffd700] transition-colors">
              How It Works
            </a>
            <a href="#about" className="hover:text-[#ffd700] transition-colors">
              About Us
            </a>
            <a
              href="#before-after"
              className="hover:text-[#ffd700] transition-colors"
            >
              Before &amp; After
            </a>
            <a href="#faq" className="hover:text-[#ffd700] transition-colors">
              FAQ
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 bg-[#ffd700] hover:bg-[#e6c200] text-black font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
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
            className="lg:hidden p-2.5 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* UNIQUE MOBILE MENU #1: Full-screen circular clip-path curtain */}
      <div
        ref={mobileMenuRef}
        className="fixed inset-0 z-[100] bg-black text-white flex flex-col justify-between p-6 sm:p-8 lg:hidden overflow-y-auto invisible pointer-events-none"
      >
        <div className="flex items-center justify-between">
          <Image
            src={CONTACT.logoWhite}
            alt="Hunter's Extreme Cleaning Services"
            width={180}
            height={72}
            className="h-10 w-auto object-contain"
          />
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
                className={`w-6 h-6 text-[#ffd700] transition-transform duration-200 ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="mt-3 pl-3 flex flex-col gap-2.5 border-l-2 border-[#ffd700]">
                {services.map((service) => (
                  <a
                    key={service.id}
                    href="#services"
                    onClick={() => setMobileOpen(false)}
                    className="text-base text-white/85 hover:text-[#ffd700] py-0.5"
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
              className="puy-mobile-item font-heading font-semibold text-2xl text-white/95 hover:text-[#ffd700] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="pt-5 border-t border-white/15 flex flex-col gap-3">
          <a
            href={CONTACT.phoneHref}
            className="w-full text-center bg-[#ffd700] text-black font-semibold py-3.5 rounded-lg"
          >
            Call {CONTACT.phoneDisplay}
          </a>
          <a
            href={CONTACT.emailHref}
            className="w-full text-center text-sm text-white/75 py-2"
          >
            {CONTACT.email}
          </a>
        </div>
      </div>

      {/* 2. HERO SECTION — Editorial Split */}
      <section
        id="top"
        className="puy-hero-section relative pt-10 pb-14 lg:pt-14 lg:pb-20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="puy-hero-stagger inline-block bg-black text-[#ffd700] text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded">
              Puyallup Cleaning Services
            </p>
            <h1 className="puy-hero-stagger mt-5 font-heading font-bold text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.12] tracking-tight text-black">
              A clean home in Puyallup, done with real care.
            </h1>
            <p className="puy-hero-stagger mt-5 text-base sm:text-lg leading-relaxed text-neutral-700 max-w-xl">
              Hunter&apos;s Extreme handles house cleaning, carpet extraction,
              move in &amp; move out cleans, and commercial workspaces. Clear
              pricing, dependable arrival times, and work you can see the moment
              you walk through the door.
            </p>

            <div className="puy-hero-stagger mt-8 flex flex-col sm:flex-row gap-3.5">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center justify-center bg-[#ffd700] hover:bg-[#e6c200] text-black font-semibold text-sm sm:text-base px-7 py-4 rounded-lg transition-colors"
              >
                Call {CONTACT.phoneDisplay}
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center border-2 border-black text-black hover:bg-black hover:text-[#ffd700] font-semibold text-sm sm:text-base px-7 py-4 rounded-lg transition-colors"
              >
                Explore Services
              </a>
            </div>

            <div className="puy-hero-stagger mt-9 pt-6 border-t border-black/15 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-700">
              <span>Local Pierce County Crew</span>
              <span className="font-bold text-black">/</span>
              <span>Supplies Included</span>
              <span className="font-bold text-black">/</span>
              <span>Final Walkthrough Included</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] lg:aspect-[5/4] rounded-2xl overflow-hidden shadow-lg border-2 border-black/10">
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
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#ffd700]" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICE AREAS — Prominent Black & Yellow GSAP Marquee */}
      <section
        id="areas"
        className="bg-black text-white py-7 sm:py-9 border-y border-black"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffd700]">
            Service Areas Around Puyallup
          </p>
          <p className="text-sm text-white/75">
            Serving Puyallup neighborhoods daily &mdash; {CONTACT.hours}
          </p>
        </div>

        <GsapMarquee
          items={SERVICE_AREAS_BY_CITY.puyallup}
          highlightCity="Puyallup"
          duration={30}
          itemClass="font-heading font-semibold text-xl sm:text-2xl tracking-tight text-white/85"
          highlightClass="text-black bg-[#ffd700] px-3.5 py-1 rounded-md font-bold"
          separator="—"
          separatorClass="mx-5 text-[#ffd700]/60"
        />
      </section>

      {/* 4. SERVICES SECTION — Desktop Vertical Tab Carousel / Simple Mobile Cards */}
      <section id="services" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="puy-reveal max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">
              What We Do
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black leading-tight">
              Four practical cleaning services under one local roof.
            </h2>
            <p className="mt-3 text-base text-neutral-700 leading-relaxed">
              Book a single visit, set up a regular schedule, or combine carpet
              extraction with a full move in &amp; move out clean.
            </p>
          </div>

          {/* Mobile & Tablet Simple Layout */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
            {services.map((service, index) => (
              <article
                key={service.id}
                className="bg-white rounded-xl overflow-hidden border border-black/15 flex flex-col"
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
                  <span className="inline-block w-fit text-xs font-bold bg-[#ffd700] text-black px-2 py-0.5 rounded">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 font-heading font-bold text-xl text-black">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
                    {service.shortDesc}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-black/10 space-y-1.5 text-sm text-neutral-800">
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
              className="lg:col-span-5 flex flex-col border-t border-black/15"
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
                    className={`text-left py-6 px-5 border-b border-black/15 transition-colors cursor-pointer relative ${
                      isActive
                        ? "bg-black text-white"
                        : "hover:bg-[#EFECE4] text-neutral-800"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd700]" />
                    )}
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-xs font-bold ${
                          isActive ? "text-[#ffd700]" : "text-neutral-500"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <span className="font-heading font-bold text-lg block">
                          {service.title}
                        </span>
                        <span
                          className={`text-sm mt-1 block line-clamp-2 ${
                            isActive ? "text-white/80" : "text-neutral-600"
                          }`}
                        >
                          {service.shortDesc}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-black/15 overflow-hidden flex flex-col">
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
                    <h3 className="font-heading font-bold text-2xl text-black">
                      {activeService.title} in Puyallup
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-neutral-700">
                      {activeService.details}
                    </p>
                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-neutral-800">
                      {activeService.highlights.map((point) => (
                        <li key={point}>&mdash; {point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-black/10 flex items-center justify-between gap-4">
                    <a
                      href={CONTACT.phoneHref}
                      className="inline-flex items-center justify-center bg-[#ffd700] hover:bg-[#e6c200] text-black font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
                    >
                      Ask About {activeService.title}
                    </a>
                    <span className="text-xs font-semibold text-neutral-600">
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
        className="py-16 sm:py-24 bg-[#F1F0EC] border-y border-black/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="puy-reveal max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">
              How It Works
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black">
              Four simple steps from first call to finished job.
            </h2>
          </div>

          <div className="puy-steps-grid mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className="puy-step-card bg-white rounded-xl p-6 sm:p-7 border border-black/15"
              >
                <span className="inline-block font-heading font-bold text-xl bg-black text-[#ffd700] px-3 py-1 rounded">
                  {step.number}
                </span>
                <h3 className="mt-4 font-heading font-bold text-lg text-black">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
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
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-black/10">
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
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">
              About Hunter&apos;s Extreme
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black leading-tight">
              A local team built on showing up and doing the job properly.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-700">
              Letting someone into your home or workplace takes trust. We keep
              things straightforward: we answer the phone directly, give honest
              estimates, and take our time on the details people actually notice
              — clean baseboards, clear glass, fresh carpets, and dry, streak-free
              floors.
            </p>
            <p className="mt-4 text-base leading-relaxed text-neutral-700">
              Across South Hill, Downtown Puyallup, Sumner, and nearby
              neighborhoods, most of our work comes from repeat customers and
              neighbors passing along our number.
            </p>

            <div className="mt-7 flex flex-wrap gap-6 text-sm font-semibold text-black">
              <a
                href={CONTACT.phoneHref}
                className="underline decoration-[#ffd700] decoration-2 underline-offset-4 hover:bg-[#ffd700] px-1 transition-colors"
              >
                {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.emailHref}
                className="underline decoration-[#ffd700] decoration-2 underline-offset-4 hover:bg-[#ffd700] px-1 transition-colors"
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
        className="py-16 sm:py-24 bg-white border-y border-black/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="puy-reveal lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">
              Why Puyallup Neighbors Call Us
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black">
              Straightforward service without the runaround.
            </h2>

            <div className="mt-8 divide-y divide-black/10">
              {[
                {
                  title: "Direct communication",
                  body: "You speak with real people who schedule and oversee the job — not a call center in another state.",
                },
                {
                  title: "Respect for your space",
                  body: "We protect hardwood floors, work carefully around furniture, and leave rooms neat and locked up.",
                },
                {
                  title: "House, carpet, and turnover cleans in one call",
                  body: "Need a full move in & move out clean plus deep carpet extraction the same day? We coordinate both cleanly.",
                },
                {
                  title: "Honest pricing upfront",
                  body: "We agree on the scope and price before we begin so there are no surprises at the end.",
                },
              ].map((reason, idx) => (
                <div key={reason.title} className="py-4 first:pt-0">
                  <h3 className="font-heading font-semibold text-base sm:text-lg text-black flex items-center gap-2.5">
                    <span className="inline-block bg-[#ffd700] text-black text-xs font-bold px-2 py-0.5 rounded">
                      0{idx + 1}
                    </span>
                    <span>{reason.title}</span>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">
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
              className="w-full h-[340px] sm:h-[440px] rounded-2xl border border-black/15"
            />
            <p className="mt-3 text-xs sm:text-sm text-neutral-600">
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
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">
              Before &amp; After
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black">
              See the difference a thorough clean makes.
            </h2>
            <p className="mt-3 text-base text-neutral-700">
              Switch between kitchen and carpet results, then drag the slider to
              compare.
            </p>
          </div>

          <div className="puy-reveal">
            <BeforeAfterSlider
              pairs={beforeAfter}
              accentBgClass="bg-black"
              accentTextClass="text-[#ffd700]"
              activeTabClass="bg-black text-[#ffd700]"
              inactiveTabClass="bg-[#E8E7E2] text-black hover:bg-[#DDDCD6]"
              roundedClass="rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* 9. FAQS */}
      <section
        id="faq"
        className="py-16 sm:py-24 bg-[#F1F0EC] border-t border-black/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="puy-reveal lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">
              Common Questions
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-3xl text-black">
              Clear answers before you book.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-700 leading-relaxed">
              Have a specific question about your Puyallup home or office? Give
              us a quick call or send an email.
            </p>
            <div className="mt-6 flex flex-col gap-1.5 text-sm font-semibold text-black">
              <a
                href={CONTACT.phoneHref}
                className="w-fit underline decoration-[#ffd700] decoration-2 underline-offset-4"
              >
                {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.emailHref}
                className="w-fit hover:underline break-all"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>

          <div className="puy-reveal lg:col-span-8">
            <FaqAccordion
              items={faqs}
              borderClass="border-black/15"
              questionClass="text-black"
              answerClass="text-neutral-700"
            />
          </div>
        </div>
      </section>

      {/* 10. CALL TO ACTION */}
      <section className="bg-black text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-heading font-bold text-2xl sm:text-4xl text-white leading-tight">
            Ready to schedule cleaning in Puyallup?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
            Tell us what needs attention and when works best. We will give you a
            clear, honest estimate with no pressure.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center bg-[#ffd700] hover:bg-[#e6c200] text-black font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Call {CONTACT.phoneDisplay}
            </a>
            <a
              href={CONTACT.emailHref}
              className="inline-flex items-center justify-center border border-white/40 hover:border-[#ffd700] hover:text-[#ffd700] text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Email {CONTACT.email}
            </a>
          </div>
        </div>
      </section>

      {/* 11. FOOTER — Pure Black background for white transparent logo */}
      <footer className="bg-black text-white/80 pt-14 pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Image
              src={CONTACT.logoWhite}
              alt="Hunter's Extreme Cleaning Services"
              width={200}
              height={150}
              className="h-20 w-auto object-contain"
            />
            <p className="mt-4 text-sm text-white/65 leading-relaxed">
              Local house cleaning, carpet cleaning, move in &amp; move out
              cleaning, and commercial cleaning serving Puyallup and Pierce
              County.
            </p>
          </div>

          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-[#ffd700]">
              Services
            </p>
            <ul className="mt-3 space-y-2 text-sm text-white/75">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-[#ffd700] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-[#ffd700]">
              Primary Area
            </p>
            <p className="mt-3 text-sm text-white/70 leading-relaxed">
              Puyallup, South Hill, Sumner, Edgewood, Fife, and surrounding
              Washington communities.
            </p>
          </div>

          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-[#ffd700]">
              Contact
            </p>
            <div className="mt-3 space-y-2 text-sm text-white/75">
              <p>
                <a href={CONTACT.phoneHref} className="hover:text-[#ffd700]">
                  {CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={CONTACT.emailHref}
                  className="hover:text-[#ffd700] break-all"
                >
                  {CONTACT.email}
                </a>
              </p>
              <p className="text-white/75">Hours: {CONTACT.hours}</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-12 pt-6 border-t border-white/15 text-xs text-white/50 flex flex-col sm:flex-row justify-between gap-2">
          <span>
            &copy; {new Date().getFullYear()} {CONTACT.brandName}. All rights
            reserved.
          </span>
          <span>Puyallup, Washington</span>
        </div>
      </footer>
    </div>
  );
}

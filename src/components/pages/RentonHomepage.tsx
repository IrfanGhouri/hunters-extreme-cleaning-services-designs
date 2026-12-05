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
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/shared/MinimalIcons";

gsap.registerPlugin(ScrollTrigger);

export function RentonHomepage() {
  const { services, steps, beforeAfter, faqs } = CITY_CONTENT.renton;
  const pageRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const menuContentRef = useRef<HTMLDivElement>(null);
  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const hasMountedMenu = useRef(false);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);

  const maxSlide = services.length - 2; // 3 positions (0, 1, 2) for 4 cards on desktop

  // GSAP scroll motion
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".ren-hero-anim", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.fromTo(
        ".ren-hero-frame-img",
        { scale: 1.07 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".ren-hero-frame",
            start: "top 90%",
            end: "bottom 20%",
            scrub: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".ren-reveal").forEach((el) => {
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

  // Desktop horizontal GSAP carousel transition
  useEffect(() => {
    const track = carouselTrackRef.current;
    if (!track) return;
    const cardWidthPercent = 44;
    gsap.to(track, {
      xPercent: -(slideIdx * cardWidthPercent),
      duration: 0.6,
      ease: "power3.out",
    });
  }, [slideIdx]);

  // UNIQUE MOBILE MENU #3: Dual-panel split curtain (top & bottom panels meet in center)
  useEffect(() => {
    const topEl = topCurtainRef.current;
    const bottomEl = bottomCurtainRef.current;
    const contentEl = menuContentRef.current;
    if (!topEl || !bottomEl || !contentEl) return;

    if (!hasMountedMenu.current) {
      hasMountedMenu.current = true;
      gsap.set(topEl, { yPercent: -100, autoAlpha: 0, pointerEvents: "none" });
      gsap.set(bottomEl, { yPercent: 100, autoAlpha: 0, pointerEvents: "none" });
      gsap.set(contentEl, { autoAlpha: 0, pointerEvents: "none" });
      return;
    }

    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      const tl = gsap.timeline();
      tl.set([topEl, bottomEl], { autoAlpha: 1, pointerEvents: "auto" })
        .set(contentEl, { pointerEvents: "auto" })
        .fromTo(
          topEl,
          { yPercent: -100 },
          { yPercent: 0, duration: 0.48, ease: "power3.inOut" },
          0
        )
        .fromTo(
          bottomEl,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.48, ease: "power3.inOut" },
          0
        )
        .fromTo(
          contentEl,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" },
          "-=0.1"
        );
    } else {
      document.body.style.overflow = "";
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set([topEl, bottomEl, contentEl], {
            autoAlpha: 0,
            pointerEvents: "none",
          });
        },
      });
      tl.to(contentEl, { autoAlpha: 0, duration: 0.2 })
        .to(topEl, { yPercent: -100, duration: 0.42, ease: "power3.inOut" }, 0.12)
        .to(
          bottomEl,
          { yPercent: 100, duration: 0.42, ease: "power3.inOut" },
          0.12
        );
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#FAF9F6] text-black">
      {/* 1. HEADER — Yellow top strip + Pure Black logo & nav bar */}
      <div className="hidden lg:block bg-[#ffd700] text-black text-xs font-medium">
        <div className="max-w-7xl mx-auto px-8 h-9 flex items-center justify-between">
          <span>
            Serving Renton, Renton Highlands, Kennydale &amp; Fairwood
          </span>
          <div className="flex items-center gap-6">
            <span>{CONTACT.hours}</span>
            <a href={CONTACT.emailHref} className="hover:underline">
              {CONTACT.email}
            </a>
            <a href={CONTACT.phoneHref} className="font-bold hover:underline">
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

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

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/90"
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
                className="flex items-center gap-1.5 py-2 hover:text-[#ffd700] cursor-pointer"
              >
                <span>Services</span>
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform ${
                    dropdownOpen ? "rotate-180 text-[#ffd700]" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="bg-black border border-white/15 rounded-lg shadow-2xl py-2">
                    {services.map((service, idx) => (
                      <a
                        key={service.id}
                        href="#services"
                        onClick={() => {
                          setSlideIdx(Math.min(idx, maxSlide));
                          setDropdownOpen(false);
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

            <a href="#areas" className="hover:text-[#ffd700]">
              Service Areas
            </a>
            <a href="#steps" className="hover:text-[#ffd700]">
              How It Works
            </a>
            <a href="#about" className="hover:text-[#ffd700]">
              About Us
            </a>
            <a href="#before-after" className="hover:text-[#ffd700]">
              Before &amp; After
            </a>
            <a href="#faq" className="hover:text-[#ffd700]">
              FAQ
            </a>
          </nav>

          <div className="hidden lg:block">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center bg-[#ffd700] hover:bg-[#e6c200] text-black font-semibold text-sm px-6 py-3 rounded-md transition-colors"
            >
              Call {CONTACT.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open Renton menu"
            className="lg:hidden p-2.5 text-white hover:bg-white/10 rounded-md cursor-pointer"
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* UNIQUE MOBILE MENU #3: Dual-Panel Black Split Curtain */}
      <div
        ref={topCurtainRef}
        className="fixed top-0 left-0 right-0 h-1/2 z-[98] bg-black lg:hidden invisible pointer-events-none"
      />
      <div
        ref={bottomCurtainRef}
        className="fixed bottom-0 left-0 right-0 h-1/2 z-[98] bg-black lg:hidden invisible pointer-events-none"
      />
      <div
        ref={menuContentRef}
        className="fixed inset-0 z-[100] text-white p-6 flex flex-col justify-between lg:hidden overflow-y-auto invisible pointer-events-none"
      >
        <div className="flex items-center justify-between">
          <Image
            src={CONTACT.logoWhite}
            alt="Hunter's Extreme Cleaning Services"
            width={175}
            height={70}
            className="h-10 w-auto object-contain"
          />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="p-2 text-white/85 hover:text-[#ffd700] cursor-pointer"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="my-8 flex flex-col items-center text-center gap-4">
          <div className="w-full max-w-xs border-b border-white/15 pb-4">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((v) => !v)}
              className="inline-flex items-center gap-2 font-heading font-semibold text-2xl text-white cursor-pointer"
            >
              <span>Services</span>
              <ChevronDownIcon
                className={`w-5 h-5 text-[#ffd700] transition-transform ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="mt-3 flex flex-col gap-2">
                {services.map((s) => (
                  <a
                    key={s.id}
                    href="#services"
                    onClick={() => setMobileOpen(false)}
                    className="text-sm text-white/85 hover:text-[#ffd700] py-1"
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
            { label: "FAQ", href: "#faq" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="font-heading font-semibold text-2xl text-white/95 hover:text-[#ffd700]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="max-w-xs w-full mx-auto space-y-2.5 text-center">
          <a
            href={CONTACT.phoneHref}
            className="block w-full bg-[#ffd700] text-black font-semibold py-3.5 rounded-md"
          >
            Call {CONTACT.phoneDisplay}
          </a>
          <a href={CONTACT.emailHref} className="block text-xs text-white/75 py-1">
            {CONTACT.email}
          </a>
        </div>
      </div>

      {/* 2. HERO SECTION — Architectural Framed Panoramic */}
      <section id="top" className="pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="ren-hero-anim inline-block bg-[#ffd700] text-black text-xs font-bold uppercase tracking-[0.2em] px-3.5 py-1 rounded">
              Renton Cleaning Services
            </p>
            <h1 className="ren-hero-anim mt-5 font-heading font-bold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.12] text-black">
              Clean rooms and steady care for busy Renton households.
            </h1>
            <p className="ren-hero-anim mt-5 text-base sm:text-lg text-neutral-700 leading-relaxed">
              Hunter&apos;s Extreme keeps homes, carpets, empty turnovers, and
              local offices clean across Renton without shortcuts or complicated
              contracts.
            </p>
            <div className="ren-hero-anim mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center justify-center bg-[#ffd700] hover:bg-[#e6c200] text-black font-semibold px-7 py-4 rounded-md transition-colors"
              >
                Call {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.emailHref}
                className="inline-flex items-center justify-center border-2 border-black text-black hover:bg-black hover:text-[#ffd700] font-semibold px-7 py-4 rounded-md transition-colors"
              >
                Request Estimate by Email
              </a>
            </div>
          </div>

          <div className="ren-hero-frame mt-10 sm:mt-14 relative aspect-[16/10] sm:aspect-[21/10] rounded-2xl overflow-hidden border-2 border-black/15 shadow-md">
            <Image
              src="/images/hero-renton.jpg"
              alt="Clean open-concept living and dining room in Renton home"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="ren-hero-frame-img object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. SERVICE AREAS — Prominent Highlighted Band + Marquee */}
      <section
        id="areas"
        className="bg-[#F2F1EC] border-y border-black/15 py-8 sm:py-10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="font-heading font-bold text-base sm:text-lg text-black">
            Local Areas We Serve Around Renton
          </h2>
          <span className="text-xs sm:text-sm text-neutral-600">
            Same-week openings often available
          </span>
        </div>

        <GsapMarquee
          items={SERVICE_AREAS_BY_CITY.renton}
          highlightCity="Renton"
          duration={28}
          itemClass="font-heading font-semibold text-xl sm:text-2xl text-black/80"
          highlightClass="bg-black text-[#ffd700] px-4 py-1 rounded-md font-bold"
          separator="|"
          separatorClass="mx-5 text-black/30"
        />
      </section>

      {/* 4. SERVICES — Desktop GSAP Horizontal Carousel / Simple Mobile Stack */}
      <section id="services" className="py-16 sm:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="ren-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
                Our Services
              </p>
              <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black">
                Cleaning tailored to what your Renton space needs.
              </h2>
            </div>

            {/* Desktop Carousel Controls */}
            <div className="hidden lg:flex items-center gap-3">
              <span className="text-sm font-semibold text-neutral-600 mr-2">
                0{slideIdx + 1} / 0{maxSlide + 1}
              </span>
              <button
                type="button"
                onClick={() => setSlideIdx((s) => Math.max(0, s - 1))}
                disabled={slideIdx === 0}
                aria-label="Previous service slide"
                className="w-11 h-11 rounded-full border-2 border-black flex items-center justify-center text-black hover:bg-black hover:text-[#ffd700] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setSlideIdx((s) => Math.min(maxSlide, s + 1))}
                disabled={slideIdx === maxSlide}
                aria-label="Next service slide"
                className="w-11 h-11 rounded-full border-2 border-black flex items-center justify-center text-black hover:bg-black hover:text-[#ffd700] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Clean Vertical Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
            {services.map((service) => (
              <article
                key={service.id}
                className="bg-white rounded-xl border border-black/15 overflow-hidden"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-xl text-black">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
                    {service.shortDesc}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-black/10 space-y-1.5 text-sm text-neutral-800">
                    {service.highlights.map((h) => (
                      <li key={h}>&mdash; {h}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop GSAP Horizontal Carousel */}
          <div className="hidden lg:block mt-12 overflow-hidden">
            <div
              ref={carouselTrackRef}
              className="flex gap-7 will-change-transform"
            >
              {services.map((service, idx) => (
                <article
                  key={service.id}
                  className="shrink-0 w-[42%] bg-white rounded-2xl border border-black/15 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="42vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-block text-xs font-bold uppercase tracking-widest bg-[#ffd700] text-black px-2.5 py-0.5 rounded">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-2.5 font-heading font-bold text-2xl text-black">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                        {service.details}
                      </p>
                      <ul className="mt-4 space-y-1.5 text-sm text-neutral-800">
                        {service.highlights.map((h) => (
                          <li key={h}>&mdash; {h}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-black/10">
                      <a
                        href={CONTACT.phoneHref}
                        className="text-sm font-semibold text-black underline decoration-[#ffd700] decoration-2 underline-offset-4 hover:bg-[#ffd700] px-1 transition-colors"
                      >
                        Call about {service.title}
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4 SIMPLE STEPS — Vertical Editorial Timeline */}
      <section
        id="steps"
        className="py-16 sm:py-24 bg-white border-y border-black/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="ren-reveal lg:col-span-5 lg:sticky lg:top-28 self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
              From Contact to Finished Job
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black leading-tight">
              Four clear steps, zero guesswork.
            </h2>
            <p className="mt-4 text-base text-neutral-700 leading-relaxed">
              Whether it is a one-time deep clean in Renton Highlands or a full
              move in &amp; move out clean in Kennydale, we follow the same calm
              process every time.
            </p>
          </div>

          <div className="lg:col-span-7 border-l-2 border-black pl-6 sm:pl-10 space-y-10">
            {steps.map((step) => (
              <div key={step.number} className="ren-reveal relative">
                <span className="absolute -left-[35px] sm:-left-[51px] top-0.5 w-5 h-5 rounded-full bg-[#ffd700] border-4 border-black" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-600">
                  Step {step.number}
                </span>
                <h3 className="mt-1 font-heading font-bold text-xl sm:text-2xl text-black">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-neutral-700">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ABOUT US — Pure Black Editorial Band */}
      <section id="about" className="py-16 sm:py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="ren-reveal lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/15">
              <Image
                src="/images/about-team.jpg"
                alt="Hunter's Extreme team member cleaning a wooden kitchen counter"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="ren-reveal lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffd700]">
              About Us
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-white leading-tight">
              A hands-on local crew that treats your home like a neighbor&apos;s.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/80">
              Hunter&apos;s Extreme isn&apos;t a national franchise reading off a
              script. We work directly with homeowners, renters, property
              managers, and local businesses across Renton and South King
              County.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Our goal is simple: arrive on schedule, clean thoroughly without
              leaving heavy chemical odors behind, and check the finished rooms
              with you before we leave.
            </p>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US + REAL GOOGLE MAP (4-column top + wide panoramic map) */}
      <section id="why-us" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="ren-reveal max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
              Why Renton Chooses Us
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black">
              Local roots and clear accountability.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "On-time local arrival",
                text: "We plan our routes around I-405 and SR-167 so we show up when we say we will.",
              },
              {
                title: "Consistent attention",
                text: "Counters, trim, switches, vents, and floors get cleaned carefully on every visit.",
              },
              {
                title: "Turnovers & carpets together",
                text: "Book move in & move out cleaning alongside carpet extraction without juggling two crews.",
              },
              {
                title: "Clear direct contact",
                text: "Call (253) 239-8719 or email NickHunter70@gmail.com and get a real answer quickly.",
              },
            ].map((item, idx) => (
              <div
                key={item.title}
                className="ren-reveal bg-white p-6 rounded-xl border border-black/15"
              >
                <span className="inline-block text-xs font-bold bg-[#ffd700] text-black px-2 py-0.5 rounded">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-heading font-bold text-lg text-black">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="ren-reveal mt-10">
            <GoogleMapEmbed
              query="Renton, WA"
              title="Hunter's Extreme service area map centered on Renton, WA"
              className="w-full h-[340px] sm:h-[420px] rounded-2xl border border-black/15"
            />
          </div>
        </div>
      </section>

      {/* 8. BEFORE & AFTER */}
      <section
        id="before-after"
        className="py-16 sm:py-24 bg-[#F2F1EC] border-y border-black/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="ren-reveal lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
              Before &amp; After
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black leading-tight">
              Visible results on kitchens and carpets.
            </h2>
            <p className="mt-4 text-base text-neutral-700 leading-relaxed">
              Choose a room and slide across to see how daily buildup and
              foot-traffic soil clear up after a detailed visit.
            </p>
          </div>

          <div className="ren-reveal lg:col-span-8">
            <BeforeAfterSlider
              pairs={beforeAfter}
              accentBgClass="bg-black"
              accentTextClass="text-[#ffd700]"
              activeTabClass="bg-black text-[#ffd700]"
              inactiveTabClass="bg-white text-black border border-black/15 hover:bg-[#ECEBE6]"
              roundedClass="rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* 9. FAQS */}
      <section id="faq" className="py-16 sm:py-24 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="ren-reveal text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
              FAQs
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black">
              Straight answers to common questions.
            </h2>
          </div>

          <div className="ren-reveal bg-white rounded-2xl border border-black/15 px-6 sm:px-10 py-3">
            <FaqAccordion
              items={faqs}
              borderClass="border-black/10"
              questionClass="text-black"
              answerClass="text-neutral-700"
            />
          </div>
        </div>
      </section>

      {/* 10. CALL TO ACTION */}
      <section className="pb-16 sm:pb-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto bg-black text-white rounded-2xl p-8 sm:p-14 text-center border-b-4 border-[#ffd700]">
          <h2 className="font-heading font-bold text-2xl sm:text-4xl leading-tight max-w-2xl mx-auto">
            Book your Renton cleaning crew today.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-xl mx-auto">
            Quick quotes over the phone or by email &mdash; no obligation.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center bg-[#ffd700] hover:bg-[#e6c200] text-black font-semibold px-8 py-4 rounded-md transition-colors"
            >
              Call {CONTACT.phoneDisplay}
            </a>
            <a
              href={CONTACT.emailHref}
              className="inline-flex items-center justify-center border border-white/40 hover:border-[#ffd700] hover:text-[#ffd700] text-white font-semibold px-8 py-4 rounded-md transition-colors"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
      </section>

      {/* 11. FOOTER — Pure Black background for white transparent logo */}
      <footer className="bg-black text-white/75 pt-14 pb-24">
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
              House cleaning, carpet cleaning, move in &amp; move out cleaning,
              and commercial cleaning serving Renton and South King County.
            </p>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-[#ffd700]">
              Services
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-[#ffd700]">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-[#ffd700]">
              Renton Neighborhoods
            </p>
            <p className="mt-3 text-sm text-white/65 leading-relaxed">
              Renton Highlands, Kennydale, Fairwood, Benson Hill, Downtown
              Renton, and nearby communities.
            </p>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-[#ffd700]">
              Contact
            </p>
            <div className="mt-3 space-y-2 text-sm">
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
            &copy; {new Date().getFullYear()} {CONTACT.brandName}
          </span>
          <span>Renton, Washington</span>
        </div>
      </footer>
    </div>
  );
}

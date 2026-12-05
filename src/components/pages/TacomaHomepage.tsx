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

export function TacomaHomepage() {
  const { services, steps, beforeAfter, faqs } = CITY_CONTENT.tacoma;
  const pageRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const hasMountedMenu = useRef(false);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // GSAP scroll motion
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".tac-hero-anim", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.utils.toArray<HTMLElement>(".tac-zigzag-row").forEach((row) => {
        const img = row.querySelector(".tac-zigzag-img");
        const content = row.querySelector(".tac-zigzag-copy");
        if (img) {
          gsap.from(img, {
            scale: 1.06,
            opacity: 0,
            duration: 0.85,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: row,
              start: "top 84%",
              once: true,
            },
          });
        }
        if (content) {
          gsap.from(content, {
            y: 26,
            opacity: 0,
            duration: 0.75,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: row,
              start: "top 84%",
              once: true,
            },
          });
        }
      });

      gsap.utils.toArray<HTMLElement>(".tac-reveal").forEach((el) => {
        gsap.from(el, {
          y: 26,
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

  // UNIQUE MOBILE MENU #2: Asymmetric right off-canvas slide drawer + backdrop dim
  useEffect(() => {
    const drawer = drawerRef.current;
    const backdrop = backdropRef.current;
    if (!drawer || !backdrop) return;

    if (!hasMountedMenu.current) {
      hasMountedMenu.current = true;
      gsap.set(drawer, { xPercent: 100, autoAlpha: 0, pointerEvents: "none" });
      gsap.set(backdrop, { autoAlpha: 0, pointerEvents: "none" });
      return;
    }

    const links = drawer.querySelectorAll(".tac-drawer-link");

    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      const tl = gsap.timeline();
      tl.set([drawer, backdrop], { pointerEvents: "auto" })
        .set(drawer, { autoAlpha: 1 })
        .to(backdrop, { autoAlpha: 1, duration: 0.35 }, 0)
        .fromTo(
          drawer,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.5, ease: "power3.out" },
          0.06
        )
        .fromTo(
          links,
          { x: 24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.05,
            ease: "power2.out",
          },
          "-=0.2"
        );
    } else {
      document.body.style.overflow = "";
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set([drawer, backdrop], {
            autoAlpha: 0,
            pointerEvents: "none",
          });
        },
      });
      tl.to(drawer, { xPercent: 100, duration: 0.35, ease: "power3.in" }).to(
        backdrop,
        { autoAlpha: 0, duration: 0.25 },
        "-=0.2"
      );
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-black">
      {/* 1. HEADER — Dark translucent over full-bleed hero, solid black on scroll */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-black/95 backdrop-blur-md border-b border-white/15"
            : "bg-gradient-to-b from-black/85 via-black/60 to-transparent"
        }`}
      >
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
                  className={`w-4 h-4 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180 text-[#ffd700]" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="bg-black border border-white/15 rounded-lg shadow-2xl py-2">
                    {services.map((service) => (
                      <a
                        key={service.id}
                        href={`#${service.id}`}
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 text-sm text-white/85 hover:bg-[#ffd700] hover:text-black font-medium transition-colors"
                      >
                        {service.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a href="#areas" className="hover:text-[#ffd700] transition-colors">
              Service Areas
            </a>
            <a href="#steps" className="hover:text-[#ffd700] transition-colors">
              4 Steps
            </a>
            <a href="#about" className="hover:text-[#ffd700] transition-colors">
              About
            </a>
            <a
              href="#before-after"
              className="hover:text-[#ffd700] transition-colors"
            >
              Results
            </a>
            <a href="#faq" className="hover:text-[#ffd700] transition-colors">
              FAQ
            </a>
          </nav>

          <div className="hidden lg:block">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center bg-[#ffd700] hover:bg-[#e6c200] text-black font-semibold text-sm px-5 py-3 rounded transition-colors"
            >
              {CONTACT.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open Tacoma menu"
            className="lg:hidden p-2.5 text-white hover:bg-white/10 rounded transition-colors cursor-pointer"
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* UNIQUE MOBILE MENU #2: Right Off-Canvas Drawer */}
      <div
        ref={backdropRef}
        onClick={() => setMobileOpen(false)}
        className="fixed inset-0 z-[95] bg-black/65 backdrop-blur-[2px] lg:hidden invisible pointer-events-none"
      />
      <aside
        ref={drawerRef}
        className="fixed top-0 right-0 bottom-0 z-[100] w-[86vw] max-w-sm bg-black text-white p-6 flex flex-col justify-between lg:hidden overflow-y-auto shadow-2xl border-l border-white/15 invisible pointer-events-none"
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-white/15">
            <Image
              src={CONTACT.logoWhite}
              alt="Hunter's Extreme Cleaning Services"
              width={160}
              height={64}
              className="h-9 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="p-2 text-white/80 hover:text-[#ffd700] cursor-pointer"
            >
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="mt-6 flex flex-col divide-y divide-white/10">
            <div className="tac-drawer-link py-3.5">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((v) => !v)}
                className="w-full flex items-center justify-between font-heading font-semibold text-lg text-white cursor-pointer"
              >
                <span>Services</span>
                <ChevronDownIcon
                  className={`w-5 h-5 text-[#ffd700] transition-transform ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-3 flex flex-col gap-2 pl-3 border-l-2 border-[#ffd700]">
                  {services.map((service) => (
                    <a
                      key={service.id}
                      href={`#${service.id}`}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm text-white/85 hover:text-[#ffd700] py-1"
                    >
                      {service.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {[
              { label: "Service Areas", href: "#areas" },
              { label: "4 Simple Steps", href: "#steps" },
              { label: "About Us", href: "#about" },
              { label: "Why Choose Us", href: "#why-us" },
              { label: "Before & After", href: "#before-after" },
              { label: "FAQs", href: "#faq" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="tac-drawer-link py-3.5 font-heading font-semibold text-lg text-white/90 hover:text-[#ffd700]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-white/15 space-y-3">
          <a
            href={CONTACT.phoneHref}
            className="block w-full text-center bg-[#ffd700] text-black font-semibold py-3.5 rounded"
          >
            Call {CONTACT.phoneDisplay}
          </a>
          <a
            href={CONTACT.emailHref}
            className="block w-full text-center text-xs text-white/70"
          >
            {CONTACT.email}
          </a>
        </div>
      </aside>

      {/* 2. HERO SECTION — Full-Bleed Atmospheric Tacoma Kitchen */}
      <section
        id="top"
        className="relative min-h-[88vh] flex flex-col justify-end pt-28 pb-12 sm:pb-16"
      >
        <Image
          src="/images/hero-tacoma.jpg"
          alt="Spotless Tacoma craftsman kitchen with stone countertops"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/60 to-black/40" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="tac-hero-anim text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#ffd700]">
              Tacoma Cleaning Crew
            </p>
            <h1 className="tac-hero-anim mt-4 font-heading font-bold text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.1] text-white">
              Thorough home and commercial cleaning across Tacoma.
            </h1>
            <p className="tac-hero-anim mt-5 text-base sm:text-lg text-white/85 leading-relaxed">
              From North End craftsman homes to downtown offices and empty-unit
              turnovers, Hunter&apos;s Extreme does steady, honest cleaning at a
              clear price.
            </p>
            <div className="tac-hero-anim mt-8 flex flex-col sm:flex-row gap-3.5">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center justify-center bg-[#ffd700] hover:bg-[#e6c200] text-black font-semibold px-7 py-4 rounded transition-colors"
              >
                Call {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.emailHref}
                className="inline-flex items-center justify-center border border-white/50 hover:bg-white hover:text-black text-white font-semibold px-7 py-4 rounded transition-colors"
              >
                Email for a Quote
              </a>
            </div>
          </div>

          <div className="tac-hero-anim mt-12 pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-white/80">
            <div>
              <span className="text-[#ffd700] block text-xs uppercase tracking-wider font-semibold">
                Phone
              </span>
              <span className="font-medium text-white">
                {CONTACT.phoneDisplay}
              </span>
            </div>
            <div>
              <span className="text-[#ffd700] block text-xs uppercase tracking-wider font-semibold">
                Email
              </span>
              <span className="font-medium text-white">{CONTACT.email}</span>
            </div>
            <div>
              <span className="text-[#ffd700] block text-xs uppercase tracking-wider font-semibold">
                Hours
              </span>
              <span className="font-medium text-white">{CONTACT.hours}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICE AREAS — Dual-Row Opposite-Direction Black & Yellow Marquee */}
      <section
        id="areas"
        className="bg-black text-white py-10 sm:py-12 border-y border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffd700]">
              Where We Work
            </p>
            <h2 className="font-heading font-bold text-xl sm:text-2xl mt-1">
              Serving Tacoma Neighborhoods &amp; Nearby Cities
            </h2>
          </div>
          <p className="text-sm text-white/65">
            North End to South Tacoma, plus surrounding South Sound areas.
          </p>
        </div>

        <div className="space-y-3">
          <GsapMarquee
            items={SERVICE_AREAS_BY_CITY.tacoma}
            highlightCity="Tacoma"
            direction="left"
            duration={26}
            itemClass="font-heading font-bold text-xl sm:text-3xl tracking-tight text-white/90"
            highlightClass="text-black bg-[#ffd700] px-4 py-1 rounded"
            separator="/"
            separatorClass="mx-5 text-white/30"
          />
          <GsapMarquee
            items={[...SERVICE_AREAS_BY_CITY.tacoma].reverse()}
            highlightCity="Tacoma"
            direction="right"
            duration={32}
            itemClass="font-heading font-medium text-base sm:text-lg uppercase tracking-[0.14em] text-white/55"
            highlightClass="text-[#ffd700] font-bold"
            separator="·"
            separatorClass="mx-5 text-white/25"
          />
        </div>
      </section>

      {/* 4. SERVICES — Full-Width Alternating Zig-Zag Pattern (4 Services) */}
      <section id="services" className="bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-10">
          <div className="tac-reveal max-w-2xl">
            <p className="inline-block bg-black text-[#ffd700] text-xs font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded">
              Services
            </p>
            <h2 className="mt-4 font-heading font-bold text-2xl sm:text-4xl text-black">
              Practical cleaning for Tacoma homes and local businesses.
            </h2>
          </div>
        </div>

        <div className="divide-y divide-black/10 border-t border-b border-black/10">
          {services.map((service, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={service.id}
                id={service.id}
                className="tac-zigzag-row grid grid-cols-1 lg:grid-cols-2"
              >
                <div
                  className={`relative min-h-[260px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="tac-zigzag-img object-cover"
                  />
                </div>

                <div
                  className={`tac-zigzag-copy flex items-center px-5 py-10 sm:px-10 lg:px-16 xl:px-20 ${
                    isEven
                      ? "lg:order-1 bg-[#F5F4F0]"
                      : "lg:order-2 bg-white"
                  }`}
                >
                  <div className="max-w-lg">
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] bg-[#ffd700] text-black px-2.5 py-1 rounded">
                      Service 0{idx + 1}
                    </span>
                    <h3 className="mt-3 font-heading font-bold text-2xl sm:text-3xl text-black">
                      {service.title}
                    </h3>
                    <p className="mt-3.5 text-base leading-relaxed text-neutral-700">
                      {service.details}
                    </p>
                    <ul className="mt-5 space-y-2 text-sm text-neutral-800">
                      {service.highlights.map((h) => (
                        <li key={h}>&mdash; {h}</li>
                      ))}
                    </ul>
                    <div className="mt-7">
                      <a
                        href={CONTACT.phoneHref}
                        className="inline-flex items-center justify-center bg-black hover:bg-[#ffd700] hover:text-black text-white font-semibold text-sm px-6 py-3 rounded transition-colors"
                      >
                        Request {service.title}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. 4 SIMPLE STEPS — 2x2 Structured Editorial Grid */}
      <section id="steps" className="py-16 sm:py-24 bg-[#F5F4F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="tac-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
                Simple Process
              </p>
              <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black">
                Four steps from first message to finished work.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-700 max-w-md">
              No long forms or confusing packages. Just a quick conversation and
              dependable follow-through.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className="tac-reveal bg-white p-7 sm:p-9 rounded-lg border border-black/15 flex flex-col sm:flex-row gap-5 items-start"
              >
                <span className="font-heading font-extrabold text-2xl sm:text-3xl bg-[#ffd700] text-black px-3 py-1.5 rounded leading-none shrink-0">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-heading font-bold text-xl text-black">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-neutral-700">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ABOUT US */}
      <section id="about" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="tac-reveal lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
              About Us
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black leading-tight">
              Hardworking local people who take pride in a tidy room.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-700">
              Tacoma homes have character — original wood trim, tall windows,
              older radiators, and busy entryways that catch Pacific Northwest
              rain and mud. We clean with care for the materials in your home,
              never rushing through corners just to beat a clock.
            </p>
            <p className="mt-4 text-base leading-relaxed text-neutral-700">
              Whether you need regular house upkeep, deep carpet extraction, or
              a full move in &amp; move out clean, Hunter&apos;s Extreme keeps
              things personal, punctual, and clear.
            </p>
          </div>

          <div className="tac-reveal lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-black/15">
              <Image
                src="/images/about-team.jpg"
                alt="Hunter's Extreme cleaner wiping kitchen counter carefully"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US + REAL GOOGLE MAP (Map left, copy right) */}
      <section
        id="why-us"
        className="py-16 sm:py-24 bg-[#F5F4F0] border-t border-black/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="tac-reveal lg:col-span-6 order-2 lg:order-1">
            <GoogleMapEmbed
              query="Tacoma, WA"
              title="Hunter's Extreme service area map centered on Tacoma, WA"
              className="w-full h-[340px] sm:h-[430px] rounded-lg border border-black/15"
            />
          </div>

          <div className="tac-reveal lg:col-span-6 order-1 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
              Why Choose Hunter&apos;s Extreme
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black">
              Dependable local work in Tacoma, every visit.
            </h2>

            <div className="mt-7 space-y-5">
              {[
                {
                  heading: "We arrive in the window we promise",
                  copy: "If Tacoma traffic ever slows us down, we call ahead so you are never left guessing.",
                },
                {
                  heading: "No pushy upsells",
                  copy: "You tell us what matters most in your home or office and we focus our time right there.",
                },
                {
                  heading: "Supplies and equipment ready",
                  copy: "From steam extraction gear to microfiber cloths, our crew arrives stocked for the job.",
                },
                {
                  heading: "One team for full turnovers",
                  copy: "Combining move in & move out cleaning with carpet extraction takes one phone call instead of two.",
                },
              ].map((item) => (
                <div
                  key={item.heading}
                  className="pl-4 border-l-4 border-[#ffd700]"
                >
                  <h3 className="font-heading font-semibold text-base sm:text-lg text-black">
                    {item.heading}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-700 leading-relaxed">
                    {item.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. BEFORE & AFTER — Pure Black Showcase */}
      <section id="before-after" className="py-16 sm:py-24 bg-black text-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="tac-reveal max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffd700]">
              Before &amp; After
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-white">
              Real rooms, cleared and refreshed.
            </h2>
            <p className="mt-3 text-base text-white/75">
              Drag the divider to compare kitchens and carpets before and after
              our crew finishes.
            </p>
          </div>

          <div className="tac-reveal">
            <BeforeAfterSlider
              pairs={beforeAfter}
              accentBgClass="bg-[#ffd700]"
              accentTextClass="text-black"
              activeTabClass="bg-[#ffd700] text-black font-semibold"
              inactiveTabClass="bg-white/10 text-white/85 hover:bg-white/20"
              roundedClass="rounded-lg"
              darkSurface
            />
          </div>
        </div>
      </section>

      {/* 9. FAQS */}
      <section id="faq" className="py-16 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="tac-reveal mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
              Questions &amp; Answers
            </p>
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-4xl text-black">
              Good to know before you schedule.
            </h2>
          </div>

          <div className="tac-reveal">
            <FaqAccordion
              items={faqs}
              borderClass="border-black/15"
              questionClass="text-black"
              answerClass="text-neutral-700"
            />
          </div>
        </div>
      </section>

      {/* 10. CALL TO ACTION — Bold Yellow Band with Black Text/Button */}
      <section className="bg-[#ffd700] text-black py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-heading font-bold text-2xl sm:text-4xl leading-tight text-black">
              Need a hand with cleaning in Tacoma?
            </h2>
            <p className="mt-3 text-base sm:text-lg text-black/80">
              Reach out today for a straightforward quote and open dates this
              week.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center bg-black hover:bg-neutral-900 text-[#ffd700] font-semibold px-7 py-4 rounded transition-colors"
            >
              Call {CONTACT.phoneDisplay}
            </a>
            <a
              href={CONTACT.emailHref}
              className="inline-flex items-center justify-center border-2 border-black hover:bg-black hover:text-white text-black font-semibold px-7 py-4 rounded transition-colors"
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
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              Residential cleaning, carpet cleaning, move in &amp; move out
              cleaning, and commercial cleaning across Tacoma, WA.
            </p>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-[#ffd700]">
              Services
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-[#ffd700]">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-[#ffd700]">
              Tacoma Coverage
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              North End, Proctor, Stadium District, University Place, Fircrest,
              Ruston, and nearby Pierce County neighborhoods.
            </p>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm uppercase tracking-wider text-[#ffd700]">
              Get in Touch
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
          <span>Tacoma, Washington</span>
        </div>
      </footer>
    </div>
  );
}

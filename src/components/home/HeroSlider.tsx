"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Plane, Ship, Truck, ArrowRight, Globe2, Clock, ShieldCheck } from "lucide-react";
import { useDesign } from "@/context/DesignContext";

interface Slide {
  id: number;
  tagline: string;
  heading: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  bgGradient: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
}

const slides: Slide[] = [
  {
    id: 1,
    tagline: "INTERNATIONAL AIR CARGO SOLUTIONS",
    heading: "MAKE YOUR BUSINESS SOAR HIGH",
    description: "Scheduled and charter air freight connecting Hong Kong (HKG) and China airports directly to European, North American, and Asian commercial gateways with rapid customs transit.",
    icon: <Plane className="w-8 h-8 text-crimson" />,
    image: "/images/armach/slider01.jpg",
    bgGradient: "from-navy-dark/95 via-navy/90 to-slate-marine/80",
    primaryCtaText: "EXPLORE AIR FREIGHT",
    primaryCtaLink: "/services#air-freight",
    secondaryCtaText: "REQUEST A QUOTE",
    secondaryCtaLink: "/contact#inquiry",
  },
  {
    id: 2,
    tagline: "GLOBAL CONTAINER LINER LOGISTICS",
    heading: "AN OCEAN OF POSSIBILITIES",
    description: "Cost-effective FCL and LCL containerized ocean freight from Hong Kong, Shenzhen, and Guangdong ports with dedicated carrier space agreements worldwide.",
    icon: <Ship className="w-8 h-8 text-crimson" />,
    image: "/images/armach/slider02.jpg",
    bgGradient: "from-[#081C33]/95 via-navy/90 to-[#184E77]/80",
    primaryCtaText: "EXPLORE OCEAN FREIGHT",
    primaryCtaLink: "/services#ocean-freight",
    secondaryCtaText: "TRACK CARRIER",
    secondaryCtaLink: "/tracking",
  },
  {
    id: 3,
    tagline: "SUPPLY CHAIN & INLAND INTEGRATION",
    heading: "WE HANDLE WITH CARE",
    description: "Secure bonded warehousing, Container Freight Station (CFS) operations, and cross-border trailer fleets bridging Hong Kong & Greater Bay Area industrial corridors to major ports.",
    icon: <Truck className="w-8 h-8 text-crimson" />,
    image: "/images/armach/slider03.jpg",
    bgGradient: "from-navy/95 via-[#103A63]/90 to-slate-marine/80",
    primaryCtaText: "INLAND & WAREHOUSING",
    primaryCtaLink: "/services#warehousing-inland",
    secondaryCtaText: "CONTACT HONG KONG TEAM",
    secondaryCtaLink: "/contact",
  },
];

export default function HeroSlider() {
  const { isV2 } = useDesign();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const active = slides[currentSlide];

  if (isV2) {
    return (
      <section className="relative w-full bg-navy-dark text-white overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-crimson/20 border border-crimson/40 text-xs font-bold uppercase tracking-widest text-teal-200">
                <Globe2 className="w-3.5 h-3.5 text-crimson" />
                <span>DAC Pacific Limited | Hong Kong &amp; China</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08]">
                Precision Freight Across{" "}
                <span className="text-crimson">Hong Kong</span> &amp; Greater Bay Area
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Scheduled air cargo via HKG, FCL/LCL ocean freight from Hong Kong, Shenzhen, and Guangdong ports, licensed HK C&amp;ED &amp; China customs brokerage, and bonded CFS warehousing.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact#inquiry"
                  className="bg-crimson hover:bg-crimson-hover text-white font-bold px-6 py-3.5 rounded-lg shadow-lg transition-all flex items-center gap-2 text-sm"
                >
                  <span>REQUEST FREIGHT QUOTE</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-lg border border-white/20 transition-all text-sm"
                >
                  EXPLORE SERVICES
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-white/5 backdrop-blur-md shadow-2xl">
                <div className="relative h-48">
                  <img
                    src={active.image}
                    alt={active.heading}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/30 to-transparent"></div>
                  <span className="absolute bottom-3 left-4 text-[11px] font-bold uppercase tracking-widest text-teal-300">
                    Active Gateways: HKG | HK | Shenzhen | Guangdong
                  </span>
                </div>
                <div className="p-5 grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="flex items-center gap-1.5 text-teal-300 font-bold mb-1">
                      <Plane className="w-3.5 h-3.5" />
                      <span>Air Hub</span>
                    </div>
                    <p className="text-slate-200 font-semibold">HKG International Airport</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="flex items-center gap-1.5 text-teal-300 font-bold mb-1">
                      <Ship className="w-3.5 h-3.5" />
                      <span>Sea Gateways</span>
                    </div>
                    <p className="text-slate-200 font-semibold">HK, Shenzhen &amp; Guangdong</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="flex items-center gap-1.5 text-teal-300 font-bold mb-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>HKT Hours</span>
                    </div>
                    <p className="text-slate-200 font-semibold">Mon-Sat 9:00 AM - 6:00 PM</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="flex items-center gap-1.5 text-teal-300 font-bold mb-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Direct Desk</span>
                    </div>
                    <p className="text-slate-200 font-semibold">info@dacpacific.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full overflow-hidden min-h-[520px] md:min-h-[580px] lg:min-h-[640px] flex items-center bg-navy-dark">
      {/* Background Image from Crawled Benchmark */}
      <div className="absolute inset-0 z-0">
        <img
          src={active.image}
          alt={active.heading}
          className="w-full h-full object-cover object-center transition-all duration-1000 transform scale-105"
        />
        {/* Dynamic Dark Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-r ${active.bgGradient} backdrop-blur-[1px]`}></div>
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
      </div>

      {/* Slide Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full z-10">
        <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-left-4 duration-700">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold tracking-widest text-slate-soft uppercase">
            {active.icon}
            <span>{active.tagline}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight drop-shadow-sm">
            {active.heading}
          </h1>

          {/* Subtitle / Description */}
          <p className="text-base sm:text-lg md:text-xl text-slate-soft leading-relaxed max-w-2xl drop-shadow-xs">
            {active.description}
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href={active.primaryCtaLink}
              className="bg-crimson hover:bg-crimson-hover text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-md shadow-lg transition-all hover:shadow-crimson/30 flex items-center gap-2 group"
            >
              <span>{active.primaryCtaText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href={active.secondaryCtaLink}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-md border border-white/30 backdrop-blur-sm transition-all"
            >
              {active.secondaryCtaText}
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute right-4 bottom-8 sm:right-8 sm:bottom-12 z-20 flex items-center space-x-3">
        <button
          onClick={prevSlide}
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all hover:scale-105"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all hover:scale-105"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 sm:left-8 sm:translate-x-0 z-20 flex items-center space-x-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === currentSlide ? "w-8 bg-crimson" : "w-2.5 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Bus,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  FileCheck2,
  FlaskConical,
  Laptop,
  Pause,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Trophy,
  Utensils,
} from "lucide-react";
import { YoutubeIcon } from "@/components/SocialIcons";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import {
  BOARD_TOPPERS,
  CAMPUS_FACILITY_PLUGINS,
  CAMPUS_PHOTO_CAROUSEL,
  PARENT_TESTIMONIALS,
  SMART_APP_HIGHLIGHTS,
  WEBSITE_SCHOOL_INFO,
} from "@/data/schoolWebsiteData";

const PHOTO_CATEGORIES = [
  "All",
  "Campus",
  "Academics",
  "Labs",
  "Celebrations",
] as const;

function getFacilityIcon(id: string) {
  switch (id) {
    case "smart-class":
      return <Laptop className="h-4 w-4" />;
    case "science-labs":
      return <FlaskConical className="h-4 w-4" />;
    case "computer-ai":
      return <Cpu className="h-4 w-4" />;
    case "atl-robotics":
      return <Sparkles className="h-4 w-4" />;
    case "library":
      return <BookOpen className="h-4 w-4" />;
    case "sports":
      return <Trophy className="h-4 w-4" />;
    case "cafeteria":
      return <Utensils className="h-4 w-4" />;
    default:
      return <Bus className="h-4 w-4" />;
  }
}

interface CampusFacilitiesProps {
  onOpenDisclosure: () => void;
  onOpenCallback: () => void;
}

export default function CampusFacilitiesAndMedia({
  onOpenDisclosure,
  onOpenCallback,
}: CampusFacilitiesProps) {
  // Interactive Campus Design Plugin State
  const [activePluginId, setActivePluginId] = useState(
    CAMPUS_FACILITY_PLUGINS[0].id
  );
  const activePlugin =
    CAMPUS_FACILITY_PLUGINS.find((f) => f.id === activePluginId) ||
    CAMPUS_FACILITY_PLUGINS[0];

  // Photo Gallery Carousel State
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof PHOTO_CATEGORIES)[number]>("All");
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const filteredSlides =
    selectedCategory === "All"
      ? CAMPUS_PHOTO_CAROUSEL
      : CAMPUS_PHOTO_CAROUSEL.filter((p) => p.category === selectedCategory);
  const safeIdx = slideIdx % filteredSlides.length;
  const activeSlide = filteredSlides[safeIdx];

  useEffect(() => {
    if (!isPlaying || filteredSlides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % filteredSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying, filteredSlides.length]);

  return (
    <div className="space-y-16 py-14">
      {/* 1. A CAMPUS DESIGNED FOR CURIOSITY — INTERACTIVE 8-PLUGIN EXPLORER */}
      <section id="campus-design" className="mx-auto max-w-7xl px-4 sm:px-6">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
                WORLD-CLASS INFRASTRUCTURE
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-stone-900 mt-1">
                A Campus Designed for Curiosity
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 max-w-md">
              Click any facility below to inspect classrooms, labs, cafeteria, library,
              sports complex, and GPS transport with campus visuals.
            </p>
          </div>

          {/* Clickable Facility Plugin Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-6">
            {CAMPUS_FACILITY_PLUGINS.map((item) => {
              const active = item.id === activePlugin.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePluginId(item.id)}
                  className={`rounded-2xl px-3 py-3 text-xs font-bold border flex flex-col items-center justify-center gap-1.5 text-center transition ${
                    active
                      ? "bg-[#5c0b16] text-amber-300 border-amber-400 shadow-lg -translate-y-0.5"
                      : "bg-white text-stone-700 border-stone-200 hover:bg-amber-50 hover:border-amber-300"
                  }`}
                >
                  <span>{getFacilityIcon(item.id)}</span>
                  <span className="leading-tight">{item.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Active Facility Showcase Card */}
          <div className="rounded-3xl bg-white border-2 border-amber-800/15 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[380px] bg-stone-900">
              <img
                key={activePlugin.id}
                src={activePlugin.image}
                alt={activePlugin.name}
                className="h-full w-full object-cover transition duration-500"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-2xl bg-stone-950/75 backdrop-blur-md border border-white/15 px-4 py-2.5 text-white">
                <p className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                  Campus Facility Preview
                </p>
                <p className="text-sm font-black">{activePlugin.tagline}</p>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-900 font-extrabold text-[11px] px-3 py-1 uppercase">
                  {getFacilityIcon(activePlugin.id)}
                  {activePlugin.shortLabel}
                </span>
                <h3 className="text-2xl font-black text-stone-900">
                  {activePlugin.name}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {activePlugin.description}
                </p>

                <ul className="space-y-2 pt-1">
                  {activePlugin.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-stone-800"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-stone-200">
                <img
                  src={activePlugin.secondaryImage}
                  alt={`${activePlugin.name} view`}
                  className="h-16 w-24 rounded-xl object-cover border border-stone-200 shrink-0"
                />
                <div className="text-xs">
                  <p className="font-bold text-stone-900">Want to see it in person?</p>
                  <button
                    type="button"
                    onClick={onOpenCallback}
                    className="text-rose-800 font-extrabold hover:underline inline-flex items-center gap-1 mt-0.5"
                  >
                    <span>Book a Guided Campus Tour</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 2. INTERACTIVE CAMPUS PHOTO CAROUSEL */}
      <section id="campus-gallery" className="mx-auto max-w-7xl px-4 sm:px-6">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase flex items-center gap-1.5">
                <Camera className="h-3.5 w-3.5" />
                CAMPUS GLIMPSES
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-stone-900 mt-1">
                Life at Surya Valley
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {PHOTO_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setSlideIdx(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                    selectedCategory === cat
                      ? "bg-rose-900 text-white border-rose-900"
                      : "bg-white text-stone-700 border-stone-300 hover:bg-amber-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-800/20 bg-stone-950">
            <div className="relative h-[300px] sm:h-[430px] w-full">
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                className="h-full w-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/25 to-transparent" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="rounded-full bg-amber-400 text-stone-950 font-extrabold text-[11px] uppercase tracking-wider px-3.5 py-1 shadow">
                  {activeSlide.category} • 0{safeIdx + 1} / 0{filteredSlides.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="rounded-full bg-stone-950/70 hover:bg-stone-950 text-white border border-white/25 px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 backdrop-blur-sm transition"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" /> Auto-Play
                    </>
                  )}
                </button>
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="max-w-xl">
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    {activeSlide.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-100/90 mt-1">
                    {activeSlide.caption}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx(
                        (prev) =>
                          (prev - 1 + filteredSlides.length) % filteredSlides.length
                      )
                    }
                    aria-label="Previous photo"
                    className="h-11 w-11 rounded-full bg-white/15 hover:bg-amber-400 hover:text-stone-950 text-white border border-white/30 flex items-center justify-center backdrop-blur-sm transition"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx((prev) => (prev + 1) % filteredSlides.length)
                    }
                    aria-label="Next photo"
                    className="h-11 w-11 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 flex items-center justify-center shadow-lg transition"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-[#2c060c] p-3 flex gap-2.5 overflow-x-auto">
              {filteredSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`relative h-16 w-28 sm:w-32 rounded-xl overflow-hidden shrink-0 border-2 transition ${
                    idx === safeIdx
                      ? "border-amber-400 scale-[1.03]"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 3. WATCH SURYA VALLEY IN ACTION (CAMPUS VIDEO + YOUTUBE CTA) & BOARD TOPPERS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <RevealOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Campus Video Showcase */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-stone-200 shadow-lg overflow-hidden flex flex-col justify-between">
              <div className="relative h-64 sm:h-72 bg-stone-950 group">
                <img
                  src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80"
                  alt="Watch Surya Valley Campus Film"
                  className="h-full w-full object-cover opacity-75 group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent flex flex-col items-center justify-center text-center p-6">
                  <a
                    href={WEBSITE_SCHOOL_INFO.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Watch Campus Film on YouTube"
                    className="h-16 w-16 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-2xl ring-4 ring-white/25 transition hover:scale-105"
                  >
                    <Play className="h-7 w-7 fill-white ml-1" />
                  </a>
                  <p className="text-white font-black text-lg sm:text-xl mt-4">
                    Watch Surya Valley in Action
                  </p>
                  <p className="text-xs text-amber-100/90 max-w-md mt-1">
                    Morning assemblies, Annual Day &lsquo;Udaan&rsquo;, robotics expo, and classroom moments.
                  </p>
                </div>
              </div>

              <div className="p-5 flex flex-wrap items-center justify-between gap-3 bg-stone-50">
                <div>
                  <p className="font-extrabold text-stone-900 text-sm">
                    Official Campus Tour & Celebrations Channel
                  </p>
                  <p className="text-xs text-stone-500">
                    Subscribe to see student achievements and cultural programs.
                  </p>
                </div>
                <a
                  href={WEBSITE_SCHOOL_INFO.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-5 py-2.5 transition"
                >
                  <YoutubeIcon className="h-4 w-4" />
                  <span>Watch on YouTube</span>
                </a>
              </div>
            </div>

            {/* CBSE Merit / Toppers Wall */}
            <div className="lg:col-span-5 rounded-3xl heritage-bg text-amber-50 p-6 sm:p-7 border border-amber-400/30 shadow-xl flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold tracking-widest text-amber-300 uppercase flex items-center gap-1.5">
                  <Award className="h-4 w-4" />
                  PRIDE OF JAIPUR • CBSE MERIT WALL
                </p>
                <h3 className="text-2xl font-black text-white mt-1">
                  Our Shining Board Toppers
                </h3>
              </div>

              <div className="space-y-3">
                {BOARD_TOPPERS.map((topper) => (
                  <div
                    key={topper.name}
                    className="rounded-2xl bg-white/10 border border-white/15 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-extrabold text-white text-sm">
                        {topper.name}
                      </p>
                      <p className="text-[11px] text-amber-200/85">
                        {topper.stream} • {topper.badge}
                      </p>
                    </div>
                    <span className="rounded-xl bg-amber-400 text-stone-950 font-black text-base px-3 py-1 shrink-0">
                      {topper.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 4. SURYA VALLEY SMART SCHOOL APP ECOSYSTEM SHOWCASE (OUR BIGGEST EDGE) */}
      <section id="smart-app" className="mx-auto max-w-7xl px-4 sm:px-6">
        <RevealOnScroll>
          <div className="rounded-3xl heritage-bg text-amber-50 p-7 sm:p-10 border-2 border-amber-400/40 shadow-2xl space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="max-w-2xl space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 text-stone-950 font-extrabold text-[11px] uppercase tracking-wider px-3.5 py-1">
                  <Smartphone className="h-3.5 w-3.5" />
                  OWN BRANDED DIGITAL CAMPUS APP
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-white">
                  Connected Directly to Surya Valley Smart School App
                </h2>
                <p className="text-sm text-amber-100/85 leading-relaxed">
                  No third-party cluttered portals. Our dedicated mobile & desktop app
                  connects Principal, Teachers, and Parents in real time with 18 security
                  locks and 1-tap English/Hindi switching.
                </p>
              </div>
              <a
                href={WEBSITE_SCHOOL_INFO.smartAppUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-xs sm:text-sm px-6 py-3.5 inline-flex items-center gap-2 shrink-0 w-fit shadow-lg transition"
              >
                <span>Launch Smart School App</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SMART_APP_HIGHLIGHTS.map((block) => (
                <div
                  key={block.role}
                  className="rounded-2xl bg-white/10 border border-white/15 p-5 space-y-3"
                >
                  <h3 className="font-black text-amber-300 text-base flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    {block.role}
                  </h3>
                  <ul className="space-y-2 text-xs text-amber-50/90">
                    {block.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 5. PARENT TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
              TRUSTED BY JAIPUR FAMILIES
            </p>
            <h2 className="text-3xl font-black text-stone-900 mt-1">
              What Parents & Alumni Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PARENT_TESTIMONIALS.map((t) => (
              <div
                key={t.parent}
                className="rounded-2xl bg-white border border-stone-200 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </div>
                <div className="border-t border-stone-100 pt-3">
                  <p className="font-extrabold text-stone-900 text-xs">{t.parent}</p>
                  <p className="text-[11px] text-stone-500">{t.child}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      {/* 6. BE A PART OF SURYA VALLEY FAMILY — 4 CLICKABLE ACTION CARDS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <RevealOnScroll>
          <div className="rounded-3xl bg-amber-400 text-stone-950 p-7 sm:p-10 shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold tracking-widest text-[#4e0914] uppercase">
                  ADMISSIONS OPEN {WEBSITE_SCHOOL_INFO.session}
                </p>
                <h2 className="text-3xl sm:text-4xl font-black text-[#4e0914] mt-1">
                  Be a Part of the Surya Valley Family
                </h2>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-stone-900/85 max-w-md">
                Give your child an education built on knowledge, discipline, and digital
                care. Choose an action below to connect with our admission desk.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <a
                href="#admissions"
                className="rounded-2xl bg-white hover:bg-stone-50 p-5 shadow-sm transition group"
              >
                <p className="text-xs font-extrabold text-rose-800 uppercase">Step 01</p>
                <h3 className="font-black text-stone-900 text-base mt-1 flex items-center justify-between">
                  <span>How to Apply</span>
                  <ArrowRight className="h-4 w-4 text-rose-800 group-hover:translate-x-1 transition" />
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  Check class-wise age criteria, fee estimate & online form.
                </p>
              </a>

              <button
                type="button"
                onClick={onOpenCallback}
                className="text-left rounded-2xl bg-white hover:bg-stone-50 p-5 shadow-sm transition group"
              >
                <p className="text-xs font-extrabold text-rose-800 uppercase">Step 02</p>
                <h3 className="font-black text-stone-900 text-base mt-1 flex items-center justify-between">
                  <span>Enquire for Admission</span>
                  <ArrowRight className="h-4 w-4 text-rose-800 group-hover:translate-x-1 transition" />
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  Request a callback from our Jaipur admission counsellor.
                </p>
              </button>

              <button
                type="button"
                onClick={onOpenDisclosure}
                className="text-left rounded-2xl bg-white hover:bg-stone-50 p-5 shadow-sm transition group"
              >
                <p className="text-xs font-extrabold text-rose-800 uppercase">Transparency</p>
                <h3 className="font-black text-stone-900 text-base mt-1 flex items-center justify-between">
                  <span>Fees & Disclosure</span>
                  <FileCheck2 className="h-4 w-4 text-emerald-700" />
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  View CBSE Affiliation, Fire NOC & Appendix IX disclosure.
                </p>
              </button>

              <a
                href="#quick-contact"
                className="rounded-2xl bg-[#4e0914] hover:bg-[#6a1020] text-white p-5 shadow-sm transition group"
              >
                <p className="text-xs font-extrabold text-amber-300 uppercase">Campus Tour</p>
                <h3 className="font-black text-white text-base mt-1 flex items-center justify-between">
                  <span>Visit Our Campus</span>
                  <ArrowRight className="h-4 w-4 text-amber-300 group-hover:translate-x-1 transition" />
                </h3>
                <p className="text-xs text-amber-100/85 mt-1">
                  View Vaishali Nagar Google Map & office timings.
                </p>
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}

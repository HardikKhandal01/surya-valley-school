/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useState } from "react";
import {
  Award,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Pause,
  Play,
  Quote,
  Star,
  X,
} from "lucide-react";
import {
  BOARD_TOPPERS,
  CAMPUS_PHOTO_CAROUSEL,
  CBSE_DISCLOSURE_ITEMS,
  PARENT_TESTIMONIALS,
  PRINCIPAL_MESSAGE,
  SCHOOL_TRUST_STATS,
  WEBSITE_SCHOOL_INFO,
} from "@/data/schoolWebsiteData";

const PHOTO_CATEGORIES = ["All", "Campus", "Academics", "Labs", "Celebrations"] as const;

export default function CampusShowcaseAndTrust() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof PHOTO_CATEGORIES)[number]>("All");
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showDisclosure, setShowDisclosure] = useState(false);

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

  function handleCategoryChange(cat: (typeof PHOTO_CATEGORIES)[number]) {
    setSelectedCategory(cat);
    setSlideIdx(0);
  }

  return (
    <div className="space-y-16">
      {/* 1. TRUST NUMBERS STRIP */}
      <section className="bg-amber-400 text-stone-950 border-y-2 border-amber-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {SCHOOL_TRUST_STATS.map((stat) => (
            <div key={stat.label} className="space-y-0.5">
              <p className="text-3xl sm:text-4xl font-black tracking-tight text-[#4e0914]">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wide">
                {stat.label}
              </p>
              <p className="text-[11px] font-semibold text-stone-800/80">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. INTERACTIVE CAMPUS PHOTO CAROUSEL */}
      <section id="campus-gallery" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase flex items-center gap-1.5">
              <Camera className="h-3.5 w-3.5" />
              LIFE AT SURYA VALLEY
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900 mt-1 uppercase">
              Campus Photo Tour & Facilities
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PHOTO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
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

        {/* Main Carousel Frame */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-800/20 bg-stone-950">
          <div className="relative h-[300px] sm:h-[440px] w-full">
            <img
              src={activeSlide.image}
              alt={activeSlide.title}
              className="h-full w-full object-cover transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/25 to-transparent" />

            {/* Top Controls */}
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

            {/* Bottom Caption + Arrows */}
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

          {/* Clickable Thumbnail Strip */}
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
      </section>

      {/* 3. PRINCIPAL'S DESK + BOARD TOPPERS WALL */}
      <section id="principals-desk" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Principal's Message */}
          <div className="lg:col-span-7 rounded-3xl bg-white border-2 border-amber-800/15 p-6 sm:p-8 shadow-lg flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
                  FROM THE PRINCIPAL&apos;S DESK
                </p>
                <button
                  type="button"
                  onClick={() => setShowDisclosure(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-[11px] px-3 py-1 transition"
                >
                  <FileCheck2 className="h-3.5 w-3.5" />
                  CBSE Mandatory Disclosure
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 items-start">
                <img
                  src={PRINCIPAL_MESSAGE.campusPhoto}
                  alt="Surya Valley Campus Leadership"
                  className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl object-cover border-2 border-amber-400 shadow shrink-0"
                />
                <div className="space-y-2">
                  <Quote className="h-6 w-6 text-amber-500" />
                  <p className="text-sm sm:text-base text-stone-800 italic leading-relaxed">
                    &ldquo;{PRINCIPAL_MESSAGE.quote}&rdquo;
                  </p>
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                {PRINCIPAL_MESSAGE.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl bg-amber-50/70 border border-amber-200/70 p-3 text-xs font-semibold text-stone-800 flex items-start gap-2"
                  >
                    <CheckCircle2 className="h-4 w-4 text-rose-800 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-stone-200 pt-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-black text-stone-900 text-base">
                  {PRINCIPAL_MESSAGE.name}
                </p>
                <p className="text-xs text-stone-500">
                  {PRINCIPAL_MESSAGE.designation}
                </p>
              </div>
              <a
                href={`https://wa.me/${WEBSITE_SCHOOL_INFO.whatsapp}?text=${encodeURIComponent(
                  "Namaste Surya Valley School, I would like to book a Campus Visit with the Principal."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-rose-900 hover:bg-rose-800 text-white font-bold text-xs px-4 py-2.5 transition"
              >
                Book Campus Visit
              </a>
            </div>
          </div>

          {/* Board Toppers Wall */}
          <div className="lg:col-span-5 rounded-3xl heritage-bg text-amber-50 p-6 sm:p-8 border border-amber-400/30 shadow-xl flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-extrabold tracking-widest text-amber-300 uppercase flex items-center gap-1.5">
                <Award className="h-4 w-4" />
                PRIDE OF JAIPUR • CBSE MERIT WALL
              </p>
              <h3 className="text-2xl font-black text-white mt-1 uppercase">
                Our Shining Toppers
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
      </section>

      {/* 4. PARENT TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-7">
          <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
            TRUSTED BY JAIPUR FAMILIES
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 mt-1 uppercase">
            What Our Parents Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PARENT_TESTIMONIALS.map((t) => (
            <div
              key={t.parent}
              className="rounded-2xl bg-white border border-stone-200 p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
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
      </section>

      {/* CBSE Mandatory Public Disclosure Modal */}
      {showDisclosure && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-black text-stone-900 flex items-center gap-2 text-sm sm:text-base">
                <FileCheck2 className="h-5 w-5 text-emerald-600" />
                CBSE Mandatory Public Disclosure (Appendix IX)
              </h3>
              <button type="button" onClick={() => setShowDisclosure(false)}>
                <X className="h-5 w-5 text-stone-400" />
              </button>
            </div>
            <div className="space-y-2.5">
              {CBSE_DISCLOSURE_ITEMS.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-xl bg-stone-50 border border-stone-200 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-bold text-stone-600">{row.label}</span>
                  <span className="font-extrabold text-stone-900">{row.value}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowDisclosure(false)}
              className="w-full rounded-xl bg-rose-900 text-white font-bold py-2.5 text-xs"
            >
              Close Disclosure
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
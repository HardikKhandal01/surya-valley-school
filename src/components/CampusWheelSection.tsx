/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Sparkles,
} from "lucide-react";
import { CAMPUS_WHEEL_SLICES } from "@/data/schoolWebsiteData";

export default function CampusWheelSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = CAMPUS_WHEEL_SLICES.length;
  const active = CAMPUS_WHEEL_SLICES[activeIndex];
  const stepAngle = 360 / total;
  const wheelRotation = -activeIndex * stepAngle;

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % total);
  }

  return (
    <section
      id="campus-wheel"
      className="heritage-bg text-amber-50 relative overflow-hidden py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Editorial Spotlight with Live Photo Preview */}
        <div className="lg:col-span-5 space-y-4 z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 border border-amber-300/30 px-3.5 py-1 text-xs font-bold tracking-widest text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{active.tag}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.08] text-white uppercase">
            {active.title}
          </h1>

          {/* Live Spotlight Photo Banner */}
          <div className="relative h-44 sm:h-48 w-full rounded-2xl overflow-hidden border-2 border-amber-400/40 shadow-xl">
            <img
              src={active.image}
              alt={active.title}
              className="h-full w-full object-cover transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/15 to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-lg bg-amber-400 text-stone-950 font-extrabold text-xs px-3 py-1 tracking-wide shadow">
              {active.highlight}
            </span>
          </div>

          <p className="text-sm sm:text-base text-amber-100/90 leading-relaxed">
            {active.description}
          </p>

          <ul className="space-y-2 pt-1">
            {active.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-amber-50/90"
              >
                <CheckCircle2 className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {/* Wheel Rotation Controls */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={goPrev}
              className="h-11 w-11 rounded-full border border-amber-300/35 bg-white/10 hover:bg-amber-400 hover:text-stone-950 flex items-center justify-center transition"
              aria-label="Previous section"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-xs sm:text-sm px-5 py-3 inline-flex items-center gap-2 shadow-lg transition"
            >
              <RotateCw className="h-4 w-4" />
              <span>Rotate Campus Wheel</span>
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="text-xs font-mono text-amber-200/80 ml-1">
              0{activeIndex + 1} / 0{total}
            </span>
          </div>
        </div>

        {/* Right Interactive Rotating Round Table / Wheel */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
          <div className="relative w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] flex items-center justify-center">
            {/* Rotating Parchment Disc */}
            <div
              className="parchment-wheel w-full h-full rounded-full border-4 border-amber-300/70 relative transition-transform duration-700 ease-out"
              style={{ transform: `rotate(${wheelRotation}deg)` }}
            >
              {/* Decorative Inner Ring */}
              <div className="absolute inset-8 sm:inset-12 rounded-full border border-dashed border-rose-900/25 pointer-events-none" />

              {/* 6 Clickable Photo Medallions */}
              {CAMPUS_WHEEL_SLICES.map((slice, idx) => {
                const angleRad = ((idx * stepAngle - 180) * Math.PI) / 180;
                const radiusPct = 36;
                const xPct = 50 + radiusPct * Math.cos(angleRad);
                const yPct = 50 + radiusPct * Math.sin(angleRad);
                const isSelected = idx === activeIndex;

                return (
                  <button
                    key={slice.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      left: `${xPct}%`,
                      top: `${yPct}%`,
                      transform: `translate(-50%, -50%) rotate(${-wheelRotation}deg)`,
                    }}
                    className={`absolute h-20 w-20 sm:h-28 sm:w-28 rounded-full overflow-hidden transition-all duration-500 border-2 shadow-xl ${
                      isSelected
                        ? "border-amber-300 scale-115 ring-4 ring-amber-400/70 z-20"
                        : "border-white/90 opacity-90 hover:opacity-100 z-10"
                    }`}
                  >
                    <img
                      src={slice.image}
                      alt={slice.shortLabel}
                      className="h-full w-full object-cover"
                    />
                    <div
                      className={`absolute inset-0 flex items-end justify-center pb-2 px-1 text-center ${
                        isSelected
                          ? "bg-gradient-to-t from-rose-950/90 via-rose-950/30 to-transparent"
                          : "bg-gradient-to-t from-stone-950/85 via-stone-950/25 to-transparent"
                      }`}
                    >
                      <span className="text-[9px] sm:text-[11px] font-black text-white leading-tight drop-shadow">
                        {slice.shortLabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Center School Crest */}
            <div className="absolute h-24 w-24 sm:h-32 sm:w-32 rounded-full heritage-bg border-4 border-amber-300 text-center flex flex-col items-center justify-center shadow-2xl pointer-events-none">
              <span className="text-[10px] tracking-widest text-amber-300 font-bold">
                EST. 2008
              </span>
              <span className="text-sm sm:text-lg font-black text-white leading-tight">
                SURYA
                <br />
                VALLEY
              </span>
              <span className="text-[9px] text-amber-200/80">JAIPUR</span>
            </div>
          </div>

          {/* Quick Category Pills */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {CAMPUS_WHEEL_SLICES.map((slice, idx) => (
              <button
                key={slice.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition border ${
                  idx === activeIndex
                    ? "bg-amber-400 text-stone-950 border-amber-400"
                    : "bg-white/10 text-amber-100 border-white/15 hover:bg-white/20"
                }`}
              >
                {slice.shortLabel}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
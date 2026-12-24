/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Quote,
  Users,
} from "lucide-react";
import { AnimatedCounter, RevealOnScroll } from "@/components/RevealOnScroll";
import {
  ACADEMIC_PROGRAMS,
  FACULTY_DIRECTORY,
  HERO_SLIDES,
  PRINCIPAL_MESSAGE,
  SCHOOL_TRUST_STATS,
  WEBSITE_SCHOOL_INFO,
  WELCOME_PILLARS,
} from "@/data/schoolWebsiteData";

const FACULTY_TABS = [
  "Leadership",
  "Science Hub",
  "Commerce Hub",
  "IT & STEM",
] as const;

interface HeroAndAboutProps {
  onOpenDisclosure: () => void;
  onOpenCallback: () => void;
}

export default function HeroAndAboutSection({
  onOpenDisclosure,
  onOpenCallback,
}: HeroAndAboutProps) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [facultyTab, setFacultyTab] =
    useState<(typeof FACULTY_TABS)[number]>("Leadership");

  const activeHero = HERO_SLIDES[heroIdx];
  const visibleFaculty = FACULTY_DIRECTORY.filter(
    (m) => m.department === facultyTab
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-16">
      {/* 1. FULL-BLEED EXECUTIVE HERO CAROUSEL */}
      <section
        id="home"
        className="relative min-h-[540px] sm:min-h-[600px] flex items-center overflow-hidden bg-[#2b050b]"
      >
        <img
          key={activeHero.id}
          src={activeHero.image}
          alt={activeHero.headline}
          className="animate-ken-burns absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2b050b]/95 via-[#4e0914]/75 to-[#2b050b]/45" />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 py-16 lg:py-20">
          <div className="max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-300 px-4 py-1.5 text-[11px] font-extrabold tracking-widest uppercase">
              <GraduationCap className="h-3.5 w-3.5" />
              {activeHero.badge}
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-white leading- tracking-tight">
              {activeHero.headline}
            </h1>

            <p className="text-sm sm:text-base text-amber-50/90 leading-relaxed max-w-xl">
              {activeHero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={activeHero.primaryCta.href}
                className="rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-xs sm:text-sm px-6 py-3.5 inline-flex items-center gap-2 shadow-lg transition"
              >
                <span>{activeHero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              {activeHero.secondaryCta.external ? (
                <a
                  href={activeHero.secondaryCta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-bold text-xs sm:text-sm px-6 py-3.5 inline-flex items-center gap-2 transition"
                >
                  <span>{activeHero.secondaryCta.label}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <a
                  href={activeHero.secondaryCta.href}
                  className="rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-bold text-xs sm:text-sm px-6 py-3.5 inline-flex items-center gap-2 transition"
                >
                  <span>{activeHero.secondaryCta.label}</span>
                </a>
              )}
            </div>
          </div>

          {/* Slide Navigation Controls */}
          <div className="mt-10 flex items-center justify-between border-t border-white/15 pt-5">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setHeroIdx(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === heroIdx
                      ? "w-10 bg-amber-400"
                      : "w-2.5 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setHeroIdx(
                    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                aria-label="Previous slide"
                className="h-10 w-10 rounded-full bg-white/10 hover:bg-amber-400 hover:text-stone-950 text-white border border-white/25 flex items-center justify-center transition"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="h-10 w-10 rounded-full bg-white/10 hover:bg-amber-400 hover:text-stone-950 text-white border border-white/25 flex items-center justify-center transition"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SURYA VALLEY AT A GLANCE — ANIMATED TRUST NUMBERS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 -mt-8 relative z-20">
        <div className="rounded-3xl bg-white border border-amber-800/15 shadow-xl p-6 sm:p-8 grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          {SCHOOL_TRUST_STATS.map((stat) => (
            <div
              key={stat.label}
              className="space-y-1 md:border-r last:border-r-0 border-stone-200 px-2"
            >
              <p className="text-3xl sm:text-4xl font-black tracking-tight text-[#5c0b16]">
                <AnimatedCounter target={stat.numeric} suffix={stat.suffix} />
              </p>
              <p className="text-xs font-extrabold uppercase tracking-wide text-stone-900">
                {stat.label}
              </p>
              <p className="text-[11px] font-medium text-stone-500">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WELCOME TO SURYA VALLEY (ABOUT SCHOOL) */}
      <section id="about-school" className="mx-auto max-w-7xl px-4 sm:px-6">
        <RevealOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
                ABOUT OUR INSTITUTION • EST. {WEBSITE_SCHOOL_INFO.established}
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-stone-900 leading-tight">
                Welcome to {WEBSITE_SCHOOL_INFO.name}
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                Founded in {WEBSITE_SCHOOL_INFO.established} in Vaishali Nagar, Jaipur,
                Surya Valley Sr. Sec. Public School is a CBSE-affiliated co-educational
                institution committed to nurturing intellectual curiosity, moral integrity,
                and 360-degree holistic growth from LKG to Class 12.
              </p>
              <p className="text-sm text-stone-600 leading-relaxed">
                We combine disciplined academics with real-world STEM labs, cultural pride,
                and our own live Smart School App so parents stay informed about attendance,
                homework, fees, and school buses in real time.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {WELCOME_PILLARS.map((pillar) => (
                  <div
                    key={pillar}
                    className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-stone-800 bg-white border border-stone-200 rounded-xl px-3.5 py-2.5"
                  >
                    <CheckCircle2 className="h-4 w-4 text-rose-800 shrink-0" />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1592066575517-58df903152f2?auto=format&fit=crop&w=900&q=80"
                  alt="Surya Valley Jaipur Campus Building"
                  className="h-56 w-full object-cover rounded-3xl shadow-lg border-2 border-white"
                />
                <div className="rounded-2xl heritage-bg text-amber-50 p-5 shadow-lg">
                  <p className="text-2xl font-black text-amber-400">CBSE</p>
                  <p className="text-xs font-bold mt-1">
                    Affiliation No. {WEBSITE_SCHOOL_INFO.affiliationNo}
                  </p>
                  <p className="text-[11px] text-amber-200/80 mt-0.5">
                    School Code: {WEBSITE_SCHOOL_INFO.schoolCode} • Jaipur Region
                  </p>
                </div>
              </div>
              <div className="space-y-4 pt-6">
                <img
                  src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=900&q=80"
                  alt="Interactive Classroom Learning"
                  className="h-44 w-full object-cover rounded-3xl shadow-lg border-2 border-white"
                />
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80"
                  alt="Student Mentorship & Teamwork"
                  className="h-44 w-full object-cover rounded-3xl shadow-lg border-2 border-white"
                />
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 4. FROM THE PRINCIPAL'S DESK */}
      <section id="principals-desk" className="mx-auto max-w-7xl px-4 sm:px-6">
        <RevealOnScroll>
          <div className="rounded-3xl bg-white border-2 border-amber-800/15 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 relative min-h-[300px] bg-stone-900">
              <img
                src={PRINCIPAL_MESSAGE.portraitPhoto}
                alt={PRINCIPAL_MESSAGE.name}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#37050c] via-[#37050c]/80 to-transparent p-5 text-white">
                <p className="font-black text-lg">{PRINCIPAL_MESSAGE.name}</p>
                <p className="text-xs text-amber-300 font-semibold">
                  {PRINCIPAL_MESSAGE.designation}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
                    FROM THE PRINCIPAL&apos;S DESK
                  </p>
                  <button
                    type="button"
                    onClick={onOpenDisclosure}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-xs px-3.5 py-1.5 transition"
                  >
                    <FileCheck2 className="h-3.5 w-3.5" />
                    CBSE Mandatory Disclosure
                  </button>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-stone-900 leading-snug">
                  {PRINCIPAL_MESSAGE.headline}
                </h2>

                <div className="rounded-2xl bg-amber-50/75 border-l-4 border-amber-500 p-4 flex gap-3">
                  <Quote className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-stone-800 italic leading-relaxed">
                    &ldquo;{PRINCIPAL_MESSAGE.quote}&rdquo;
                  </p>
                </div>

                <p className="text-sm text-stone-600 leading-relaxed">
                  {PRINCIPAL_MESSAGE.body}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {PRINCIPAL_MESSAGE.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl bg-stone-50 border border-stone-200 p-3 text-xs font-semibold text-stone-800 flex items-start gap-2"
                    >
                      <CheckCircle2 className="h-4 w-4 text-rose-800 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-stone-200">
                <button
                  type="button"
                  onClick={onOpenCallback}
                  className="rounded-xl bg-rose-900 hover:bg-rose-800 text-white font-bold text-xs px-5 py-2.5 transition"
                >
                  Schedule Principal Interaction
                </button>
                <a
                  href="#admissions"
                  className="rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-800 font-bold text-xs px-5 py-2.5 transition"
                >
                  Explore Admission 2026–27
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 5. OUR PEOPLE — SCHOOL LEADERSHIP & FACULTY HUB */}
      <section id="our-people" className="mx-auto max-w-7xl px-4 sm:px-6">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                OUR PEOPLE • SCHOOL LEADERSHIP & FACULTY
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-stone-900 mt-1">
                Mentors Who Shape Every Child
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FACULTY_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFacultyTab(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition ${
                    facultyTab === tab
                      ? "bg-rose-900 text-white border-rose-900 shadow"
                      : "bg-white text-stone-700 border-stone-300 hover:bg-amber-50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleFaculty.map((member) => (
              <div
                key={member.name}
                className="group rounded-2xl bg-white border border-stone-200 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 flex items-center gap-4 p-4"
              >
                <img
                  src={member.photo}
                  alt={member.name}
                  className="h-20 w-20 rounded-2xl object-cover object-top border-2 border-amber-400/60 shrink-0 group-hover:scale-105 transition duration-300"
                />
                <div className="min-w-0">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-800 bg-rose-50 px-2 py-0.5 rounded-full">
                    {member.department}
                  </span>
                  <h3 className="font-black text-stone-900 text-base mt-1 truncate">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold text-stone-700">{member.role}</p>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {member.qualification} • {member.experience}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      {/* 6. ACADEMIC PROGRAMS — 4 STRUCTURED WINGS */}
      <section id="academic-programs" className="bg-white py-16 border-y border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealOnScroll>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
                STRUCTURED CBSE PEDAGOGY
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-stone-900 mt-1">
                Academic Programs Across Every Stage
              </h2>
              <p className="text-sm text-stone-600 mt-2">
                Age-appropriate learning pathways designed to build curiosity early and
                board/competitive excellence in senior classes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ACADEMIC_PROGRAMS.map((prog) => (
                <div
                  key={prog.stage}
                  className="group rounded-3xl overflow-hidden bg-[#faf6f0] border border-stone-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden bg-stone-900">
                    <img
                      src={prog.image}
                      alt={prog.stage}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-amber-400 text-stone-950 font-extrabold text-[10px] uppercase tracking-wider px-3 py-1">
                      {prog.tag}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-xs font-extrabold text-rose-800 uppercase">
                        {prog.classes}
                      </p>
                      <h3 className="text-lg font-black text-stone-900 mt-0.5">
                        {prog.stage}
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed mt-2">
                        {prog.description}
                      </p>
                    </div>
                    <a
                      href="#syllabus"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-rose-900 hover:text-amber-700 pt-2"
                    >
                      <span>View Syllabus</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}

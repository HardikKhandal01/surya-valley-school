/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import {
  Briefcase,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Trophy,
  X,
} from "lucide-react";
import CampusShowcaseAndTrust from "@/components/CampusShowcaseAndTrust";
import CampusWheelSection from "@/components/CampusWheelSection";
import InteractiveAcademicBlocks from "@/components/InteractiveAcademicBlocks";
import {
  CAREER_OPENINGS,
  CHIEF_GUEST_EVENTS,
  LIVE_ANNOUNCEMENTS,
  WEBSITE_SCHOOL_INFO,
} from "@/data/schoolWebsiteData";

const SIDEBAR_LINKS = [
  { label: "Campus Culture Wheel", href: "#campus-wheel" },
  { label: "Campus Photo Gallery", href: "#campus-gallery" },
  { label: "Principal's Desk & Toppers", href: "#principals-desk" },
  { label: "Admission 2026–27 & Fees", href: "#admissions" },
  { label: "Syllabus Book (LKG – 12th)", href: "#syllabus" },
  { label: "Examination Center", href: "#exam-portal" },
  { label: "Student Portal & Result", href: "#student-portal" },
  { label: "Chief Guests & Programs", href: "#chief-guests" },
  { label: "Careers at Surya Valley", href: "#careers" },
];

export default function SchoolWebsitePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* 0:00-0:02 Video-Style Luxury Opening Curtain */}
      <div className="splash-curtain fixed inset-0 z-50 heritage-bg flex flex-col items-center justify-center text-center px-6">
        <GraduationCap className="h-14 w-14 text-amber-400 mb-3" />
        <p className="text-xs tracking-[0.35em] text-amber-300 font-bold uppercase">
          JAIPUR • EST. {WEBSITE_SCHOOL_INFO.established}
        </p>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mt-2 uppercase">
          {WEBSITE_SCHOOL_INFO.shortName}
        </h2>
        <p className="text-xs text-amber-200/80 mt-2">
          Sr. Sec. Public School • CBSE Affiliated
        </p>
      </div>

      {/* Live Synced Announcements Marquee Bar */}
      <div className="bg-amber-400 text-stone-950 py-2 overflow-hidden border-b border-amber-500">
        <div className="animate-marquee gap-10 text-xs font-extrabold tracking-wide">
          {[...LIVE_ANNOUNCEMENTS, ...LIVE_ANNOUNCEMENTS].map((msg, i) => (
            <span key={i} className="inline-flex items-center gap-3 px-4">
              <span>★</span>
              <span>{msg}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-[#4e0914]/95 backdrop-blur-md text-white border-b border-amber-400/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <a href="#campus-wheel" className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-amber-400 text-stone-950 flex items-center justify-center shrink-0">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="font-black text-sm sm:text-base tracking-tight truncate">
                {WEBSITE_SCHOOL_INFO.name}
              </p>
              <p className="text-[11px] text-amber-200/80 truncate">
                Vaishali Nagar, Jaipur • {WEBSITE_SCHOOL_INFO.affiliationNo}
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-bold tracking-wide text-amber-100">
            <a href="#campus-gallery" className="hover:text-amber-300 transition">
              GALLERY
            </a>
            <a href="#admissions" className="hover:text-amber-300 transition">
              ADMISSIONS 2026–27
            </a>
            <a href="#syllabus" className="hover:text-amber-300 transition">
              SYLLABUS
            </a>
            <a href="#exam-portal" className="hover:text-amber-300 transition">
              EXAM CENTER
            </a>
            <a href="#student-portal" className="hover:text-amber-300 transition">
              STUDENT PORTAL
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={WEBSITE_SCHOOL_INFO.smartAppUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-xs px-4 py-2 transition"
            >
              <span>Smart School App</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Out Hamburger Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/65 backdrop-blur-sm">
          <aside className="w-80 max-w-full heritage-bg text-amber-50 h-full p-6 flex flex-col justify-between shadow-2xl border-l border-amber-400/30 overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="font-black text-base text-white">
                    {WEBSITE_SCHOOL_INFO.shortName}
                  </p>
                  <p className="text-[11px] text-amber-300">
                    Navigation & Portals
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-1.5">
                {SIDEBAR_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setSidebarOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-bold text-amber-50 hover:bg-white/10 transition"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setSidebarOpen(false);
                    setShowPrivacy(true);
                  }}
                  className="w-full text-left rounded-xl px-4 py-2.5 text-sm font-bold text-amber-200 hover:bg-white/10 transition"
                >
                  Privacy Policy & Safety
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-white/15 space-y-3">
              <a
                href={WEBSITE_SCHOOL_INFO.smartAppUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold py-3 text-xs inline-flex items-center justify-center gap-2"
              >
                <span>Open Surya Valley Smart App</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <p className="text-[11px] text-amber-200/70 text-center">
                Principal, Teacher & Parent Live App
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="flex-1">
        {/* 1. Video-Inspired Rotating Campus Wheel with Real Photos */}
        <CampusWheelSection />

        {/* 2. Trust Stats + Interactive Photo Carousel + Principal's Desk + Toppers + Parent Voices */}
        <CampusShowcaseAndTrust />

        {/* 3. Admission 2026-27 Fee Catalogue + Open Syllabus Book + Exam Center & Student Portal */}
        <InteractiveAcademicBlocks />

        {/* 4. Full-Bleed Photo Editorial 01-06 Chief Guests & Celebrations Gallery */}
        <section
          id="chief-guests"
          className="bg-white py-16 border-y border-stone-200"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
                  HALL OF HONOUR • PROGRAMS & FESTIVALS
                </p>
                <h2 className="text-3xl sm:text-5xl font-black text-stone-900 mt-1 uppercase leading-none">
                  Chief Guests & Grand Moments
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-bold text-rose-900 bg-rose-50 border border-rose-200 px-4 py-2 rounded-full w-fit">
                <Trophy className="h-4 w-4 text-amber-600" />
                Building Trust & Culture Since 2008
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CHIEF_GUEST_EVENTS.map((item) => (
                <div
                  key={item.num}
                  className="group relative rounded-3xl overflow-hidden text-white p-6 flex flex-col justify-between min-h-[250px] shadow-lg hover:-translate-y-1.5 transition duration-300 bg-stone-950"
                >
                  <img
                    src={item.image}
                    alt={item.event}
                    className="absolute inset-0 h-full w-full object-cover opacity-75 group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#37050c]/95 via-[#37050c]/50 to-stone-950/35" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-3xl font-black text-amber-400 font-mono drop-shadow">
                      {item.num}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider bg-stone-950/60 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full">
                      {item.event}
                    </span>
                  </div>

                  <div className="relative z-10 pt-10">
                    <h3 className="text-lg font-black leading-snug drop-shadow">
                      {item.guest}
                    </h3>
                    <p className="text-xs text-amber-200 mt-1">{item.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Careers at Surya Valley */}
        <section id="careers" className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
                JOIN OUR FACULTY
              </p>
              <h2 className="text-3xl font-black text-stone-900 mt-1 uppercase flex items-center gap-2">
                <Briefcase className="h-7 w-7 text-rose-800" />
                Careers (Session 2026–27)
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-600">
              Passionate educators can send their CV directly via WhatsApp or Email.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CAREER_OPENINGS.map((job) => (
              <div
                key={job.role}
                className="rounded-2xl bg-white border border-stone-200 p-5 flex flex-col justify-between gap-4 shadow-sm"
              >
                <div>
                  <h3 className="font-extrabold text-stone-900 text-sm">
                    {job.role}
                  </h3>
                  <p className="text-xs text-rose-800 font-semibold mt-1">
                    {job.exp}
                  </p>
                  <p className="text-xs text-stone-500 mt-0.5">{job.type}</p>
                </div>
                <a
                  href={`https://wa.me/${WEBSITE_SCHOOL_INFO.whatsapp}?text=${encodeURIComponent(
                    `Hello Surya Valley School, I want to apply for ${job.role}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-stone-900 hover:bg-rose-900 text-white font-bold text-xs py-2 text-center transition"
                >
                  Apply Now
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 6. GRAND HERITAGE MAROON FOOTER */}
      <footer className="heritage-bg text-amber-50 border-t-4 border-amber-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              Shaping Tomorrow&apos;s
              <br />
              <span className="text-amber-400">Leaders Together.</span>
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/80 max-w-sm">
              {WEBSITE_SCHOOL_INFO.name} — CBSE Affiliated ({WEBSITE_SCHOOL_INFO.affiliationNo}), committed to academic brilliance, cultural values, and modern digital transparency.
            </p>
            <a
              href={WEBSITE_SCHOOL_INFO.smartAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-xs px-5 py-2.5 transition"
            >
              <span>Launch Surya Valley Smart School App</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <p className="font-extrabold tracking-widest text-amber-400 uppercase mb-3">
              Explore Campus
            </p>
            {SIDEBAR_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="block text-amber-100/85 hover:text-amber-300 transition"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setShowPrivacy(true)}
              className="block text-amber-100/85 hover:text-amber-300 transition"
            >
              Privacy Policy
            </button>
          </div>

          <div className="md:col-span-4 space-y-3 text-xs text-amber-100/85">
            <p className="font-extrabold tracking-widest text-amber-400 uppercase mb-3">
              Visit Jaipur Campus
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{WEBSITE_SCHOOL_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-amber-400 shrink-0" />
              <span>{WEBSITE_SCHOOL_INFO.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-amber-400 shrink-0" />
              <span>{WEBSITE_SCHOOL_INFO.email}</span>
            </p>
            <p className="text-amber-300/90 font-semibold pt-1">
              {WEBSITE_SCHOOL_INFO.timings}
            </p>
          </div>
        </div>

        <div className="border-t border-white/15 py-4 text-center text-[11px] text-amber-200/70 px-4">
          © 2026 {WEBSITE_SCHOOL_INFO.name}, Jaipur. All rights reserved.
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      {showPrivacy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-black text-stone-900 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                Privacy Policy & Student Data Safety
              </h3>
              <button type="button" onClick={() => setShowPrivacy(false)}>
                <X className="h-5 w-5 text-stone-400" />
              </button>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              {WEBSITE_SCHOOL_INFO.name} strictly protects student, parent, and staff information. Admission enquiries, Roll Number results, and fee records are encrypted and accessible only to authorized parents and school administration. No student phone number or academic data is ever shared with third-party marketers.
            </p>
            <button
              type="button"
              onClick={() => setShowPrivacy(false)}
              className="w-full rounded-xl bg-rose-900 text-white font-bold py-2.5 text-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
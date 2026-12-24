/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  PhoneCall,
  Send,
  ShieldCheck,
  Trophy,
  X,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/SocialIcons";

import CampusFacilitiesAndMedia from "@/components/CampusFacilitiesAndMedia";
import HeroAndAboutSection from "@/components/HeroAndAboutSection";
import InteractiveAcademicBlocks from "@/components/InteractiveAcademicBlocks";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import {
  CAREER_OPENINGS,
  CBSE_DISCLOSURE_ITEMS,
  CHIEF_GUEST_EVENTS,
  LIVE_ANNOUNCEMENTS,
  WEBSITE_SCHOOL_INFO,
} from "@/data/schoolWebsiteData";

const MAIN_NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about-school" },
  { label: "Faculty", href: "#our-people" },
  { label: "Academics", href: "#academic-programs" },
  { label: "Facilities", href: "#campus-design" },
  { label: "Admissions", href: "#admissions" },
  { label: "Exam & Result", href: "#exam-portal" },
  { label: "Contact", href: "#quick-contact" },
];

export default function SchoolWebsitePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showDisclosure, setShowDisclosure] = useState(false);
  const [showCallback, setShowCallback] = useState(false);

  // Callback Modal State
  const [cbName, setCbName] = useState("");
  const [cbPhone, setCbPhone] = useState("");
  const [cbClass, setCbClass] = useState("Class 1 to 5");
  const [cbTime, setCbTime] = useState("10:00 AM – 12:00 PM");
  const [cbSent, setCbSent] = useState(false);

  // Quick Contact Form State
  const [qName, setQName] = useState("");
  const [qPhone, setQPhone] = useState("");
  const [qClass, setQClass] = useState("Class 1 to 5");
  const [qEmail, setQEmail] = useState("");
  const [qMsg, setQMsg] = useState("");
  const [qSent, setQSent] = useState(false);

  // Newsletter State
  const [subEmail, setSubEmail] = useState("");
  const [subDone, setSubDone] = useState(false);

  function handleCallbackSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!cbName.trim() || !cbPhone.trim()) return;
    setCbSent(true);
  }

  function handleQuickContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!qName.trim() || !qPhone.trim()) return;
    setQSent(true);
  }

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!subEmail.trim()) return;
    setSubDone(true);
    setSubEmail("");
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* ================================================================
          TIER 1 HEADER (INFO UTILITY BAR — SCROLLS AWAY)
      ================================================================ */}
      <div className="bg-[#34050c] text-amber-100/90 text-[11px] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${WEBSITE_SCHOOL_INFO.phone}`}
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition"
            >
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              <span>{WEBSITE_SCHOOL_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${WEBSITE_SCHOOL_INFO.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-amber-300 transition"
            >
              <Mail className="h-3.5 w-3.5 text-amber-400" />
              <span>{WEBSITE_SCHOOL_INFO.email}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-amber-200/80">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              <span>Vaishali Nagar, Jaipur</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowDisclosure(true)}
              className="font-bold text-amber-300 hover:text-white underline underline-offset-2 transition"
            >
              Mandatory Public Disclosure
            </button>
            <span className="text-white/25">|</span>
            <a
              href="#admissions"
              className="font-extrabold text-white bg-rose-700 hover:bg-rose-600 px-2.5 py-0.5 rounded-full transition"
            >
              Admissions {WEBSITE_SCHOOL_INFO.session}
            </a>
          </div>
        </div>
      </div>

      {/* ================================================================
          TIER 2 HEADER (LIVE BILLBOARD / TICKER — SCROLLS AWAY)
      ================================================================ */}
      <div className="bg-amber-400 text-stone-950 py-2 overflow-hidden border-b border-amber-500">
        <div className="animate-marquee gap-10 text-xs font-extrabold tracking-wide">
          {[...LIVE_ANNOUNCEMENTS, ...LIVE_ANNOUNCEMENTS].map((msg, i) => (
            <span key={i} className="inline-flex items-center gap-3 px-4">
              <span className="text-rose-900">●</span>
              <span>{msg}</span>
            </span>
          ))}
        </div>
      </div>

      {/* ================================================================
          TIER 3 HEADER (MAIN NAVIGATION — ONLY THIS STAYS STICKY)
      ================================================================ */}
      <header className="sticky top-0 z-40 bg-[#4e0914]/95 backdrop-blur-md text-white border-b border-amber-400/25 shadow-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <a href="#home" className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-amber-400 text-stone-950 flex items-center justify-center shrink-0 shadow">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="font-black text-sm sm:text-base tracking-tight truncate">
                {WEBSITE_SCHOOL_INFO.name}
              </p>
              <p className="text-[11px] text-amber-200/80 truncate">
                CBSE Affiliated • {WEBSITE_SCHOOL_INFO.affiliationNo}
              </p>
            </div>
          </a>

          <nav className="hidden xl:flex items-center gap-5 text-xs font-bold tracking-wide text-amber-100">
            {MAIN_NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-amber-300 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={WEBSITE_SCHOOL_INFO.smartAppUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-xs px-4 py-2 transition shadow"
            >
              <span>Smart App</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================
          STICKY LEFT SOCIAL RAIL (DESKTOP CENTERED)
      ================================================================ */}
      <div className="hidden lg:flex fixed left-0 top-1/2 -translate-y-1/2 z-30 flex-col gap-1.5 pl-1">
        <a
          href={WEBSITE_SCHOOL_INFO.socials.facebook}
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
          className="h-10 w-10 rounded-r-xl bg-[#1877F2] text-white flex items-center justify-center shadow-md hover:w-12 transition-all"
        >
          <FacebookIcon className="h-4 w-4" />
        </a>
        <a
          href={WEBSITE_SCHOOL_INFO.socials.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="h-10 w-10 rounded-r-xl bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white flex items-center justify-center shadow-md hover:w-12 transition-all"
        >
          <InstagramIcon className="h-4 w-4" />
        </a>
        <a
          href={WEBSITE_SCHOOL_INFO.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="h-10 w-10 rounded-r-xl bg-[#0A66C2] text-white flex items-center justify-center shadow-md hover:w-12 transition-all"
        >
          <LinkedinIcon className="h-4 w-4" />
        </a>
        <a
          href={WEBSITE_SCHOOL_INFO.socials.youtube}
          target="_blank"
          rel="noreferrer"
          aria-label="YouTube"
          className="h-10 w-10 rounded-r-xl bg-[#FF0000] text-white flex items-center justify-center shadow-md hover:w-12 transition-all"
        >
          <YoutubeIcon className="h-4 w-4" />
        </a>
      </div>

      {/* ================================================================
          STICKY RIGHT "REQUEST A CALL BACK" TAB (CENTERED)
      ================================================================ */}
      <button
        type="button"
        onClick={() => {
          setCbSent(false);
          setShowCallback(true);
        }}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-30 bg-[#5c0b16] hover:bg-amber-400 hover:text-stone-950 text-amber-300 border border-r-0 border-amber-400/60 shadow-2xl rounded-l-2xl px-2.5 py-4 flex flex-col items-center gap-2 transition"
      >
        <PhoneCall className="h-4 w-4 shrink-0" />
        <span
          className="text-[11px] font-extrabold tracking-wider uppercase"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Request a Call Back
        </span>
      </button>

      {/* SLIDE-OUT MOBILE / FULL MENU DRAWER */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/65 backdrop-blur-sm">
          <aside className="w-80 max-w-full heritage-bg text-amber-50 h-full p-6 flex flex-col justify-between shadow-2xl border-l border-amber-400/30 overflow-y-auto">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="font-black text-base text-white">
                    {WEBSITE_SCHOOL_INFO.shortName}
                  </p>
                  <p className="text-[11px] text-amber-300">
                    Campus Navigation & Portals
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

              <div className="space-y-1">
                {MAIN_NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setSidebarOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-bold text-amber-50 hover:bg-white/10 transition"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#syllabus"
                  onClick={() => setSidebarOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-sm font-bold text-amber-50 hover:bg-white/10 transition"
                >
                  Syllabus Book (LKG – 12th)
                </a>
                <a
                  href="#careers"
                  onClick={() => setSidebarOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-sm font-bold text-amber-50 hover:bg-white/10 transition"
                >
                  Careers at Surya Valley
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSidebarOpen(false);
                    setShowDisclosure(true);
                  }}
                  className="w-full text-left rounded-xl px-4 py-2.5 text-sm font-bold text-amber-300 hover:bg-white/10 transition"
                >
                  CBSE Mandatory Disclosure
                </button>
              </div>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-2.5">
              <a
                href={WEBSITE_SCHOOL_INFO.smartAppUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold py-3 text-xs inline-flex items-center justify-center gap-2"
              >
                <span>Open Smart School App</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  setShowCallback(true);
                }}
                className="w-full rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold py-2.5 text-xs"
              >
                Request a Call Back
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* ================================================================
          MAIN PAGE CONTENT
      ================================================================ */}
      <main className="flex-1">
        {/* 1. Hero Carousel + Animated Glance Stats + Welcome + Principal's Desk + Faculty + Academic Programs */}
        <HeroAndAboutSection
          onOpenDisclosure={() => setShowDisclosure(true)}
          onOpenCallback={() => {
            setCbSent(false);
            setShowCallback(true);
          }}
        />

        {/* 2. Interactive 8-Facility Campus Explorer + Photo Carousel + Video Showcase + Smart App + Testimonials + Family CTA */}
        <CampusFacilitiesAndMedia
          onOpenDisclosure={() => setShowDisclosure(true)}
          onOpenCallback={() => {
            setCbSent(false);
            setShowCallback(true);
          }}
        />

        {/* 3. Fee Catalogue Calculator + Open Syllabus Book + Exam Center & Roll No. Student Portal */}
        <InteractiveAcademicBlocks />

        {/* 4. Chief Guests & Grand Celebrations Gallery */}
        <section
          id="chief-guests"
          className="bg-white py-16 border-y border-stone-200"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <RevealOnScroll>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
                    HALL OF HONOUR • PROGRAMS & FESTIVALS
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-black text-stone-900 mt-1">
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
                    className="group relative rounded-3xl overflow-hidden text-white p-6 flex flex-col justify-between min-h-[245px] shadow-lg hover:-translate-y-1 transition duration-300 bg-stone-950"
                  >
                    <img
                      src={item.image}
                      alt={item.event}
                      className="absolute inset-0 h-full w-full object-cover opacity-75 group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#37050c]/95 via-[#37050c]/45 to-stone-950/30" />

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
            </RevealOnScroll>
          </div>
        </section>

        {/* 5. Careers at Surya Valley */}
        <section id="careers" className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
          <RevealOnScroll>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
                  JOIN OUR FACULTY
                </p>
                <h2 className="text-3xl font-black text-stone-900 mt-1 flex items-center gap-2">
                  <Briefcase className="h-7 w-7 text-rose-800" />
                  Careers (Session {WEBSITE_SCHOOL_INFO.session})
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-stone-600">
                Passionate CBSE educators can apply directly via WhatsApp or Email.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CAREER_OPENINGS.map((job) => (
                <div
                  key={job.role}
                  className="rounded-2xl bg-white border border-stone-200 p-5 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition"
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
                    className="rounded-xl bg-stone-900 hover:bg-rose-900 text-white font-bold text-xs py-2.5 text-center transition"
                  >
                    Apply via WhatsApp
                  </a>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </section>

        {/* 6. QUICK CONTACT (LEFT) + GOOGLE MAP (RIGHT) */}
        <section
          id="quick-contact"
          className="bg-white py-16 border-t border-stone-200"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <RevealOnScroll>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Left Quick Contact Form */}
                <div className="lg:col-span-6 rounded-3xl bg-[#faf6f0] border border-stone-200 p-6 sm:p-8 shadow-sm">
                  <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
                    QUICK CONTACT
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-black text-stone-900 mt-1">
                    Admission & Campus Visit Enquiry
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1 mb-5">
                    Submit your admission, campus tour, or general query — our Jaipur
                    desk responds within 2 working hours.
                  </p>

                  {qSent ? (
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 space-y-3 text-emerald-950">
                      <p className="font-black text-base flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        Enquiry Received!
                      </p>
                      <p className="text-xs leading-relaxed">
                        Thank you, <strong>{qName}</strong>. Our Admission Office will call
                        you shortly on <strong>{qPhone}</strong>.
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <a
                          href={`https://wa.me/${WEBSITE_SCHOOL_INFO.whatsapp}?text=${encodeURIComponent(
                            `Namaste Surya Valley School! Name: ${qName}, Mobile: ${qPhone}, Class: ${qClass}. Query: ${qMsg || "Admission enquiry"}`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-4 py-2"
                        >
                          Send on WhatsApp Too
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setQSent(false);
                            setQName("");
                            setQPhone("");
                            setQEmail("");
                            setQMsg("");
                          }}
                          className="rounded-xl border border-emerald-300 px-4 py-2 text-xs font-bold"
                        >
                          Submit Another
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleQuickContactSubmit} className="space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          value={qName}
                          onChange={(e) => setQName(e.target.value)}
                          placeholder="Parent / Student Name *"
                          className="rounded-xl bg-white border border-stone-300 px-4 py-2.5 text-sm"
                        />
                        <input
                          type="tel"
                          required
                          value={qPhone}
                          onChange={(e) => setQPhone(e.target.value)}
                          placeholder="Mobile Number *"
                          className="rounded-xl bg-white border border-stone-300 px-4 py-2.5 text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <select
                          value={qClass}
                          onChange={(e) => setQClass(e.target.value)}
                          className="rounded-xl bg-white border border-stone-300 px-4 py-2.5 text-sm"
                        >
                          <option>LKG / UKG</option>
                          <option>Class 1 to 5</option>
                          <option>Class 6 to 8</option>
                          <option>Class 9 & 10</option>
                          <option>Class 11 & 12 (Sci/Com/Arts)</option>
                        </select>
                        <input
                          type="email"
                          value={qEmail}
                          onChange={(e) => setQEmail(e.target.value)}
                          placeholder="Email Address (Optional)"
                          className="rounded-xl bg-white border border-stone-300 px-4 py-2.5 text-sm"
                        />
                      </div>
                      <textarea
                        rows={3}
                        value={qMsg}
                        onChange={(e) => setQMsg(e.target.value)}
                        placeholder="Your question or preferred campus visit date..."
                        className="w-full rounded-xl bg-white border border-stone-300 px-4 py-2.5 text-sm"
                      />
                      <button
                        type="submit"
                        className="w-full rounded-xl bg-rose-900 hover:bg-rose-800 text-white font-extrabold py-3 text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition shadow"
                      >
                        <Send className="h-4 w-4" />
                        <span>Submit Enquiry</span>
                      </button>
                    </form>
                  )}
                </div>

                {/* Right Google Map + Campus Details */}
                <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-stone-200 shadow-sm flex flex-col bg-stone-100">
                  <iframe
                    title="Surya Valley School Jaipur Campus Map"
                    src={WEBSITE_SCHOOL_INFO.mapEmbedUrl}
                    className="w-full flex-1 min-h-[290px] border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="bg-[#4e0914] text-amber-50 p-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-black text-sm text-white">
                        {WEBSITE_SCHOOL_INFO.name}
                      </p>
                      <p className="text-xs text-amber-200/90 mt-0.5">
                        {WEBSITE_SCHOOL_INFO.address}
                      </p>
                    </div>
                    <span className="rounded-full bg-amber-400 text-stone-950 font-extrabold text-[11px] px-3.5 py-1">
                      {WEBSITE_SCHOOL_INFO.timings}
                    </span>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* 7. STAY CONNECTED — PARENT EMAIL CIRCULAR SUBSCRIPTION BAR */}
        <section className="bg-amber-50 border-t border-amber-200 py-10">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
                STAY CONNECTED WITH SURYA VALLEY
              </p>
              <h3 className="text-2xl font-black text-stone-900 mt-0.5">
                Get Admissions, Exam Dates & Circulars in Your Inbox
              </h3>
            </div>

            {subDone ? (
              <div className="rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-900 px-5 py-3 text-xs font-extrabold flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                Subscribed! You will now receive school circulars by email.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex w-full md:w-auto gap-2"
              >
                <input
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 md:w-72 rounded-xl bg-white border border-stone-300 px-4 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#4e0914] hover:bg-rose-800 text-amber-300 font-extrabold px-5 py-2.5 text-xs uppercase tracking-wider transition shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* ================================================================
          8. GRAND MULTI-COLUMN HERITAGE FOOTER
      ================================================================ */}
      <footer className="heritage-bg text-amber-50 border-t-4 border-amber-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-amber-400 text-stone-950 flex items-center justify-center shrink-0">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="font-black text-white text-base">
                  {WEBSITE_SCHOOL_INFO.name}
                </p>
                <p className="text-[11px] text-amber-300">
                  Est. {WEBSITE_SCHOOL_INFO.established} • Vaishali Nagar, Jaipur
                </p>
              </div>
            </div>
            <p className="text-xs text-amber-100/80 leading-relaxed">
              Nurturing confident minds, strong Indian values, and future-ready skills
              under CBSE Affiliation ({WEBSITE_SCHOOL_INFO.affiliationNo}).
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={WEBSITE_SCHOOL_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-stone-950 flex items-center justify-center transition"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={WEBSITE_SCHOOL_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-stone-950 flex items-center justify-center transition"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={WEBSITE_SCHOOL_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-stone-950 flex items-center justify-center transition"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={WEBSITE_SCHOOL_INFO.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-stone-950 flex items-center justify-center transition"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-2 text-xs">
            <p className="font-extrabold tracking-widest text-amber-400 uppercase mb-3">
              Quick Links
            </p>
            {MAIN_NAV_LINKS.slice(0, 6).map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="block text-amber-100/85 hover:text-amber-300 transition"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="md:col-span-3 space-y-2 text-xs">
            <p className="font-extrabold tracking-widest text-amber-400 uppercase mb-3">
              Portals & Governance
            </p>
            <a
              href={WEBSITE_SCHOOL_INFO.smartAppUrl}
              target="_blank"
              rel="noreferrer"
              className="block text-amber-300 font-bold hover:underline"
            >
              Surya Valley Smart School App ↗
            </a>
            <a href="#syllabus" className="block text-amber-100/85 hover:text-amber-300">
              Syllabus Book (LKG – 12th)
            </a>
            <a href="#student-portal" className="block text-amber-100/85 hover:text-amber-300">
              Student Result Portal
            </a>
            <a href="#careers" className="block text-amber-100/85 hover:text-amber-300">
              Faculty Careers
            </a>
            <button
              type="button"
              onClick={() => setShowDisclosure(true)}
              className="block text-amber-100/85 hover:text-amber-300"
            >
              CBSE Mandatory Disclosure
            </button>
            <button
              type="button"
              onClick={() => setShowPrivacy(true)}
              className="block text-amber-100/85 hover:text-amber-300"
            >
              Privacy Policy & Cyber Safety
            </button>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs text-amber-100/85">
            <p className="font-extrabold tracking-widest text-amber-400 uppercase mb-3">
              Contact & Affiliation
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
            <div className="rounded-xl bg-white/10 border border-white/15 p-3 mt-2 text-[11px]">
              <p className="font-bold text-amber-300">CBSE Affiliated Senior Secondary</p>
              <p>Affiliation No: {WEBSITE_SCHOOL_INFO.affiliationNo}</p>
              <p>School Code: {WEBSITE_SCHOOL_INFO.schoolCode}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 py-4 text-center text-[11px] text-amber-200/75 px-4">
          © 2026 {WEBSITE_SCHOOL_INFO.name}, Jaipur. All Rights Reserved.
        </div>
      </footer>

      {/* ================================================================
          MODAL 1: REQUEST A CALL BACK
      ================================================================ */}
      {showCallback && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-black text-stone-900 flex items-center gap-2">
                <PhoneCall className="h-5 w-5 text-rose-800" />
                Request a Call Back
              </h3>
              <button type="button" onClick={() => setShowCallback(false)}>
                <X className="h-5 w-5 text-stone-400" />
              </button>
            </div>

            {cbSent ? (
              <div className="space-y-4 py-2 text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
                <p className="font-black text-stone-900">Call Back Scheduled!</p>
                <p className="text-xs text-stone-600">
                  Our Admission Desk will call <strong>{cbName}</strong> on{" "}
                  <strong>{cbPhone}</strong> ({cbTime}).
                </p>
                <a
                  href={`https://wa.me/${WEBSITE_SCHOOL_INFO.whatsapp}?text=${encodeURIComponent(
                    `Namaste! Please call me back for ${cbClass} admission. Name: ${cbName}, Phone: ${cbPhone}, Preferred Time: ${cbTime}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 text-xs"
                >
                  Confirm on WhatsApp Now
                </a>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} className="space-y-3">
                <p className="text-xs text-stone-600">
                  Leave your number and our admission counsellor will call you back.
                </p>
                <input
                  type="text"
                  required
                  value={cbName}
                  onChange={(e) => setCbName(e.target.value)}
                  placeholder="Parent / Guardian Name *"
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  required
                  value={cbPhone}
                  onChange={(e) => setCbPhone(e.target.value)}
                  placeholder="Mobile Number *"
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
                />
                <select
                  value={cbClass}
                  onChange={(e) => setCbClass(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
                >
                  <option>LKG / UKG</option>
                  <option>Class 1 to 5</option>
                  <option>Class 6 to 8</option>
                  <option>Class 9 & 10</option>
                  <option>Class 11 & 12</option>
                </select>
                <select
                  value={cbTime}
                  onChange={(e) => setCbTime(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
                >
                  <option>10:00 AM – 12:00 PM</option>
                  <option>12:00 PM – 2:00 PM</option>
                  <option>4:00 PM – 6:00 PM</option>
                </select>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-rose-900 hover:bg-rose-800 text-white font-extrabold py-3 text-xs uppercase tracking-wider transition"
                >
                  Request Call Back
                </button>
                <p className="text-[11px] text-center text-stone-500">
                  Or call us directly: <strong>{WEBSITE_SCHOOL_INFO.phone}</strong>
                </p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ================================================================
          MODAL 2: CBSE MANDATORY PUBLIC DISCLOSURE
      ================================================================ */}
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

      {/* ================================================================
          MODAL 3: PRIVACY POLICY & CYBER SAFETY
      ================================================================ */}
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
              {WEBSITE_SCHOOL_INFO.name} strictly protects student, parent, and staff
              information. Admission enquiries, Roll Number results, and fee records are
              encrypted and accessible only to authorized parents and school
              administration. No student phone number or academic data is ever shared
              with third-party marketers.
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

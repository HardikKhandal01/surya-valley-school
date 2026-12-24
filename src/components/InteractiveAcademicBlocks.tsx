"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  IndianRupee,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  ADMISSION_FEE_CATALOGUE,
  DEMO_STUDENT_PORTAL,
  EXAM_CENTER_UPDATES,
  OPTIONAL_ADDONS,
  SYLLABUS_BOOK_SPREADS,
  WEBSITE_SCHOOL_INFO,
} from "@/data/schoolWebsiteData";

export default function InteractiveAcademicBlocks() {
  // 1. Admission 2026-27 Fee Catalogue Builder
  const [selectedClassId, setSelectedClassId] = useState(
    ADMISSION_FEE_CATALOGUE[1].id
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const selectedClass =
    ADMISSION_FEE_CATALOGUE.find((c) => c.id === selectedClassId) ||
    ADMISSION_FEE_CATALOGUE[0];

  function toggleAddon(id: string) {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const addonMonthlyTotal = OPTIONAL_ADDONS.filter((a) =>
    selectedAddons.includes(a.id)
  ).reduce((sum, a) => sum + a.monthly, 0);

  const totalMonthly = selectedClass.monthlyTuition + addonMonthlyTotal;
  const firstTimeAdmissionTotal =
    selectedClass.admissionFee + selectedClass.annualCharges + totalMonthly;

  // 2. Open The Book — Default CLOSED + Realistic 3D Page Flip
  const [bookOpen, setBookOpen] = useState(false);
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [flipDirection, setFlipDirection] = useState<"next" | "prev" | null>(
    null
  );
  const [flipLeafData, setFlipLeafData] = useState<{
    title: string;
    subtitle: string;
    pageLabel: string;
  } | null>(null);

  const midTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const endTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (midTimerRef.current) clearTimeout(midTimerRef.current);
      if (endTimerRef.current) clearTimeout(endTimerRef.current);
    };
  }, []);

  const currentSpread = SYLLABUS_BOOK_SPREADS[spreadIdx];

  function turnBookPage(targetIdx: number, dir: "next" | "prev") {
    if (flipDirection || targetIdx === spreadIdx) return;

    const outgoing = SYLLABUS_BOOK_SPREADS[spreadIdx];
    setFlipLeafData({
      title: dir === "next" ? outgoing.rightTitle : outgoing.leftTitle,
      subtitle: outgoing.wing,
      pageLabel:
        dir === "next"
          ? `Page 0${spreadIdx * 2 + 2}`
          : `Page 0${spreadIdx * 2 + 1}`,
    });
    setFlipDirection(dir);

    // Swap page content mid-flip (when turning leaf crosses 90deg)
    midTimerRef.current = setTimeout(() => {
      setSpreadIdx(targetIdx);
    }, 280);

    // Clear turning leaf after animation completes
    endTimerRef.current = setTimeout(() => {
      setFlipDirection(null);
      setFlipLeafData(null);
    }, 640);
  }

  function handleNextWing() {
    const nextIdx = (spreadIdx + 1) % SYLLABUS_BOOK_SPREADS.length;
    turnBookPage(nextIdx, "next");
  }

  function handlePrevWing() {
    const prevIdx =
      (spreadIdx - 1 + SYLLABUS_BOOK_SPREADS.length) %
      SYLLABUS_BOOK_SPREADS.length;
    turnBookPage(prevIdx, "prev");
  }

  function handleSelectWingTab(idx: number) {
    if (idx === spreadIdx) return;
    turnBookPage(idx, idx > spreadIdx ? "next" : "prev");
  }

  // 3. Student Portal Roll No. Lookup
  const [rollInput, setRollInput] = useState("1042");
  const [foundStudent, setFoundStudent] = useState(DEMO_STUDENT_PORTAL[0]);
  const [studentError, setStudentError] = useState<string | null>(null);

  function handleStudentSearch(e: React.FormEvent) {
    e.preventDefault();
    setStudentError(null);
    const match = DEMO_STUDENT_PORTAL.find(
      (s) => s.rollNo === rollInput.trim()
    );
    if (!match) {
      setStudentError(
        "Roll No. not found. Try Demo Roll No: 1042, 1043, or 1044."
      );
      return;
    }
    setFoundStudent(match);
  }

  const waEnquiryText = encodeURIComponent(
    `Namaste Surya Valley School! I want Admission 2026-27 details for ${selectedClass.classLabel} (Estimated Monthly: INR ${totalMonthly}).`
  );

  return (
    <div className="space-y-16 py-14">
      {/* SECTION A: ADMISSION 2026-27 CLASS-WISE FEE CATALOGUE */}
      <section id="admissions" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
              ADMISSIONS OPEN • SESSION {WEBSITE_SCHOOL_INFO.session}
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900 mt-1 uppercase">
              Class-Wise Fee Catalogue
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md">
            Select your child&apos;s class and optional facilities to view
            transparent fee structure instantly — zero hidden charges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Class Selector + Add-ons */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ADMISSION_FEE_CATALOGUE.map((item) => {
                const active = item.id === selectedClassId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedClassId(item.id)}
                    className={`text-left rounded-2xl p-4 border-2 transition ${
                      active
                        ? "bg-rose-900 text-white border-amber-400 shadow-lg"
                        : "bg-white hover:bg-amber-50/60 text-stone-900 border-stone-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-black text-base">
                        {item.classLabel}
                      </span>
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          active
                            ? "bg-amber-400 text-stone-950"
                            : "bg-rose-50 text-rose-800"
                        }`}
                      >
                        ₹{item.monthlyTuition.toLocaleString("en-IN")}/mo
                      </span>
                    </div>
                    <p
                      className={`text-xs mt-1 ${
                        active ? "text-amber-100" : "text-stone-500"
                      }`}
                    >
                      {item.wing} • Age: {item.ageCriteria}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                Optional Add-On Facilities
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {OPTIONAL_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`rounded-xl p-3 text-left border text-xs transition ${
                        checked
                          ? "bg-amber-50 border-amber-500 text-stone-900 font-bold"
                          : "bg-stone-50 border-stone-200 text-stone-600"
                      }`}
                    >
                      <p>{addon.label}</p>
                      <p className="text-rose-800 font-extrabold mt-1">
                        +₹{addon.monthly}/mo
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Fee Receipt Summary Card */}
          <div className="lg:col-span-5 rounded-3xl heritage-bg text-amber-50 p-6 sm:p-7 shadow-2xl border border-amber-400/30 space-y-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div>
                <p className="text-[11px] font-bold tracking-widest text-amber-300 uppercase">
                  YOUR ADMISSION ESTIMATE
                </p>
                <h3 className="text-xl font-black text-white">
                  {selectedClass.classLabel}
                </h3>
              </div>
              <IndianRupee className="h-7 w-7 text-amber-400" />
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-amber-100/80">
                  One-Time Admission Fee
                </span>
                <span className="font-bold">
                  ₹{selectedClass.admissionFee.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-amber-100/80">
                  Annual Development Charges
                </span>
                <span className="font-bold">
                  ₹{selectedClass.annualCharges.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-amber-100/80">
                  Monthly Tuition + Add-ons
                </span>
                <span className="font-bold text-amber-300">
                  ₹{totalMonthly.toLocaleString("en-IN")} / month
                </span>
              </div>
              <div className="border-t border-white/20 pt-3 flex justify-between items-baseline">
                <span className="font-bold text-white">First-Time Total</span>
                <span className="text-2xl font-black text-amber-400">
                  ₹{firstTimeAdmissionTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <a
                href={`https://wa.me/${WEBSITE_SCHOOL_INFO.whatsapp}?text=${waEnquiryText}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold py-3 text-xs text-center transition"
              >
                WhatsApp Admission Enquiry
              </a>
              <a
                href={`${WEBSITE_SCHOOL_INFO.smartAppUrl}/student`}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold py-3 text-xs inline-flex items-center justify-center gap-1.5 transition"
              >
                <span>Apply on School App</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: "OPEN THE BOOK" — DEFAULT CLOSED + REALISTIC 3D PAGE FLIP */}
      <section id="syllabus" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
            CURRICULUM PROSPECTUS
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-stone-900 mt-1 uppercase">
            Open The Syllabus Book (LKG – 12th)
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-1.5">
            {bookOpen
              ? "Flip through each academic wing like a real prospectus."
              : "Click the prospectus cover below to open our CBSE curriculum book."}
          </p>
        </div>

        <div className="book-stage">
          {!bookOpen ? (
            <div className="flex justify-center py-2">
              <button
                type="button"
                onClick={() => setBookOpen(true)}
                className="book-cover-3d relative w-72 sm:w-80 h-[400px] rounded-r-3xl rounded-l-md heritage-bg border-l-[10px] border-amber-500 text-center p-8 flex flex-col items-center justify-between cursor-pointer"
              >
                {/* Embossed Inner Gold Frame */}
                <span className="pointer-events-none absolute inset-4 rounded-r-2xl rounded-l-sm border border-amber-400/35" />

                {/* Realistic Stacked Paper Edge on Right */}
                <span className="pointer-events-none absolute top-2 bottom-2 -right-2.5 w-2.5 rounded-r-md bg-gradient-to-r from-[#e7d6b9] via-[#fffaf0] to-[#d9c3a0] border border-amber-900/20" />

                <span className="relative z-10 text-[11px] tracking-[0.25em] text-amber-300 font-extrabold uppercase">
                  CBSE AFFILIATED • {WEBSITE_SCHOOL_INFO.session}
                </span>

                <div className="relative z-10">
                  <div className="h-16 w-16 rounded-2xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="h-9 w-9 text-amber-400" />
                  </div>
                  <h3 className="text-2xl font-black text-white tracking-wide">
                    THE SYLLABUS
                  </h3>
                  <p className="text-xs text-amber-200/90 mt-1.5 font-semibold">
                    LKG to Class 12 Curriculum
                  </p>
                  <p className="text-[11px] text-amber-100/70 mt-1">
                    {WEBSITE_SCHOOL_INFO.shortName}, Jaipur
                  </p>
                </div>

                <span className="relative z-10 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-xs px-6 py-2.5 shadow-lg transition">
                  Click to Open Book
                </span>
              </button>
            </div>
          ) : (
            <div className="space-y-5 animate-book-open">
              {/* Wing Tabs */}
              <div className="flex flex-wrap justify-center gap-2">
                {SYLLABUS_BOOK_SPREADS.map((sp, i) => (
                  <button
                    key={sp.id}
                    type="button"
                    disabled={Boolean(flipDirection)}
                    onClick={() => handleSelectWingTab(i)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold border transition ${
                      i === spreadIdx
                        ? "bg-rose-900 text-white border-rose-900 shadow"
                        : "bg-white text-stone-700 border-stone-300 hover:bg-amber-50"
                    }`}
                  >
                    {sp.wing}
                  </button>
                ))}
              </div>

              {/* Hardcover Outer Binding + 2-Page Spread + Turning Page Overlay */}
              <div className="relative rounded-[28px] bg-[#4e0914] p-2 sm:p-3 shadow-2xl">
                {/* Stacked Bottom Paper Edges */}
                <div className="relative book-spread rounded-2xl border border-amber-900/20 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 overflow-hidden">
                  {/* Center Book Spine Crease (Desktop) */}
                  <div className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-transparent via-amber-950/15 to-transparent z-10" />

                  {/* Left Page Content */}
                  <div
                    key={`left-${currentSpread.id}`}
                    className="space-y-4 md:pr-6 animate-page-ink"
                  >
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-rose-800">
                      Page 0{spreadIdx * 2 + 1} • {currentSpread.wing}
                    </span>
                    <h3 className="text-2xl font-black text-stone-900">
                      {currentSpread.leftTitle}
                    </h3>
                    <p className="text-xs font-semibold text-stone-500">
                      {currentSpread.subtitle}
                    </p>
                    <ul className="space-y-2.5 pt-2">
                      {currentSpread.leftItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-stone-800"
                        >
                          <CheckCircle2 className="h-4 w-4 text-rose-800 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Page Content */}
                  <div
                    key={`right-${currentSpread.id}`}
                    className="space-y-4 md:pl-6 md:border-l border-amber-900/15 animate-page-ink"
                  >
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-700">
                      Page 0{spreadIdx * 2 + 2} • Evaluation & Growth
                    </span>
                    <h3 className="text-2xl font-black text-stone-900">
                      {currentSpread.rightTitle}
                    </h3>
                    <ul className="space-y-2.5 pt-2">
                      {currentSpread.rightItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-stone-800"
                        >
                          <GraduationCap className="h-4 w-4 text-amber-700 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 3D Animated Turning Paper Leaf Overlay */}
                  {flipDirection && flipLeafData && (
                    <div
                      className={`pointer-events-none absolute top-0 bottom-0 w-full md:w-1/2 z-20 p-6 sm:p-10 flex flex-col justify-between border border-amber-900/20 ${
                        flipDirection === "next"
                          ? "right-0 rounded-r-2xl bg-gradient-to-l from-[#fffaf0] via-[#f5e9d5] to-[#e9d7ba] flip-leaf-next"
                          : "left-0 rounded-l-2xl bg-gradient-to-r from-[#fffaf0] via-[#f5e9d5] to-[#e9d7ba] flip-leaf-prev"
                      }`}
                    >
                      <div className="space-y-2 opacity-80">
                        <span className="text-[11px] font-extrabold uppercase tracking-widest text-rose-800">
                          {flipLeafData.pageLabel} • {flipLeafData.subtitle}
                        </span>
                        <h4 className="text-xl font-black text-stone-900">
                          {flipLeafData.title}
                        </h4>
                        <div className="space-y-2 pt-3">
                          <div className="h-2.5 w-5/6 rounded bg-amber-900/15" />
                          <div className="h-2.5 w-4/6 rounded bg-amber-900/10" />
                          <div className="h-2.5 w-3/4 rounded bg-amber-900/10" />
                        </div>
                      </div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-amber-900/50">
                        Turning Page...
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Book Controls */}
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={Boolean(flipDirection)}
                  onClick={handlePrevWing}
                  className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-bold inline-flex items-center gap-1 hover:bg-stone-100 disabled:opacity-50 transition"
                >
                  <ChevronLeft className="h-4 w-4" /> Prev Wing
                </button>
                <button
                  type="button"
                  onClick={() => setBookOpen(false)}
                  className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-bold hover:bg-stone-100 transition"
                >
                  Close Cover
                </button>
                <button
                  type="button"
                  disabled={Boolean(flipDirection)}
                  onClick={handleNextWing}
                  className="rounded-full bg-rose-900 text-white px-4 py-2 text-xs font-bold inline-flex items-center gap-1 hover:bg-rose-800 disabled:opacity-50 transition"
                >
                  Next Wing <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION C: EXAMINATION CENTER + STUDENT PORTAL ROLL NO. LOOKUP */}
      <section
        id="exam-portal"
        className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        {/* Examination Center */}
        <div className="lg:col-span-6 rounded-3xl heritage-bg text-amber-50 p-6 sm:p-8 border border-amber-400/30 space-y-5">
          <div>
            <p className="text-xs font-bold tracking-widest text-amber-300 uppercase">
              LIVE ACADEMIC CALENDAR
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-1 uppercase flex items-center gap-2">
              <Calendar className="h-6 w-6 text-amber-400" />
              Examination Center
            </h2>
          </div>

          <div className="space-y-3">
            {EXAM_CENTER_UPDATES.map((ex) => (
              <div
                key={ex.title}
                className="rounded-2xl bg-white/10 border border-white/15 p-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-amber-400 text-stone-950 font-extrabold px-2.5 py-0.5 text-[10px]">
                    {ex.badge}
                  </span>
                  <span className="font-mono text-amber-200">{ex.date}</span>
                </div>
                <h3 className="font-bold text-white text-sm mt-2">
                  {ex.title}
                </h3>
                <p className="text-xs text-amber-100/80 mt-0.5">{ex.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Student Portal (Roll No. Basic Detail + Result) */}
        <div
          id="student-portal"
          className="lg:col-span-6 rounded-3xl bg-white border-2 border-rose-900/15 p-6 sm:p-8 shadow-xl space-y-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold tracking-widest text-rose-800 uppercase">
                INSTANT PARENT ACCESS
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-900 mt-1 uppercase">
                Student Portal & Result
              </h2>
            </div>
            <ShieldCheck className="h-7 w-7 text-emerald-600 shrink-0" />
          </div>

          <form onSubmit={handleStudentSearch} className="flex gap-2">
            <input
              type="text"
              value={rollInput}
              onChange={(e) => setRollInput(e.target.value)}
              placeholder="Enter Roll No. (Try 1042, 1043, 1044)"
              className="flex-1 rounded-xl border border-stone-300 px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="rounded-xl bg-rose-900 hover:bg-rose-800 text-white font-bold px-5 py-2.5 text-sm inline-flex items-center gap-1.5"
            >
              <Search className="h-4 w-4" /> Check
            </button>
          </form>

          {studentError && (
            <p className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
              {studentError}
            </p>
          )}

          {foundStudent && (
            <div className="rounded-2xl bg-amber-50/70 border border-amber-300/60 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200 pb-3">
                <div>
                  <h3 className="font-black text-lg text-stone-900">
                    {foundStudent.name} (Roll {foundStudent.rollNo})
                  </h3>
                  <p className="text-xs text-stone-600">
                    {foundStudent.className} • Father: {foundStudent.fatherName}{" "}
                    • Attendance: <strong>{foundStudent.attendancePct}</strong>
                  </p>
                </div>
                <span className="rounded-full bg-emerald-600 text-white font-extrabold text-xs px-3.5 py-1">
                  {foundStudent.status} • {foundStudent.percentage} (
                  {foundStudent.grade})
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {foundStudent.subjects.map((sub) => (
                  <div
                    key={sub.name}
                    className="rounded-xl bg-white border border-amber-200 p-3 text-center"
                  >
                    <p className="text-[11px] text-stone-500">{sub.name}</p>
                    <p className="text-lg font-black text-rose-900">
                      {sub.marks}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href={`${WEBSITE_SCHOOL_INFO.smartAppUrl}/student`}
                target="_blank"
                rel="noreferrer"
                className="w-full rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold py-2.5 text-xs inline-flex items-center justify-center gap-2 transition"
              >
                <span>Open Full Smart App for PDF Report Card & UPI Fees</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

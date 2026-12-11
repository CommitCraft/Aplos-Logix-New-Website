import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Quote,
  Shield,
  Star,
} from "lucide-react";

import AnimatedCounter from "../components/common/AnimatedCounter";
import ButtonLink from "../components/common/ButtonLink";
import Container from "../components/common/Container";
import CTASection from "../components/common/CTASection";
import CustomerShowcase from "../components/common/CustomerShowcase";
import HeroMagicSlider from "../components/common/HeroMagicSlider";

import {
  animatedStats,
  solutionModules,
  platformFeatures,
  industryUseCases,
  benefitsList,
  securityPillars,
  integrationPartners,
  customerTrustQuotes,
} from "../content/home";
import { customers } from "../content/customers";

/* ─────────────────────────────────────────────
   Color maps shared across cards
───────────────────────────────────────────── */
const COLOR = {
  blue: { bar: "bg-blue-600", icon: "bg-blue-50 text-blue-700", dot: "bg-blue-600", ring: "ring-blue-100", badge: "bg-blue-50 text-blue-700" },
  violet: { bar: "bg-violet-600", icon: "bg-violet-50 text-violet-700", dot: "bg-violet-600", ring: "ring-violet-100", badge: "bg-violet-50 text-violet-700" },
  orange: { bar: "bg-orange-500", icon: "bg-orange-50 text-orange-600", dot: "bg-orange-500", ring: "ring-orange-100", badge: "bg-orange-50 text-orange-600" },
  emerald: { bar: "bg-emerald-600", icon: "bg-emerald-50 text-emerald-700", dot: "bg-emerald-600", ring: "ring-emerald-100", badge: "bg-emerald-50 text-emerald-700" },
  sky: { bar: "bg-sky-600", icon: "bg-sky-50 text-sky-700", dot: "bg-sky-600", ring: "ring-sky-100", badge: "bg-sky-50 text-sky-700" },
  rose: { bar: "bg-rose-600", icon: "bg-rose-50 text-rose-700", dot: "bg-rose-600", ring: "ring-rose-100", badge: "bg-rose-50 text-rose-700" },
};

/* ═══════════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════════ */
export default function Home() {
  const [activeTab, setActiveTab] = useState("machine-monitoring");
  const activeFeature = platformFeatures.find((f) => f.id === activeTab) || platformFeatures[0];
  const [activeIndustryFilter, setActiveIndustryFilter] = useState("all");

  return (
    <main className="overflow-hidden">

      {/* ══════════════════════════════════════
          § 1 — HERO (MAGIC SLIDER CYAN + CUSTOMER MARQUEE)
      ══════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#021329]">
        <HeroMagicSlider />

        {/* HERO BOTTOM CUSTOMER MARQUEE STRIP */}
        <div className="relative z-10 border-t border-cyan-400/20 bg-[#021329]/95 backdrop-blur-md">
          <Container className="py-2 lg:py-2.5">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cyan-400">
                Trusted by {customers.length}+ Leading Manufacturing &amp; Industrial Brands
              </p>
              <span className="text-[10.5px] font-semibold text-slate-300/80 hidden sm:inline">
                Proven across appliances, EV, automotive &amp; discrete factories
              </span>
            </div>

            <div className="marquee-wrapper relative">
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-10 bg-gradient-to-r from-[#021329] to-transparent" />
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-10 bg-gradient-to-l from-[#021329] to-transparent" />

              <div className="marquee-track flex items-center gap-3">
                {[...customers, ...customers].map((c, idx) => (
                  <div
                    key={`${c.name}-${idx}`}
                    title={c.name}
                    className="flex h-10 w-28 sm:w-30 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/95 px-2.5 py-1 shadow-sm transition hover:scale-105"
                  >
                    <img
                      src={c.logo}
                      alt={`${c.name} logo`}
                      decoding="async"
                      className="h-6 w-full max-w-[96px] object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* ══════════════════════════════════════
          § 2 — COMPACT INDUSTRIAL KPI BENTO STRIP
      ══════════════════════════════════════ */}
      <section className="relative overflow-hidden border-t border-cyan-400/15 bg-gradient-to-r from-[#02152b] via-[#04264c] to-[#02152b]">
        <div className="pointer-events-none absolute inset-0 aplos-grid opacity-35" />
        <Container className="relative z-10 py-6 lg:py-7">
          {/* Compact header bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-cyan-300">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
              Proven at Scale — Across Industries
            </p>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-200/90">
              Live Edge &amp; Cloud Telemetry Fleet
            </span>
          </div>

          {/* 4-column compact precision KPI cards */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-4">
            {[
              {
                ...animatedStats[0],
                trend: "+8 this year",
                desc: "Live factory deployments",
                topBar: "from-orange-400 to-amber-400",
                iconCls: "text-orange-400 bg-orange-500/12 ring-orange-400/25",
                badgeCls: "text-orange-300 bg-orange-500/12 border-orange-400/25",
                sparkColor: "#fb923c",
                visual: "spark",
                spark: [34, 48, 44, 62, 58, 74, 70, 86, 82, 100],
              },
              {
                ...animatedStats[1],
                trend: "+2K this year",
                desc: "Machines & sensors online",
                topBar: "from-emerald-400 to-teal-300",
                iconCls: "text-emerald-400 bg-emerald-500/12 ring-emerald-400/25",
                badgeCls: "text-emerald-300 bg-emerald-500/12 border-emerald-400/25",
                sparkColor: "#34d399",
                visual: "spark",
                spark: [22, 36, 32, 54, 50, 68, 74, 86, 91, 100],
              },
              {
                ...animatedStats[2],
                trend: "SLA Guaranteed",
                desc: "24/7 cloud infrastructure",
                topBar: "from-cyan-400 to-sky-300",
                iconCls: "text-cyan-300 bg-cyan-500/12 ring-cyan-400/25",
                badgeCls: "text-cyan-200 bg-cyan-500/12 border-cyan-400/25",
                visual: "ring",
              },
              {
                ...animatedStats[3],
                trend: "365 Days Active",
                desc: "Continuous monitoring",
                topBar: "from-violet-400 to-indigo-300",
                iconCls: "text-violet-300 bg-violet-500/12 ring-violet-400/25",
                badgeCls: "text-violet-200 bg-violet-500/12 border-violet-400/25",
                visual: "bars",
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#031a34]/85 px-3.5 py-3 sm:px-4 sm:py-3.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:bg-[#052548]/95 hover:shadow-[0_14px_30px_-12px_rgba(34,211,238,0.28)]"
                >
                  {/* Thin metallic top accent */}
                  <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${stat.topBar} opacity-80 group-hover:opacity-100 transition`} />

                  {/* Row 1: Icon + Status Pill */}
                  <div className="flex items-center justify-between gap-2">
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ring-1 transition ${stat.iconCls}`}>
                      <Icon size={16} />
                    </div>
                    <span className={`truncate rounded-full border px-2 py-0.5 text-[9.5px] font-bold tracking-wide ${stat.badgeCls}`}>
                      {stat.trend}
                    </span>
                  </div>

                  {/* Row 2: Big Counter + Label left | Mini Telemetry Graphic right */}
                  <div className="mt-2.5 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-2xl font-black leading-none tracking-tight text-white tabular-nums sm:text-3xl lg:text-[2rem]">
                        <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                      </div>
                      <p className="mt-1.5 truncate text-xs font-extrabold text-slate-100">
                        {stat.label}
                      </p>
                      <p className="truncate text-[10px] font-medium text-blue-300/80">
                        {stat.desc}
                      </p>
                    </div>

                    {stat.visual === "spark" && (
                      <svg viewBox="0 0 80 28" className="hidden sm:block h-7 w-16 shrink-0 opacity-85">
                        <polyline
                          points={stat.spark.map((v, i) => `${i * 8.5},${26 - v * 0.22}`).join(" ")}
                          fill="none"
                          stroke={stat.sparkColor}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx={(stat.spark.length - 1) * 8.5}
                          cy={26 - stat.spark[stat.spark.length - 1] * 0.22}
                          r="2.5"
                          fill={stat.sparkColor}
                        />
                      </svg>
                    )}

                    {stat.visual === "ring" && (
                      <svg viewBox="0 0 36 36" className="hidden sm:block h-9 w-9 shrink-0 -rotate-90">
                        <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3.5" />
                        <circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="#22d3ee"
                          strokeWidth="3.5"
                          strokeDasharray="87.9"
                          strokeDashoffset="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}

                    {stat.visual === "bars" && (
                      <div className="hidden sm:flex h-7 items-end gap-1 shrink-0 pb-0.5" aria-hidden="true">
                        {[45, 72, 58, 92, 68, 100].map((h, i) => (
                          <span
                            key={i}
                            className="w-1 rounded-full bg-violet-400/85"
                            style={{ height: `${Math.round((h / 100) * 24)}px` }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 3 — SOLUTION MODULES GRID (Software Showcase Cards)
      ══════════════════════════════════════ */}
      <section id="solution-modules-grid" className="py-16 lg:py-20 bg-slate-50/70 soft-grid">
        <Container>
          {/* Section header */}
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-blue-700">
              Complete Platform
            </span>
            <h2 className="mt-3.5 text-3xl font-black tracking-tight text-blue-950 sm:text-5xl">
              One Platform for <span className="text-blue-700">Every Industrial Need</span>
            </h2>
            <p className="mt-3 mx-auto max-w-2xl text-sm sm:text-base leading-7 text-slate-600">
              From MES and IIoT connectivity to OEE, energy monitoring and quality management — built for modern smart factories.
            </p>
          </div>

          {/* 3x2 Product Showcase Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutionModules.map((mod) => {
              const Icon = mod.icon;
              const c = COLOR[mod.color];
              return (
                <article
                  key={mod.badge}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-950/10"
                >
                  {/* Top Accent Line */}
                  <div className={`absolute top-0 left-0 right-0 z-20 h-1 ${c.bar}`} />

                  {/* Product Visual Preview Stage */}
                  <Link
                    to={mod.to || "/solutions"}
                    className="relative block p-3 pb-0"
                    aria-label={mod.ctaLabel || mod.title}
                  >
                    <div
                      className={`relative h-48 w-full overflow-hidden rounded-2xl border border-slate-200/80 ${
                        mod.imageContain
                          ? "bg-gradient-to-br from-[#02152b] via-[#04264c] to-slate-900 p-2.5"
                          : "bg-slate-100"
                      }`}
                    >
                      <img
                        src={mod.image}
                        alt={`${mod.title} interface preview`}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                          mod.imageContain
                            ? "object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]"
                            : "object-cover object-top"
                        }`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />

                      {/* Corner Brand Tag */}
                      <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-lg bg-[#021329]/85 px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-white backdrop-blur-sm">
                        <span className="text-sky-400">{"{"}</span>
                        <span className="text-orange-400">APLÓS</span>
                        <span className="text-sky-400">{"}"}</span>
                      </span>

                      {/* Floating Module Icon + Badge */}
                      <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5 rounded-xl bg-white/95 px-2.5 py-1 shadow-md backdrop-blur-sm">
                        <Icon size={13} className="text-blue-700" />
                        <span className="text-[10px] font-black tracking-wider text-slate-900">
                          {mod.badge}
                        </span>
                      </div>
                    </div>
                  </Link>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5 pt-4">
                    <Link to={mod.to || "/solutions"} className="block">
                      <h3 className="text-lg font-black text-blue-950 transition-colors group-hover:text-orange-600">
                        {mod.title}
                      </h3>
                    </Link>

                    <p className="mt-1.5 text-[13px] leading-5 text-slate-600 flex-1">
                      {mod.description}
                    </p>

                    {/* Compact 2x2 Capability Chips */}
                    <div className="mt-4 grid grid-cols-2 gap-1.5">
                      {mod.features.map((f) => (
                        <div
                          key={f}
                          className="flex items-center gap-1.5 rounded-lg border border-slate-100 bg-slate-50/90 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700"
                        >
                          <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${c.dot}`} />
                          <span className="truncate">{f}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action Footer: Category Pill + Book Demo + Explore Arrow */}
                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                      <span className="rounded-lg border border-slate-200/80 bg-slate-100 px-3 py-1.5 text-[11px] font-bold text-slate-600">
                        {mod.categoryLabel || mod.badge}
                      </span>

                      <div className="flex items-center gap-2">
                        <Link
                          to="/contact?type=demo"
                          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-3.5 py-2 text-xs font-black text-white shadow-sm shadow-orange-600/20 transition hover:from-orange-500 hover:to-amber-500 hover:shadow-md"
                        >
                          Book Demo
                        </Link>
                        <Link
                          to={mod.to || "/solutions"}
                          aria-label={mod.ctaLabel || `Explore ${mod.title}`}
                          title={mod.ctaLabel || `Explore ${mod.title}`}
                          className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm transition hover:bg-blue-700 hover:scale-105"
                        >
                          <ArrowRight size={15} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 4 — IIOT TEST RIG SPOTLIGHT BANNER (Light Redesign)
      ══════════════════════════════════════ */}
      <section className="py-24 bg-gradient-to-b from-slate-50 via-white to-blue-50/70 soft-grid border-y border-slate-200/60">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left Column: Text & Features (HIGH CONTRAST LIGHT THEME) */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-cyan-800 shadow-sm">
                <Cpu size={14} className="text-cyan-700" />
                IIoT Test Automation Infrastructure
              </span>

              <h2 className="mt-5 text-3xl font-black tracking-tight text-[#04264c] sm:text-5xl leading-tight">
                IIoT Smart Test Rig &amp; <br />
                <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">Automated Inspection Suite</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700 font-medium">
                End-of-line electrical safety testing (HV Withstand, Insulation Res, Earth Bond), live oscilloscope signal telemetry, automated BIS report compliance, and instant WhatsApp alerts.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                {[
                  "HV Withstand (5.00 kV AC)",
                  "Earth Bond Resistance (25A)",
                  "Thermal Barcode Printing",
                  "WhatsApp Defect Dispatch",
                  "Oscilloscope Waveform Sync",
                  "IEC 60601-1 / IS 302-1 Standards",
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-2 font-bold text-slate-800 bg-white border border-slate-200 p-2.5 rounded-xl shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-cyan-600 shrink-0" />
                    {feat}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/test-rig"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-orange-600/25 transition hover:shadow-xl hover:scale-[1.02]"
                >
                  Launch Interactive Test Rig Simulator <ArrowRight size={16} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-extrabold text-slate-800 shadow-sm transition hover:bg-slate-50"
                >
                  Book Demo <ChevronRight size={16} />
                </Link>
              </div>
            </div>

            {/* Right Column: Dark Telemetry Screen Pod for Oscilloscope Visibility */}
            <div className="relative rounded-3xl border border-slate-800 bg-[#021329] p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono font-bold text-cyan-300">BENCH-IIOT-01 [PASS GATED]</span>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-black text-emerald-400 border border-emerald-500/30">
                  SYSTEM READY
                </span>
              </div>

              {/* Mini SVG Oscilloscope */}
              <div className="h-28 w-full rounded-xl border border-cyan-500/20 bg-slate-950/80 p-3 relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" />
                <svg className="w-full h-full relative z-10" viewBox="0 0 300 80" preserveAspectRatio="none">
                  <path
                    d="M 0 40 Q 30 10, 60 40 T 120 40 T 180 40 T 240 40 T 300 40"
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="2.5"
                    className="animate-pulse"
                  />
                  <path
                    d="M 0 40 Q 30 70, 60 40 T 120 40 T 180 40 T 240 40 T 300 40"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                </svg>
              </div>

              {/* Mini Numerical Gauges */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="rounded-lg bg-slate-900/90 p-2 border border-slate-800">
                  <p className="text-[10px] text-slate-400">HV WITHSTAND</p>
                  <p className="text-sm font-bold text-cyan-400">1.48 kV</p>
                </div>
                <div className="rounded-lg bg-slate-900/90 p-2 border border-slate-800">
                  <p className="text-[10px] text-slate-400">EARTH BOND</p>
                  <p className="text-sm font-bold text-emerald-400">0.042 Ω</p>
                </div>
                <div className="rounded-lg bg-slate-900/90 p-2 border border-slate-800">
                  <p className="text-[10px] text-slate-400">INSULATION</p>
                  <p className="text-sm font-bold text-amber-400">540 MΩ</p>
                </div>
              </div>

              <div className="mt-4 text-center">
                <Link
                  to="/test-rig"
                  className="inline-flex items-center gap-1.5 text-xs font-black text-cyan-400 hover:text-cyan-300 transition"
                >
                  Open Full Interactive Test Console <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 6 — INDUSTRY USE CASES
      ══════════════════════════════════════ */}
      {/* ══════════════════════════════════════
          § 6 — INDUSTRY USE CASES (Light Redesign)
      ══════════════════════════════════════ */}
      <section className="py-24 bg-gradient-to-b from-white via-slate-50 to-blue-50/50 soft-grid">
        <Container>
          {/* Header */}
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-orange-700 shadow-sm">
              Tailored Manufacturing Solutions
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-[#04264c] sm:text-5xl">
              Built for Your Manufacturing Vertical
            </h2>
            <p className="mt-4 mx-auto max-w-2xl text-base text-slate-600 font-medium">
              Deep domain expertise in precision assembly, safety testing, battery formation, and high-speed discrete manufacturing.
            </p>
          </div>

          {/* Industry & Solutions Category Filter Pills */}
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {[
              { id: "all", label: "All Solutions & Verticals" },
              { id: "oee", label: "OEE & Downtime" },
              { id: "ems", label: "Energy (EMS)" },
              { id: "qms", label: "Quality (QMS)" },
              { id: "white-goods", label: "White Goods" },
              { id: "battery", label: "EV & Battery" },
              { id: "automotive", label: "Automotive" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveIndustryFilter(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-extrabold transition-all duration-200 ${
                  activeIndustryFilter === cat.id
                    ? "bg-orange-600 text-white shadow-lg shadow-orange-600/25 ring-2 ring-orange-500"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:text-orange-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid of Light-Theme Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {industryUseCases
              .filter((ind) => {
                if (activeIndustryFilter === "all") return true;
                if (activeIndustryFilter === "oee") return ind.industry.includes("OEE");
                if (activeIndustryFilter === "ems") return ind.industry.includes("EMS") || ind.industry.includes("Energy");
                if (activeIndustryFilter === "qms") return ind.industry.includes("QMS") || ind.industry.includes("Quality");
                if (activeIndustryFilter === "white-goods") return ind.industry.includes("White Goods");
                if (activeIndustryFilter === "battery") return ind.industry.includes("Battery");
                if (activeIndustryFilter === "automotive") return ind.industry.includes("Automotive");
                return true;
              })
              .map((ind) => {
                const Icon = ind.icon;
                return (
                  <article
                    key={ind.industry}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-slate-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-2xl"
                  >
                    {/* Top Image Banner */}
                    <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                      <img
                        src={ind.image}
                        alt={ind.industry}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                      
                      {/* Floating Icon Pill */}
                      <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/30 ring-2 ring-white">
                        <Icon size={20} />
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="flex flex-col justify-between flex-1 p-5 text-slate-900">
                      <div>
                        <h3 className="text-base font-black text-slate-950 leading-snug group-hover:text-orange-600 transition">
                          {ind.industry}
                        </h3>
                        <p className="mt-2 text-xs leading-5 text-slate-600 font-normal">
                          {ind.description}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-slate-100 pt-3 space-y-1.5">
                        {ind.metrics.map((m) => (
                          <div key={m} className="flex items-center gap-2 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/60 px-2.5 py-1 rounded-lg">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0 animate-pulse" />
                            {m}
                          </div>
                        ))}
                        
                        <Link
                          to="/industries"
                          className="mt-3 inline-flex items-center gap-1.5 text-xs font-black text-orange-600 transition-all group-hover:gap-2.5 group-hover:text-orange-700"
                        >
                          Explore Use Cases <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 7 — WHY APLOS LOGIX (premium redesign)
      ══════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24 bg-gradient-to-b from-slate-50 via-white to-blue-50/60 soft-grid">
        <Container>
          {/* Centered section header */}
          <div className="mb-14 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-orange-700 shadow-sm">
              Why Aplos Logix
            </span>
            <h2 className="mt-5 text-4xl font-black leading-[1.07] tracking-tight text-[#04264c] sm:text-5xl">
              Why Manufacturers<br />
              <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">Choose Aplos Logix</span>
            </h2>
            <p className="mt-4 mx-auto max-w-2xl text-base leading-7 text-slate-600 font-medium">
              Purpose-built for Indian and global manufacturing environments — with deep domain expertise and a proven track record of 200+ successful deployments.
            </p>
          </div>

          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

            {/* LEFT: numbered benefits (LIGHT THEME CARDS) */}
            <div>
              <div className="space-y-3">
                {benefitsList.map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <div
                      key={b.title}
                      className="group flex items-start gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-orange-300 hover:shadow-xl hover:-translate-y-1"
                    >
                      <div className="flex shrink-0 flex-col items-center gap-1">
                        <span className="text-[10px] font-black tabular-nums text-orange-600 font-mono">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 ring-1 ring-orange-200 text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white">
                          <Icon size={18} />
                        </div>
                      </div>
                      <div className="pt-0.5">
                        <p className="font-black text-slate-950">{b.title}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-600 font-normal">{b.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTAs */}
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink to="/solutions" arrow>See All Solutions</ButtonLink>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:bg-slate-50"
                >
                  Request Demo <ChevronRight size={16} />
                </Link>
              </div>
            </div>

            {/* RIGHT: live metrics panel (DARK TELEMETRY POD + MACHINE STATUS GRID) */}
            <div className="flex flex-col gap-5">
              {/* OEE Analytics Live Pod (Dark Telemetry Screen for Maximum Readability) */}
              <div className="rounded-2xl border border-slate-800 bg-[#021329] p-5 text-white shadow-xl">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">OEE Trend — Last 10 Shifts</p>
                    <p className="mt-1 text-2xl font-black text-white">
                      92.4% <span className="text-sm font-semibold text-emerald-400">&#8593; +2.1%</span>
                    </p>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-black text-emerald-400 border border-emerald-400/30">
                    <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    LIVE
                  </span>
                </div>

                {/* Charts row: Bar+Line left, Donut right */}
                <div className="grid grid-cols-[1fr_auto] gap-4 items-end">

                  {/* Bar + SVG Line overlay */}
                  <div>
                    <div className="relative h-28">
                      {/* Bars */}
                      <div className="absolute inset-0 flex items-end gap-1">
                        {[62, 71, 68, 75, 80, 78, 85, 88, 90, 92].map((h, i) => (
                          <div key={i} className="flex flex-1 flex-col items-center h-full justify-end">
                            <div
                              className="w-full rounded-t bg-gradient-to-t from-blue-800/70 to-blue-500/45"
                              style={{ height: `${h}%` }}
                            />
                          </div>
                        ))}
                      </div>
                      {/* SVG line + area overlay */}
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="oeeLineGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#34d399" stopOpacity="0.22" />
                            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {/* Area fill */}
                        <path
                          d="M10,38 L30,29 L50,32 L70,25 L90,20 L110,22 L130,15 L150,12 L170,10 L190,8 L190,100 L10,100 Z"
                          fill="url(#oeeLineGrad)"
                        />
                        {/* Trend line */}
                        <polyline
                          points="10,38 30,29 50,32 70,25 90,20 110,22 130,15 150,12 170,10 190,8"
                          fill="none"
                          stroke="#34d399"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* Data point dots */}
                        {[[10, 38], [30, 29], [50, 32], [70, 25], [90, 20], [110, 22], [130, 15], [150, 12], [170, 10], [190, 8]].map(([x, y], i) => (
                          <circle key={i} cx={x} cy={y} r="2.5" fill="#34d399" stroke="#04264c" strokeWidth="1.5" />
                        ))}
                      </svg>
                    </div>
                    {/* X axis */}
                    <div className="mt-1 flex justify-between text-[9px] font-medium text-blue-300">
                      {['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10'].map((s) => <span key={s}>{s}</span>)}
                    </div>
                    {/* Legend */}
                    <div className="mt-2 flex gap-4">
                      <span className="flex items-center gap-1.5 text-[10px] text-blue-300">
                        <span className="inline-block h-2.5 w-2.5 rounded-sm bg-blue-500/60" />Bars
                      </span>
                      <span className="flex items-center gap-1.5 text-[10px] text-emerald-400">
                        <span className="inline-block h-0.5 w-4 rounded bg-emerald-400" />Trend
                      </span>
                    </div>
                  </div>

                  {/* Donut chart */}
                  <div className="flex flex-col items-center gap-2 pb-5">
                    <svg viewBox="0 0 80 80" className="w-24 h-24">
                      <circle cx="40" cy="40" r="28" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="13" />
                      {/* Availability 96.8% */}
                      <circle cx="40" cy="40" r="28" fill="none"
                        stroke="#34d399" strokeWidth="13"
                        strokeDasharray="170 176" strokeDashoffset="44"
                        strokeLinecap="round" transform="rotate(-90 40 40)" />
                      {/* Performance 91.6% */}
                      <circle cx="40" cy="40" r="28" fill="none"
                        stroke="#60a5fa" strokeWidth="13"
                        strokeDasharray="161 176" strokeDashoffset="-126"
                        strokeLinecap="round" transform="rotate(-90 40 40)" />
                      {/* Quality 98.2% */}
                      <circle cx="40" cy="40" r="28" fill="none"
                        stroke="#fb923c" strokeWidth="13"
                        strokeDasharray="173 176" strokeDashoffset="-287"
                        strokeLinecap="round" transform="rotate(-90 40 40)" />
                      <text x="40" y="37" textAnchor="middle" fill="white" fontSize="9" fontWeight="900">92.4%</text>
                      <text x="40" y="47" textAnchor="middle" fill="#93c5fd" fontSize="5.5">OEE</text>
                    </svg>
                    <div className="space-y-1 text-[9px] font-semibold">
                      <div className="flex items-center gap-1.5 text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />Avail 96.8%
                      </div>
                      <div className="flex items-center gap-1.5 text-blue-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0" />Perf 91.6%
                      </div>
                      <div className="flex items-center gap-1.5 text-orange-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shrink-0" />Qual 98.2%
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Machine status row */}
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: 'Running', count: 112, color: 'text-emerald-700', dot: 'bg-emerald-500' },
                  { label: 'Idle', count: 16, color: 'text-amber-700', dot: 'bg-amber-500' },
                  { label: 'Down', count: 4, color: 'text-rose-700', dot: 'bg-rose-500' },
                  { label: 'Maintenance', count: 2, color: 'text-blue-700', dot: 'bg-blue-500' },
                ].map((st) => (
                  <div
                    key={st.label}
                    className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm"
                  >
                    <span className={`inline-block h-2 w-2 rounded-full mb-2 ${st.dot}`} />
                    <p className={`text-xl font-black ${st.color}`}>{st.count}</p>
                    <p className="text-[9px] font-bold leading-tight text-slate-600">{st.label}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 8 — SECURITY & COMPLIANCE
      ══════════════════════════════════════ */}
      <section className="py-20 bg-[#04264c] aplos-grid">
        <Container>
          <div className="mb-14 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-orange-400">
              <Shield size={12} /> Security &amp; Compliance
            </span>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Enterprise-Grade Security
            </h2>
            <p className="mt-4 mx-auto max-w-xl text-blue-200">
              Built with a security-first architecture — from encrypted data transmission to role-based access and complete audit trails.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {securityPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="glass-card rounded-3xl p-7 transition hover:bg-white/10"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/15">
                    <Icon size={22} className="text-orange-400" />
                  </div>
                  <h3 className="font-black text-white">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-200">{pillar.text}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 9 — INTEGRATIONS MARQUEE
      ══════════════════════════════════════ */}
      <section className="border-y border-slate-100 py-16 bg-white">
        <Container>
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-slate-100 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-600">
              Integrations
            </span>
            <h2 className="mt-4 text-3xl font-black text-blue-950">
              Works with Your Infrastructure
            </h2>
            <p className="mt-3 text-slate-600">
              Connects to the PLCs, SCADA systems, ERPs, databases and test equipment you already use.
            </p>
          </div>

          <div className="marquee-wrapper py-2">
            <div className="marquee-track gap-4">
              {[...integrationPartners, ...integrationPartners].map((p, i) => (
                <span
                  key={i}
                  className="flex-shrink-0 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-sm"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 10 — CUSTOMER TESTIMONIALS
      ══════════════════════════════════════ */}
      <section className="py-20 bg-slate-50">
        <Container>
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-blue-700">
              Customer Stories
            </span>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-blue-950 sm:text-5xl">
              Trusted by Manufacturers Across India
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {customerTrustQuotes.map((t, i) => (
              <blockquote
                key={i}
                className="flex flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-md"
              >
                {/* Stars */}
                <div className="mb-5 flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className="fill-orange-400 text-orange-400" />
                  ))}
                </div>

                <Quote size={20} className="text-blue-200 mb-3" />
                <p className="flex-1 text-sm leading-7 text-slate-700 italic">
                  {t.quote}
                </p>

                {/* Author */}
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-black text-blue-700">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-black text-blue-950">{t.name}</p>
                    <p className="text-[11px] text-slate-500">{t.company}</p>
                  </div>
                </div>
              </blockquote>
            ))}
          </div>

          {/* Customer logo showcase */}
          <div className="mt-14">
            <CustomerShowcase compact />
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 11 — CTA (existing component)
      ══════════════════════════════════════ */}
      <CTASection />
    </main>
  );
}

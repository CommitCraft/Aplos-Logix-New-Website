import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Cpu,
  QrCode,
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
import saralTestSceneImg from "../assets/image/saral_test_rig_card.webp";

import {
  animatedStats,
  solutionModules,
  implementationSteps,
  industryUseCases,
  benefitsList,
  securityPillars,
  integrationPartners,
  customerTrustQuotes,
  homeFaqs,
} from "../content/home";
import { caseStudies } from "../content/caseStudies";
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
  const [activeIndustryFilter, setActiveIndustryFilter] = useState("all");
  const [openFaq, setOpenFaq] = useState(0);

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
              Proven Across Indian Factories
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
                trend: "Reliable & Proven",
                desc: "24/7 dependable operation",
                topBar: "from-cyan-400 to-sky-300",
                iconCls: "text-cyan-300 bg-cyan-500/12 ring-cyan-400/25",
                badgeCls: "text-cyan-200 bg-cyan-500/12 border-cyan-400/25",
                visual: "ring",
              },
              {
                ...animatedStats[3],
                trend: "365 Days Active",
                desc: "Continuous live tracking",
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
              Our Solutions
            </span>
            <h2 className="mt-3.5 text-3xl font-black tracking-tight text-blue-950 sm:text-5xl">
              Simple Solutions for <span className="text-blue-700">Every Factory Need</span>
            </h2>
            <p className="mt-3 mx-auto max-w-2xl text-sm sm:text-base leading-7 text-slate-600">
              From live production monitoring and automatic testing to energy savings and paperless quality checks — built to solve real factory problems.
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
                      className={`relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200/80 ${
                        mod.imageContain
                          ? "bg-gradient-to-br from-[#02152b] via-[#04264c] to-slate-900 p-2.5"
                          : "bg-[#031830]"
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
                            : "object-cover object-center"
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
          § 4 — OUR VALUED CUSTOMERS (WIRE-PULLING CONVEYOR)
      ══════════════════════════════════════ */}
      <CustomerShowcase compact />

      {/* ══════════════════════════════════════
          § 5 — HOW IT WORKS (LIGHT TIMELINE CARDS)
      ══════════════════════════════════════ */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-slate-50/70 via-white to-white border-y border-slate-200/70 soft-grid">
        <Container>
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-blue-700 shadow-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                Simple 3-Step Setup
              </span>
              <h2 className="mt-3.5 text-3xl font-black tracking-tight text-[#04264c] sm:text-4xl">
                How Aplos Logix Works in{" "}
                <span className="text-blue-700">Your Factory</span>
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-slate-600">
                Connect your existing machines, check quality automatically, and get live visibility — without stopping daily production.
              </p>
            </div>
            <Link
              to="/technology"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-blue-950 shadow-xs transition hover:border-blue-300 hover:bg-blue-50"
            >
              See How It Works <ArrowRight size={14} />
            </Link>
          </div>

          {/* Horizontal Connected Timeline Track (Desktop) */}
          <div className="relative mb-6 hidden lg:grid lg:grid-cols-3 lg:gap-7">
            <div
              className="pointer-events-none absolute left-[16.666%] right-[16.666%] top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-orange-500 opacity-35"
              aria-hidden="true"
            />
            {implementationSteps.map((item, idx) => {
              const stepStyle = {
                cyan: "bg-cyan-600 text-white ring-cyan-100",
                blue: "bg-blue-700 text-white ring-blue-100",
                orange: "bg-orange-500 text-white ring-orange-100",
              }[item.accent || "blue"];

              return (
                <div key={item.step} className="relative flex items-center justify-center">
                  <div className={`relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-black tracking-wider shadow-md ring-4 ${stepStyle}`}>
                    <span>{item.step}</span>
                    <span className="text-[11px] font-bold opacity-90">
                      {item.phase?.split("•")[1]?.trim()}
                    </span>
                  </div>

                  {idx < implementationSteps.length - 1 && (
                    <div
                      className="pointer-events-none absolute -right-6 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-blue-700 shadow-xs"
                      aria-hidden="true"
                    >
                      <ChevronRight size={14} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 3-Column Light Timeline Cards */}
          <div className="grid gap-6 lg:grid-cols-3 lg:gap-7">
            {implementationSteps.map((item) => {
              const Icon = item.icon;
              const tone = {
                cyan: {
                  bar: "from-cyan-500 to-teal-400",
                  icon: "bg-cyan-50 text-cyan-700 ring-cyan-200 group-hover:bg-cyan-600 group-hover:text-white",
                  badge: "border-cyan-200 bg-cyan-50 text-cyan-800",
                  outcome: "bg-cyan-50/70 border-cyan-200/70 text-cyan-900",
                  dot: "bg-cyan-500",
                  cardBorder: "hover:border-cyan-300",
                },
                blue: {
                  bar: "from-blue-600 to-indigo-500",
                  icon: "bg-blue-50 text-blue-700 ring-blue-200 group-hover:bg-blue-700 group-hover:text-white",
                  badge: "border-blue-200 bg-blue-50 text-blue-800",
                  outcome: "bg-blue-50/70 border-blue-200/70 text-blue-950",
                  dot: "bg-blue-600",
                  cardBorder: "hover:border-blue-300",
                },
                orange: {
                  bar: "from-orange-500 to-amber-400",
                  icon: "bg-orange-50 text-orange-600 ring-orange-200 group-hover:bg-orange-500 group-hover:text-white",
                  badge: "border-orange-200 bg-orange-50 text-orange-800",
                  outcome: "bg-orange-50/70 border-orange-200/70 text-orange-950",
                  dot: "bg-orange-500",
                  cardBorder: "hover:border-orange-300",
                },
              }[item.accent || "blue"];

              return (
                <article
                  key={item.step}
                  className={`group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 pt-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${tone.cardBorder}`}
                >
                  {/* Color-coded Top Accent Bar */}
                  <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${tone.bar}`} />

                  {/* Top Row: Icon Badge + Step Pill */}
                  <div className="flex items-center justify-between gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 transition duration-300 ${tone.icon}`}>
                      <Icon size={22} />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`rounded-full border px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider lg:hidden ${tone.badge}`}>
                        {item.phase}
                      </span>
                      <span className="font-mono text-3xl font-black tracking-tight text-slate-200 transition group-hover:text-slate-300">
                        {item.step}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-xl font-black text-blue-950">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>

                  {/* Customer Outcome Callout */}
                  {item.outcome && (
                    <div className={`mt-5 flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-extrabold ${tone.outcome}`}>
                      <span className={`h-2 w-2 shrink-0 rounded-full ${tone.dot}`} />
                      <span>{item.outcome}</span>
                    </div>
                  )}

                  {/* Clean Capability Chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 6 — FLAGSHIP ECOSYSTEM SPOTLIGHT (TEST RIG + DIGIQA)
      ══════════════════════════════════════ */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-slate-50 via-white to-blue-50/70 soft-grid border-b border-slate-200/60">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left Column: Text & Features (HIGH CONTRAST LIGHT THEME) */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-cyan-800 shadow-sm">
                <Cpu size={14} className="text-cyan-700" />
                SARAL Automated Testing
              </span>

              <h2 className="mt-5 text-3xl font-black tracking-tight text-[#04264c] sm:text-4xl xl:text-[2.75rem] leading-[1.12]">
                Home Appliance Testing <br className="hidden sm:block" />
                <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  &amp; Safety Inspection Panel
                </span>
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700 font-medium">
                Automate end-of-line safety and performance testing for washing machines, refrigerators, air conditioners, coolers, ceiling fans, and kitchen appliances — with automatic fault locking, BIS PDF reports, and WhatsApp alerts.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                {[
                  "Automatic Safety Checks",
                  "Earth & Insulation Validation",
                  "Automatic Label Printing",
                  "WhatsApp Failure Alerts",
                  "Live Test Measurements",
                  "Ready Audit Certificates",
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
                  Explore Test Panel &amp; Simulator <ArrowRight size={16} />
                </Link>
                <Link
                  to="/contact?type=demo"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-extrabold text-slate-800 shadow-sm transition hover:bg-slate-50"
                >
                  Book Demo <ChevronRight size={16} />
                </Link>
              </div>
            </div>

            {/* Right Column: Complete SARAL Panel + Connected Appliance Under Test */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-[#021329] via-[#042144] to-[#02152b] p-5 sm:p-6 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-500/20 pb-3.5 mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-300">
                    SARAL TEST PANEL • DEVICE UNDER TEST
                  </span>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-black text-emerald-400 border border-emerald-500/30">
                  PASS LOCKED
                </span>
              </div>

              {/* Full Widescreen Connected Device Testing Scene */}
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#02152b] shadow-lg">
                <img
                  src={saralTestSceneImg}
                  alt="Washing machine home appliance undergoing automated electrical safety and end-of-line performance testing connected to the SARAL Test Panel"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Final Status + 3 Verified Check Metrics */}
              <div className="mt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5">
                  <span className="text-xs font-bold text-blue-100">
                    All automatic safety &amp; load checks passed — saved to serial number
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-black text-slate-950 shrink-0">
                    <CheckCircle2 size={11} /> PASSED
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs font-mono">
                  <div className="rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-2.5 text-center">
                    <p className="text-[10px] font-sans font-bold text-slate-400">High-Voltage Safety</p>
                    <p className="mt-0.5 text-sm font-black text-cyan-400">PASS</p>
                  </div>

                  <div className="rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-2.5 text-center">
                    <p className="text-[10px] font-sans font-bold text-slate-400">Earth Continuity</p>
                    <p className="mt-0.5 text-sm font-black text-emerald-400">0.042 Ω</p>
                  </div>

                  <div className="rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-2.5 text-center">
                    <p className="text-[10px] font-sans font-bold text-slate-400">Insulation Check</p>
                    <p className="mt-0.5 text-sm font-black text-amber-400">540 MΩ</p>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-center text-[10.5px] font-bold text-blue-200">
                  Scan Serial → Connect Device → Auto Test → Save Record → Print Label
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 text-center">
                <Link
                  to="/test-rig"
                  className="inline-flex items-center gap-1.5 text-xs font-black text-cyan-400 hover:text-cyan-300 transition"
                >
                  Open Interactive Test Panel Simulator <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Companion Flagship Strip: DigiQA & Label Traceability */}
          <div className="mt-12 rounded-3xl border border-blue-200/80 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-blue-700 border border-blue-200">
                    <ClipboardCheck size={13} /> Flagship Software • DigiQA
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-orange-700 border border-orange-200">
                    <QrCode size={13} /> Auto Label &amp; Product Tracking
                  </span>
                </div>
                <h3 className="mt-3 text-xl sm:text-2xl font-black text-[#04264c]">
                  Combine Automated Testing with DigiQA Paperless Tracking &amp; Labels
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Every test result saves directly against the product serial number — so only verified PASS items get QR or rating-plate labels printed automatically, and you can look up any unit’s full check history in seconds.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/digiqa"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#04264c] px-5 py-3 text-sm font-black text-white shadow-md transition hover:bg-blue-900"
                >
                  Explore DigiQA Suite <ArrowRight size={15} />
                </Link>
                <Link
                  to="/solutions#label-printing"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-extrabold text-slate-800 transition hover:bg-white"
                >
                  Label Automation
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 7 — INDUSTRY USE CASES
      ══════════════════════════════════════ */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-white via-slate-50 to-blue-50/50 soft-grid">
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
              { id: "all", label: "All Solutions & Industries" },
              { id: "oee", label: "Downtime & Efficiency" },
              { id: "ems", label: "Energy Savings" },
              { id: "qms", label: "Paperless Quality" },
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
                if (activeIndustryFilter === "oee") return ind.industry.includes("Efficiency") || ind.industry.includes("OEE");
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
          § 8 — PROVEN SHOP-FLOOR IMPACT (CASE STUDY SNAPSHOTS)
      ══════════════════════════════════════ */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-200/70">
        <Container>
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-emerald-700">
                Proven Deployments
              </span>
              <h2 className="mt-3.5 text-3xl font-black tracking-tight text-[#04264c] sm:text-4xl">
                Real Shop-Floor Workflows{" "}
                <span className="text-orange-600">Delivered at Scale</span>
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-slate-600">
                See how manufacturers replace scattered spreadsheets and manual logs with connected testing, traceability and reporting.
              </p>
            </div>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 rounded-xl bg-[#04264c] px-5 py-2.5 text-xs font-black text-white shadow-sm transition hover:bg-blue-900"
            >
              View All Case Studies <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {caseStudies.map((cs) => (
              <article
                key={cs.tag}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/70 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-xl"
              >
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021329]/90 via-[#021329]/30 to-transparent" />
                  <div className="absolute left-4 top-3 flex items-center gap-2">
                    <span className="rounded-full bg-orange-500 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                      {cs.tag}
                    </span>
                    <span className="rounded-full border border-white/20 bg-slate-950/70 px-2.5 py-0.5 text-[10px] font-bold text-cyan-200 backdrop-blur-sm">
                      {cs.industry}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-base font-black leading-snug text-blue-950 group-hover:text-orange-600 transition">
                    {cs.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-5 text-slate-600">
                    {cs.summary}
                  </p>

                  <div className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-3.5 flex-1">
                    {cs.outcomes.slice(0, 3).map((outcome) => (
                      <div key={outcome} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                        <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                        <span>{outcome}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-3 border-t border-slate-200/70">
                    {cs.modules.slice(0, 4).map((m) => (
                      <span
                        key={m}
                        className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-700"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 9 — WHY APLOS LOGIX + SECURITY STRIP
      ══════════════════════════════════════ */}
      <section className="relative overflow-hidden py-16 lg:py-20 bg-gradient-to-b from-slate-50 via-white to-blue-50/60 soft-grid">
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

          {/* Integrated Compact Enterprise Security & Compliance Strip */}
          <div className="mt-14 rounded-3xl bg-[#04264c] p-6 sm:p-8 aplos-grid shadow-xl border border-blue-900/60">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-orange-500/20 text-orange-400">
                  <Shield size={16} />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-orange-400">
                    Reliability &amp; Data Safety
                  </p>
                  <h3 className="text-lg font-black text-white">
                    Safe, Reliable &amp; Built for Daily Factory Shifts
                  </h3>
                </div>
              </div>
              <Link
                to="/technology"
                className="text-xs font-bold text-cyan-300 hover:text-cyan-200 transition"
              >
                See How Our System Protects Data →
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {securityPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="glass-card rounded-2xl p-5 transition hover:bg-white/10"
                  >
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/15">
                      <Icon size={18} className="text-orange-400" />
                    </div>
                    <h4 className="text-sm font-black text-white">{pillar.title}</h4>
                    <p className="mt-1.5 text-xs leading-5 text-blue-200">{pillar.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 10 — INTEGRATIONS & CUSTOMER STORIES
      ══════════════════════════════════════ */}
      <section className="border-y border-slate-100 py-14 bg-white">
        <Container>
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-slate-100 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-600">
              Works Together
            </span>
            <h2 className="mt-4 text-3xl font-black text-blue-950">
              Connects Smoothly With Your Existing Factory Setup
            </h2>
            <p className="mt-3 text-slate-600">
              Works alongside the machines, testers, label printers, energy meters, and business software you already use.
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

      <section className="py-16 lg:py-20 bg-slate-50">
        <Container>
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-blue-700">
              Customer Stories
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-blue-950 sm:text-4xl">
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
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 11 — FREQUENTLY ASKED QUESTIONS
      ══════════════════════════════════════ */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-200/70">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-100 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-slate-700">
                Common Questions
              </span>
              <h2 className="mt-3.5 text-3xl font-black tracking-tight text-[#04264c] sm:text-4xl">
                Before You Book a Demo
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                Quick answers on PLC compatibility, edge reliability, deployment options and hardware integration.
              </p>
            </div>

            <div className="space-y-3">
              {homeFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-blue-300 bg-blue-50/40 shadow-sm"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm sm:text-base font-black text-blue-950">
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-blue-700 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm leading-6 text-slate-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════
          § 12 — CTA (existing component)
      ══════════════════════════════════════ */}
      <CTASection />
    </main>
  );
}

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "./Container";
import { homeHero } from "../../content/home";
import saralPanelImg from "../../assets/image/panel.webp";
import prodDashboardImg from "../../assets/image/production_dashboard.webp";
import modQualityImg from "../../assets/image/mod_quality.webp";
import modOeeImg from "../../assets/image/mod_oee.webp";
import iiotBannerImg from "../../assets/image/iiot_banner.webp";

const HERO_SLIDES = [
  {
    id: "iiot-platform",
    eyebrow: "DigiQA • EMS • QMS • IIoT Platform",
    titleTop: "Industrial Automation",
    titleHighlight: "& Factory Intelligence",
    description:
      "Connect machines, test stations, operators and production data into one intelligent platform for quality, OEE, downtime, traceability and automated reporting.",
    primaryCta: { label: "Explore Platform", to: "/solutions" },
    secondaryCta: { label: "Book a Demo", to: "/contact" },
    pills: ["EMS & QMS", "OEE & Downtime", "Automatic Label Printing", "Live Data & Reports"],
    thumbTitle: "Factory IIoT",
    thumbTag: "01 • Platform",
    video: homeHero.factoryVideo,
    image: homeHero.factoryImageMobile,
    metricLabel: "OEE Live",
    metricValue: "92.4%",
    metricSub: "128 / 134 machines active",
  },
  {
    id: "test-rig",
    eyebrow: "End-of-Line Test Automation",
    titleTop: "IIoT Smart Test Rig",
    titleHighlight: "& Safety Inspection Bench",
    description:
      "Automate HV withstand (5kV), earth bond resistance, insulation resistance, leakage current, RPM and full-load performance testing with sub-second pass gating and BIS PDFs.",
    primaryCta: { label: "Launch Test Rig", to: "/test-rig" },
    secondaryCta: { label: "Request Live Demo", to: "/contact?type=demo" },
    pills: ["5kV HV Withstand", "Earth Bond 30A", "BIS PDF Reports", "WhatsApp Defect Alerts"],
    thumbTitle: "SARAL Test Panel",
    thumbTag: "02 • Testing",
    thumbImage: saralPanelImg,
    thumbContain: true,
    image: iiotBannerImg,
    metricLabel: "Pass Gating",
    metricValue: "0.15s",
    metricSub: "IS 302-1 / IEC 60335",
  },
  {
    id: "digiqa",
    eyebrow: "Digital Quality & Traceability",
    titleTop: "DigiQA Quality Gates",
    titleHighlight: "& Serial Genealogy",
    description:
      "Enforce Poka-Yoke station inspections, parent-child component traceability, automatic QR & rating plate label printing, and instant defect Pareto analytics.",
    primaryCta: { label: "Explore DigiQA", to: "/digiqa" },
    secondaryCta: { label: "View Case Studies", to: "/case-studies" },
    pills: ["Serial Search", "Parent-Child Tree", "QR / MRP Labels", "Audit-Ready CAPA"],
    thumbTitle: "DigiQA Suite",
    thumbTag: "03 • Quality",
    thumbImage: modQualityImg,
    image: modQualityImg,
    metricLabel: "Traceability",
    metricValue: "100%",
    metricSub: "Zero manual QA logs",
  },
  {
    id: "oee-ems",
    eyebrow: "OEE • Energy EMS • ANDON TV",
    titleTop: "Real-Time OEE, EMS",
    titleHighlight: "& ANDON Escalation",
    description:
      "Track Availability, Performance, downtime root causes, multi-meter kWh energy trends, and broadcast live KPIs across factory floor ANDON TVs and WhatsApp alerts.",
    primaryCta: { label: "Explore OEE & EMS", to: "/solutions#oee" },
    secondaryCta: { label: "Factory Assessment", to: "/contact?type=assessment" },
    pills: ["Live OEE Engine", "EMS Power Telemetry", "ANDON TV Displays", "Shift PDF/Excel"],
    thumbTitle: "OEE & ANDON",
    thumbTag: "04 • Telemetry",
    thumbImage: prodDashboardImg,
    image: modOeeImg,
    metricLabel: "System Uptime",
    metricValue: "99.8%",
    metricSub: "200+ factory installations",
  },
];

const SLIDE_DURATION_MS = 6000;

export default function HeroMagicSlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(nextSlide, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide, activeIdx]);

  const activeSlide = HERO_SLIDES[activeIdx];

  return (
    <div
      className="relative overflow-hidden bg-[#031830]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top Cyan Autoplay Progress Bar */}
      <div className="absolute top-0 left-0 right-0 z-30 h-[3px] bg-white/10">
        {!isPaused && (
          <div
            key={activeIdx}
            className="h-full bg-gradient-to-r from-cyan-400 via-sky-300 to-teal-300 shadow-[0_0_12px_#22d3ee] magic-progress-bar"
          />
        )}
      </div>

      {/* Background Slides Layer (High-visibility Magic Zoom + Crossfade) */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-1000 ease-out ${
                isActive ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
              }`}
            >
              {slide.video ? (
                <>
                  <video
                    src={slide.video}
                    poster={slide.image}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="hidden md:block h-full w-full object-cover opacity-90 brightness-[0.82] contrast-[1.05]"
                  />
                  <img
                    src={slide.image}
                    alt={slide.titleTop}
                    className="block md:hidden h-full w-full object-cover opacity-85 brightness-[0.8]"
                  />
                </>
              ) : (
                <img
                  src={slide.image}
                  alt={slide.titleTop}
                  className="h-full w-full object-cover opacity-85 brightness-[0.82] contrast-[1.06]"
                />
              )}
            </div>
          );
        })}

        {/* Balanced Directional Gradient: Keeps Left Text Crisp While Letting Right Bg Image Shine */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#02152b]/95 via-[#031f3f]/72 lg:via-[#031f3f]/50 to-[#04264c]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#02152b]/90 via-transparent to-[#02152b]/30" />
        <div className="absolute inset-0 aplos-grid opacity-30" />
        <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      </div>

      {/* Main Content + Magic Thumbnail Stack */}
      <Container className="relative z-10 pt-6 pb-5 sm:pt-8 sm:pb-6 lg:pt-10 lg:pb-6 xl:pt-11 xl:pb-6">
        <div className="grid gap-6 lg:min-h-[385px] xl:min-h-[415px] lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          {/* LEFT: Animated Slide Content */}
          <div key={activeSlide.id} className="flex flex-col justify-center gap-3 sm:gap-3.5 lg:self-center lg:pb-3">
            <span
              className="magic-reveal inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/50 bg-[#02152b]/70 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.2)] backdrop-blur-md"
              style={{ animationDelay: "0ms" }}
            >
              <Sparkles size={12} className="text-cyan-300" />
              {activeSlide.eyebrow}
            </span>

            <h1
              className="magic-reveal text-3xl font-black leading-[1.06] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(2,19,41,0.75)] sm:text-4xl lg:text-[2.65rem] xl:text-[3.25rem]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="block">{activeSlide.titleTop}</span>
              <span className="block bg-gradient-to-r from-cyan-300 via-sky-200 to-teal-200 bg-clip-text text-transparent">
                {activeSlide.titleHighlight}
              </span>
            </h1>

            <p
              className="magic-reveal max-w-xl 2xl:max-w-2xl text-[13px] leading-5 text-slate-100/95 drop-shadow-[0_1px_8px_rgba(2,19,41,0.8)] sm:text-sm sm:leading-6"
              style={{ animationDelay: "180ms" }}
            >
              {activeSlide.description}
            </p>

            {/* Cyan + Glass CTAs */}
            <div
              className="magic-reveal flex flex-wrap items-center gap-3 pt-1"
              style={{ animationDelay: "260ms" }}
            >
              <Link
                to={activeSlide.primaryCta.to}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-2.5 text-xs sm:text-sm font-black text-slate-950 shadow-[0_0_26px_rgba(34,211,238,0.45)] transition hover:from-cyan-300 hover:to-sky-300 hover:shadow-[0_0_34px_rgba(34,211,238,0.65)]"
              >
                {activeSlide.primaryCta.label} <ArrowRight size={15} />
              </Link>
              <Link
                to={activeSlide.secondaryCta.to}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-[#02152b]/65 px-5 py-2.5 text-xs sm:text-sm font-bold text-white backdrop-blur-md transition hover:border-cyan-300 hover:bg-cyan-400/20"
              >
                {activeSlide.secondaryCta.label} <ChevronRight size={15} />
              </Link>
            </div>

            {/* Service Capability Pills */}
            <div
              className="magic-reveal flex flex-wrap gap-1.5 pt-1"
              style={{ animationDelay: "340ms" }}
            >
              {activeSlide.pills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 bg-[#02152b]/65 px-2.5 py-0.5 text-[10.5px] font-semibold text-cyan-100 backdrop-blur-md"
                >
                  <Check size={10} className="text-cyan-300 shrink-0" />
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT: Live Telemetry Pod + Magic Slider Thumbnails & Controls */}
          <div className="flex flex-col items-stretch lg:items-end justify-end lg:self-end gap-3 lg:pt-12">
            {/* Active Slide Live Telemetry Pill */}
            <div
              key={`${activeSlide.id}-metric`}
              className="magic-reveal hidden sm:flex items-center justify-between gap-4 rounded-2xl border border-cyan-400/40 bg-[#02152b]/80 px-4 py-2.5 backdrop-blur-xl shadow-[0_8px_32px_rgba(6,182,212,0.22)] lg:w-fit"
            >
              <div>
                <p className="flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-widest text-cyan-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
                  {activeSlide.metricLabel}
                </p>
                <p className="text-xs font-semibold text-slate-200">{activeSlide.metricSub}</p>
              </div>
              <p className="text-2xl font-black text-cyan-300 font-mono">{activeSlide.metricValue}</p>
            </div>

            {/* Magic Slider Thumbnail Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 w-full lg:max-w-[490px] 2xl:max-w-[560px]">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`group relative h-20 sm:h-[104px] overflow-hidden rounded-xl border text-left transition-all duration-300 ${
                      isActive
                        ? "border-cyan-400 ring-2 ring-cyan-400/50 shadow-[0_0_24px_rgba(34,211,238,0.5)] -translate-y-0.5 sm:-translate-y-1"
                        : "border-white/30 bg-[#041d38] opacity-85 hover:opacity-100 hover:border-cyan-300"
                    }`}
                  >
                    <img
                      src={slide.thumbImage || slide.image}
                      alt={slide.thumbTitle}
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                        slide.thumbContain ? "object-contain bg-slate-100 p-1.5" : "object-cover"
                      }`}
                    />
                    <div
                      className={`absolute inset-0 ${
                        isActive
                          ? "bg-gradient-to-t from-[#02152b]/95 via-[#02152b]/30 to-transparent"
                          : "bg-gradient-to-t from-[#02152b]/95 via-[#02152b]/40 to-transparent"
                      }`}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2">
                      <span className="block text-[9px] font-extrabold uppercase tracking-wider text-cyan-300 leading-tight">
                        {slide.thumbTag}
                      </span>
                      <span className="block text-[11px] font-black text-white leading-tight">
                        {slide.thumbTitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Prev / Next Arrows + Slide Indicator */}
            <div className="flex items-center justify-between lg:justify-end gap-3 w-full">
              <span className="rounded-full border border-white/15 bg-[#02152b]/75 px-3 py-1 text-[11px] font-mono font-bold text-cyan-300 backdrop-blur">
                0{activeIdx + 1} / 0{HERO_SLIDES.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous hero slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/60 bg-[#02152b]/75 text-cyan-300 backdrop-blur transition hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_16px_rgba(34,211,238,0.65)]"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next hero slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/60 bg-[#02152b]/75 text-cyan-300 backdrop-blur transition hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_16px_rgba(34,211,238,0.65)]"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

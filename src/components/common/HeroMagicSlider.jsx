import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "./Container";
import { homeHero } from "../../content/home";
import saralHeroImg from "../../assets/image/saral_test_rig_hero.webp";
import saralCardImg from "../../assets/image/saral_test_rig_card.webp";
import oeeHeroImg from "../../assets/image/oee_hero_bg.webp";
import oeeCardImg from "../../assets/image/oee_card_preview.webp";
import prodCardImg from "../../assets/image/prod_card_preview.webp";
import modEnergyImg from "../../assets/image/energy_card_preview.webp";
import modQualityImg from "../../assets/image/digiqa_card_preview.webp";
import modMaintImg from "../../assets/image/maint_card_preview.webp";

const HERO_SLIDES = [
  {
    id: "iiot-platform",
    eyebrow: "Home Appliance Testing • DigiQA • Factory Automation",
    titleTop: "Home Appliance Testing",
    titleHighlight: "& Factory Automation",
    description:
      "Built for home appliance and white goods manufacturing — automate electrical safety checks, monitor live assembly lines, trace every unit by serial number, and eliminate manual paperwork.",
    primaryCta: { label: "Explore Solutions", to: "/solutions" },
    secondaryCta: { label: "Book a Demo", to: "/contact?type=demo" },
    pills: ["Appliance EOL Testing", "Live Production Tracking", "Automatic Label Printing", "Paperless Reports"],
    thumbTitle: "Factory Overview",
    thumbTag: "01 • Overview",
    video: homeHero.factoryVideo,
    image: homeHero.factoryImageMobile,
    metricLabel: "Line Efficiency",
    metricValue: "92.4%",
    metricSub: "128 / 134 machines active",
  },
  {
    id: "mes-execution",
    eyebrow: "Live Production Monitoring",
    titleTop: "Track Production Orders",
    titleHighlight: "& Output in Real Time",
    description:
      "Manage daily production targets, guide shop-floor operators step by step, track work progress across lines, and spot delays before they affect delivery.",
    primaryCta: { label: "View Production Control", to: "/solutions#solutions-grid" },
    secondaryCta: { label: "Book Live Demo", to: "/contact?type=demo" },
    pills: ["Daily Order Tracking", "Clear Operator Steps", "Live Line Output", "Progress Visibility"],
    thumbTitle: "Live Production",
    thumbTag: "02 • Output",
    thumbImage: prodCardImg,
    image: prodCardImg,
    metricLabel: "Target Met",
    metricValue: "98.2%",
    metricSub: "Real-time shift tracking",
  },
  {
    id: "test-rig",
    eyebrow: "SARAL Home Appliance Test Panel",
    titleTop: "Appliance Safety",
    titleHighlight: "& Performance Testing",
    description:
      "Automate end-of-line tests for washing machines, refrigerators, ACs, coolers, fans & kitchen appliances — lock faulty units automatically and generate BIS PDF reports.",
    primaryCta: { label: "Explore Test Panel", to: "/test-rig" },
    secondaryCta: { label: "Request Live Demo", to: "/contact?type=demo" },
    pills: ["Automatic Safety Tests", "PASS / FAIL Lock", "Ready BIS Reports", "WhatsApp Alerts"],
    thumbTitle: "SARAL Testing",
    thumbTag: "03 • Testing",
    thumbImage: saralCardImg,
    image: saralHeroImg,
    metricLabel: "Check Speed",
    metricValue: "0.15s",
    metricSub: "IS 302-1 / IEC 60335 ready",
  },
  {
    id: "oee-downtime",
    eyebrow: "Machine Downtime & Efficiency",
    titleTop: "Spot Machine Delays",
    titleHighlight: "& Cut Unplanned Stops",
    description:
      "See which machines are running, idle, or stopped at any moment. Record stoppage reasons automatically and boost factory productivity across every shift.",
    primaryCta: { label: "View Downtime Tracking", to: "/solutions#oee" },
    secondaryCta: { label: "Request Factory Study", to: "/contact?type=assessment" },
    pills: ["Live Machine Status", "Stoppage Reasons", "Productivity Score", "Shift Comparisons"],
    thumbTitle: "Downtime & OEE",
    thumbTag: "04 • Efficiency",
    thumbImage: oeeCardImg,
    image: oeeHeroImg,
    metricLabel: "Live Efficiency",
    metricValue: "78.6%",
    metricSub: "Uptime 85.4% • Speed 91.2%",
  },
  {
    id: "ems-energy",
    eyebrow: "Energy & Utility Monitoring",
    titleTop: "Track Factory Energy",
    titleHighlight: "& Lower Utility Costs",
    description:
      "Monitor electricity, water, and gas consumption across machines, compressors, and cooling systems in real time to spot waste and avoid high peak charges.",
    primaryCta: { label: "View Energy Tracking", to: "/solutions#ems" },
    secondaryCta: { label: "Request Energy Audit", to: "/contact?type=assessment" },
    pills: ["Machine Power Usage", "Peak Load Alerts", "Utility Meter Sync", "Automated Reports"],
    thumbTitle: "Energy Savings",
    thumbTag: "05 • Utilities",
    image: modEnergyImg,
    metricLabel: "Energy Saved",
    metricValue: "-18%",
    metricSub: "Live utility meter tracking",
  },
  {
    id: "digiqa",
    eyebrow: "DigiQA — Quality & Traceability",
    titleTop: "Paperless Quality",
    titleHighlight: "& Product Tracking",
    description:
      "Replace manual inspection sheets with digital checklists, track every product from assembly to dispatch by serial number, and print labels automatically.",
    primaryCta: { label: "Explore DigiQA", to: "/digiqa" },
    secondaryCta: { label: "View Case Studies", to: "/case-studies" },
    pills: ["Digital Checklists", "Serial Number Search", "Audit-Ready Logs", "Auto Label Printing"],
    thumbTitle: "DigiQA Quality",
    thumbTag: "06 • Quality",
    image: modQualityImg,
    metricLabel: "Traceability",
    metricValue: "100%",
    metricSub: "Zero manual paper logs",
  },
  {
    id: "cmms-maintenance",
    eyebrow: "Machine Maintenance Tracking",
    titleTop: "Planned Servicing",
    titleHighlight: "& Breakdown Alerts",
    description:
      "Schedule routine machine servicing on time, alert maintenance teams immediately on breakdowns, track repair tasks on mobile, and prevent sudden line stops.",
    primaryCta: { label: "View Maintenance Tools", to: "/solutions#maintenance" },
    secondaryCta: { label: "Book a Demo", to: "/contact?type=demo" },
    pills: ["Service Schedules", "Breakdown Alerts", "Repair Task Tracking", "Spare Parts Control"],
    thumbTitle: "Maintenance",
    thumbTag: "07 • Service",
    image: modMaintImg,
    metricLabel: "Faster Repairs",
    metricValue: "-40%",
    metricSub: "Quick breakdown response",
  },
];

const SLIDE_DURATION_MS = 6000;
const VISIBLE_THUMBS = 4;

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
  const maxWindowStart = Math.max(0, HERO_SLIDES.length - VISIBLE_THUMBS);
  const windowStart = Math.min(Math.max(0, activeIdx - 1), maxWindowStart);
  const visibleSlides = HERO_SLIDES.slice(windowStart, windowStart + VISIBLE_THUMBS).map((slide, offset) => ({
    slide,
    idx: windowStart + offset,
  }));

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

            {/* Magic Slider Thumbnail Cards (Always shows 4 cards in window) */}
            <div id="hero-thumb-strip" className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 w-full lg:max-w-[490px] 2xl:max-w-[560px]">
              {visibleSlides.map(({ slide, idx }) => {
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
                        slide.thumbContain ? "object-contain bg-white p-1" : "object-cover"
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

            {/* Prev / Next Arrows + Slide Dots + Slide Indicator */}
            <div className="flex items-center justify-between lg:justify-end gap-3 w-full">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}: ${s.thumbTitle}`}
                    aria-selected={idx === activeIdx}
                    onClick={() => setActiveIdx(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIdx
                        ? "w-5 bg-cyan-300 shadow-[0_0_8px_#22d3ee]"
                        : "w-1.5 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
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

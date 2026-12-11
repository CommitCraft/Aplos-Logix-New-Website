import { useId, useState } from "react";
import { Check, Pause, Play } from "lucide-react";

import {
  customerSection,
  customers,
  customerTrustPoints,
} from "../../content/customers";

import Container from "./Container";
import SectionHeading from "./SectionHeading";

/** Machined steel rotating pulley wheel with metallic spokes and grooved rim. */
function MechanicalPulley({ sizeClass = "h-14 w-14 sm:h-20 sm:w-20", label }) {
  const uid = useId().replace(/:/g, "");
  const rimGradId = `pulleySteelRim-${uid}`;
  const grooveGradId = `pulleyGroove-${uid}`;

  return (
    <div className={`relative ${sizeClass} shrink-0`} aria-label={label}>
      {/* Outer shadow */}
      <div className="absolute inset-0 rounded-full bg-slate-950/35 blur-[3px] translate-y-1" />

      {/* Rotating grooved steel sheave */}
      <svg
        viewBox="0 0 100 100"
        className="relative h-full w-full conveyor-anim conveyor-pulley-spin"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={rimGradId} cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="45%" stopColor="#94a3b8" />
            <stop offset="85%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </radialGradient>
          <linearGradient id={grooveGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* Outer flange */}
        <circle cx="50" cy="50" r="47" fill={`url(#${rimGradId})`} stroke="#0f172a" strokeWidth="2.5" />
        {/* Cable groove */}
        <circle cx="50" cy="50" r="40" fill="none" stroke={`url(#${grooveGradId})`} strokeWidth="5" />
        {/* Inner wheel web */}
        <circle cx="50" cy="50" r="34" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />

        {/* 6 machined spokes (give clear rotation feedback) */}
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 50 50)`}>
            <rect x="46.5" y="16" width="7" height="22" rx="2.5" fill="#94a3b8" />
            <circle cx="50" cy="24" r="2.2" fill="#0f172a" />
          </g>
        ))}

        {/* Center hub & hex shaft nut */}
        <circle cx="50" cy="50" r="15" fill={`url(#${rimGradId})`} stroke="#0f172a" strokeWidth="2" />
        <circle cx="50" cy="50" r="7" fill="#f97316" stroke="#0f172a" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="2.5" fill="#0f172a" />
      </svg>
    </div>
  );
}

/** Left-side industrial electric drive motor + gearbox assembly pulling the cable. */
function DriveMotorAssembly({ isPaused }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Drive Pulley Sheave (top groove meets cable centerline) */}
      <MechanicalPulley label="Left drive pulley" />

      {/* Drive Belt / Gearbox Housing connecting Pulley to Electric Motor */}
      <div className="relative -mt-2 flex flex-col items-center">
        {/* Vertical belt guard */}
        <div className="h-5 w-7 rounded-sm border border-slate-600 bg-gradient-to-r from-slate-800 via-slate-600 to-slate-800 shadow-md flex items-center justify-center">
          <span className="h-3 w-0.5 bg-orange-400/70 rounded-full" />
        </div>

        {/* Compact Ribbed Electric Motor Unit */}
        <div className="relative flex items-center gap-1.5 rounded-lg border border-slate-600 bg-gradient-to-b from-[#0b2a4d] via-[#04264c] to-[#021329] px-2 py-1.5 shadow-lg">
          {/* Rotating Cooling Fan / Shaft End */}
          <svg
            viewBox="0 0 36 36"
            className="h-6 w-6 shrink-0 conveyor-anim conveyor-motor-spin"
            aria-hidden="true"
          >
            <circle cx="18" cy="18" r="16" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
            <path d="M18 4 L21 15 L18 18 L15 15 Z" fill="#cbd5e1" />
            <path d="M32 18 L21 21 L18 18 L21 15 Z" fill="#94a3b8" />
            <path d="M18 32 L15 21 L18 18 L21 21 Z" fill="#cbd5e1" />
            <path d="M4 18 L15 15 L18 18 L15 21 Z" fill="#94a3b8" />
            <circle cx="18" cy="18" r="4" fill="#f97316" />
          </svg>

          {/* Motor Fin Housing + Status Indicator */}
          <div className="hidden sm:flex flex-col gap-0.5 pr-0.5">
            <div className="flex items-center gap-1">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isPaused ? "bg-amber-400" : "bg-emerald-400 animate-pulse"
                }`}
              />
              <span className="text-[8px] font-mono font-bold tracking-wider text-cyan-300 uppercase">
                {isPaused ? "HOLD" : "DRIVE"}
              </span>
            </div>
            <div className="space-y-0.5">
              <span className="block h-[2px] w-9 bg-slate-400/50 rounded" />
              <span className="block h-[2px] w-9 bg-slate-400/50 rounded" />
              <span className="block h-[2px] w-9 bg-slate-400/50 rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Right-side idler pulley + spring take-up tensioner assembly. */
function TensionPulleyAssembly() {
  return (
    <div className="relative flex flex-col items-center">
      <MechanicalPulley label="Right tensioner pulley" />

      {/* Mechanical Take-Up Tension Bracket */}
      <div className="relative -mt-2 flex flex-col items-center">
        <div className="h-4 w-5 border-x border-slate-500 bg-gradient-to-r from-slate-700 via-slate-500 to-slate-700" />
        <div className="flex items-center gap-1 rounded-md border border-slate-600 bg-gradient-to-b from-slate-700 to-slate-900 px-2 py-1 shadow-md">
          <span className="h-2 w-2 rounded-full bg-slate-300 border border-slate-700" />
          <span className="hidden sm:inline text-[8px] font-mono font-bold tracking-wider text-slate-200 uppercase">
            TENSION
          </span>
          <span className="h-2 w-2 rounded-full bg-slate-300 border border-slate-700" />
        </div>
      </div>
    </div>
  );
}

function TrustPointsGrid({ className = "mt-10" }) {
  return (
    <div className={`${className} rounded-3xl border border-blue-100 bg-white p-6 shadow-sm lg:p-8`}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {customerTrustPoints.map((item) => (
          <div
            key={item}
            className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-3"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs">
              <Check size={16} strokeWidth={3} />
            </span>
            <span className="text-xs font-bold leading-snug text-slate-800">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CustomerShowcase({ compact = false, variant = "default" }) {
  const [isPaused, setIsPaused] = useState(false);

  if (variant === "trust-only") {
    return <TrustPointsGrid className="mt-12" />;
  }

  const isHero = variant === "hero";

  return (
    <section
      className={
        isHero
          ? "relative z-10 overflow-hidden border-t border-cyan-400/20 bg-[#021329]/95 py-3 lg:py-3.5"
          : `relative overflow-hidden ${
              compact ? "py-12" : "bg-slate-50 py-16 lg:py-24 border-y border-slate-200"
            }`
      }
    >
      {/* Decorative ambient background */}
      {!compact && !isHero && (
        <>
          <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
          <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-100/40 blur-3xl" />
        </>
      )}

      <Container>
        <div className="relative">
          {/* Section Heading */}
          {isHero ? (
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-cyan-300">
                  {customerSection.eyebrow}
                </span>
                <h2 className="text-sm sm:text-base font-black tracking-tight text-white">
                  {customerSection.title}{" "}
                  <span className="text-orange-400">{customerSection.highlight}</span>
                </h2>
              </div>
              <span className="hidden md:inline text-[11px] font-semibold text-slate-300/85">
                Proven across appliances, EV, automotive &amp; discrete factories
              </span>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl text-center">
              <SectionHeading
                eyebrow={customerSection.eyebrow}
                title={customerSection.title}
                highlight={customerSection.highlight}
                description={customerSection.description}
                center
              />
            </div>
          )}

          {/* ══════════════════════════════════════
              § 1 — INDUSTRIAL WIRE-PULLING CONVEYOR SYSTEM
          ══════════════════════════════════════ */}
          <div
            className={`conveyor-stage relative overflow-hidden bg-gradient-to-b from-slate-200/80 via-slate-50 to-slate-200/70 shadow-xl ${
              isHero
                ? "mt-1.5 rounded-2xl border border-cyan-400/35"
                : "mt-10 rounded-3xl border-2 border-slate-300/90"
            }`}
            data-paused={isPaused ? "true" : "false"}
            aria-label="Our Valued Customers industrial wire-pulling conveyor"
          >
            {/* Top Structural Steel I-Beam Gantry Header */}
            <div className="relative z-30 flex items-center justify-between border-b-2 border-slate-700 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 px-4 py-2 text-white shadow-md">
              <div className="flex items-center gap-2.5">
                <span className="hidden sm:inline-block h-2.5 w-2.5 rounded-full border border-slate-500 bg-slate-400 shadow-inner" />
                <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-300">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isPaused ? "bg-amber-400" : "bg-emerald-400 animate-pulse"
                    }`}
                  />
                  {isPaused ? "CONVEYOR HOLD" : "WIRE DRIVE • R→L ACTIVE"}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden md:inline text-[10px] font-mono text-slate-300">
                  {customers.length} VALUED PARTNERS • HOVER TO INSPECT
                </span>
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-600 bg-slate-800/90 px-3 py-1 text-[10px] font-bold text-slate-100 transition hover:border-orange-400 hover:text-orange-300"
                >
                  {isPaused ? (
                    <>
                      <Play size={11} className="text-emerald-400" />
                      <span>Resume Line</span>
                    </>
                  ) : (
                    <>
                      <Pause size={11} className="text-orange-400" />
                      <span>Pause Line</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Mechanical Conveyor Bay */}
            <div
              className={`relative select-none ${
                isHero ? "min-h-[212px] sm:min-h-[232px]" : "min-h-[250px] sm:min-h-[280px]"
              }`}
            >
              {/* Subtle Industrial Wall Grid Texture */}
              <div
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />

              {/* Upper Guide Rail / Return Cable Track */}
              <div className="pointer-events-none absolute left-9 right-9 sm:left-14 sm:right-14 top-[16px] z-10 h-[2px] bg-gradient-to-r from-slate-500 via-slate-400 to-slate-500 opacity-75" />

              {/* PRIMARY MOVING BRAIDED STEEL WIRE CABLE (Pulling R -> L) */}
              <div className="pointer-events-none absolute left-9 right-9 sm:left-14 sm:right-14 top-[46px] z-10 overflow-hidden">
                {/* Cable Drop Shadow */}
                <div className="absolute inset-x-0 top-[7px] h-[3px] rounded-full bg-slate-900/20 blur-[1.5px]" />
                {/* Taut Steel Cable Body with Moving Helical Braid */}
                <div className="relative h-[6px] w-full overflow-hidden rounded-full border-y border-slate-700/80 bg-slate-500 shadow-sm">
                  <div className="h-full w-[calc(100%+192px)] conveyor-anim conveyor-cable-strand" />
                  {/* Top metallic specular highlight */}
                  <div className="absolute inset-x-0 top-0 h-[1.5px] bg-white/60" />
                </div>
              </div>

              {/* LEFT SIDE: MOTOR & DRIVE PULLEY STANCHION BAY */}
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-30 flex w-[68px] sm:w-[98px] items-start justify-center border-r border-slate-300/90 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-100/95 px-1 pt-[43px] sm:pt-[41px] shadow-[6px_0_16px_-6px_rgba(15,23,42,0.18)]">
                <DriveMotorAssembly isPaused={isPaused} />
              </div>

              {/* RIGHT SIDE: IDLER PULLEY & TENSIONER STANCHION BAY */}
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-30 flex w-[68px] sm:w-[98px] items-start justify-center border-l border-slate-300/90 bg-gradient-to-l from-slate-200 via-slate-100 to-slate-100/95 px-1 pt-[43px] sm:pt-[41px] shadow-[-6px_0_16px_-6px_rgba(15,23,42,0.18)]">
                <TensionPulleyAssembly />
              </div>

              {/* MOVING CUSTOMER LOGO CARRIERS SUSPENDED FROM CABLE */}
              <div
                className={`conveyor-viewport relative z-20 mx-[68px] sm:mx-[98px] overflow-hidden pt-[39px] ${
                  isHero ? "pb-4" : "pb-7"
                }`}
              >
                <div className="conveyor-track conveyor-anim flex items-start">
                  {[...customers, ...customers].map((customer, idx) => {
                    const isDuplicate = idx >= customers.length;
                    const swayDelay = `${((idx % 5) * -0.7).toFixed(1)}s`;

                    return (
                      <div
                        key={`${customer.name}-${idx}`}
                        className={`group relative flex shrink-0 flex-col items-center pr-4 sm:pr-6 ${
                          isDuplicate ? "conveyor-duplicate" : ""
                        }`}
                      >
                        {/* Metallic Trolley Clamp Riding on the Steel Cable */}
                        <div className="relative z-20 flex flex-col items-center">
                          {/* Clamp Saddle */}
                          <div className="relative flex h-5 w-11 items-center justify-between rounded-md border border-slate-700 bg-gradient-to-b from-slate-300 via-slate-400 to-slate-600 px-1.5 shadow-md">
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-900 ring-1 ring-white/40" />
                            <span className="h-2.5 w-2.5 rounded-full border border-slate-800 bg-orange-500 shadow-inner" />
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-900 ring-1 ring-white/40" />
                          </div>

                          {/* Clevis Bracket & Swivel Hook Assembly */}
                          <div
                            className="conveyor-anim conveyor-hanger-sway flex flex-col items-center"
                            style={{ animationDelay: swayDelay }}
                          >
                            {/* Vertical Steel Hanger Rod */}
                            <div className="h-4 w-1.5 bg-gradient-to-r from-slate-600 via-slate-200 to-slate-700 shadow-xs" />

                            {/* Metallic Shackle Ring / Hook */}
                            <div className="-mt-0.5 h-3.5 w-3.5 rounded-full border-[3px] border-slate-600 bg-slate-100 shadow-sm ring-1 ring-white/60" />

                            {/* Suspended Customer Logo Plaque */}
                            <div
                              className={`-mt-1.5 w-36 sm:w-44 md:w-48 rounded-2xl border border-slate-300/90 bg-white shadow-[0_14px_26px_-8px_rgba(15,23,42,0.2)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-[1.04] group-hover:border-orange-400 group-hover:shadow-[0_22px_38px_-10px_rgba(249,115,22,0.28)] ${
                                isHero ? "p-2.5 sm:p-3" : "p-3 sm:p-3.5"
                              }`}
                            >
                              {/* Top mounting grommet */}
                              <div className="mx-auto mb-1.5 h-2 w-2 rounded-full border border-slate-400 bg-slate-200" />

                              {/* Original Brand Logo Container (Preserves original colors & aspect ratio) */}
                              <div
                                className={`flex w-full items-center justify-center rounded-xl bg-white px-2 ${
                                  isHero ? "h-10 sm:h-11" : "h-12 sm:h-14"
                                }`}
                              >
                                <img
                                  src={customer.logo}
                                  alt={`${customer.name} logo`}
                                  loading="eager"
                                  decoding="async"
                                  className={`w-full max-w-[130px] object-contain transition-transform duration-300 group-hover:scale-105 ${
                                    isHero ? "max-h-9 sm:max-h-10" : "max-h-11 sm:max-h-12"
                                  }`}
                                />
                              </div>

                              {/* Industrial Nameplate */}
                              <div className="mt-2 border-t border-slate-100 pt-1 text-center">
                                <p className="truncate text-[10.5px] font-extrabold uppercase tracking-wider text-slate-700 transition-colors group-hover:text-orange-600">
                                  {customer.name}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Conveyor Floor Rail & Status Legend */}
            <div className="relative z-30 flex flex-wrap items-center justify-between gap-2 border-t border-slate-300 bg-slate-100/95 px-4 py-2 text-[11px] font-semibold text-slate-600">
              <span>{customers.length}+ active industrial &amp; manufacturing customers across India</span>
              <span className="font-mono text-[10px] text-slate-500">
                Hover anywhere on conveyor to pause mechanism
              </span>
            </div>
          </div>

          {/* ══════════════════════════════════════
              § 2 — CUSTOMER TRUST POINTS GRID
          ══════════════════════════════════════ */}
          {!isHero && <TrustPointsGrid />}
        </div>
      </Container>
    </section>
  );
}

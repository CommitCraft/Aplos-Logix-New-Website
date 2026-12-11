import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Grid,
  Layers,
  Printer,
  QrCode,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Table,
  X,
} from "lucide-react";

import { testAutomationData } from "../../content/testAutomationData";
import Container from "./Container";
import TestRigSimulatorBench from "./TestRigSimulatorBench";

export default function TestAutomationSection() {
  const {
    eyebrow,
    description,
    benefits,
    panelVisual,
    categories,
    tests,
    possibilities,
    process,
    cta,
  } = testAutomationData;

  /* ---------------------------------------------------------
     Comprehensive Coverage State (Category, Search, View Mode, Inspection Modal)
  --------------------------------------------------------- */
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "table"
  const [inspectTest, setInspectTest] = useState(null); // Active modal test item
  const [sliderVal, setSliderVal] = useState(0);

  /* ---------------------------------------------------------
     Endless Possibilities Feature Playground State
  --------------------------------------------------------- */
  const [activeFeatureWidget, setActiveFeatureWidget] = useState("whatsapp-alerts");
  const [waMessages, setWaMessages] = useState([
    {
      id: 1,
      sender: "IIoT Bot",
      time: "10:15 AM",
      text: "⚠️ CRITICAL ALERT: Test Bench #02 reported 3 consecutive HV Withstand failures on Model #AP-900.",
      type: "alert",
    },
    {
      id: 2,
      sender: "IIoT Bot",
      time: "10:15 AM",
      text: "📊 Batch Summary: 142 units passed | 3 failed (97.9% Yield). Auto BIS PDF attached.",
      type: "info",
    },
  ]);
  const [printedSn, setPrintedSn] = useState("SN-2026-98405");
  const [isPrinting, setIsPrinting] = useState(false);

  /* Process pipeline state */
  const [activeStep, setActiveStep] = useState(1);

  /* Close inspector modal on Escape key */
  useEffect(() => {
    if (!inspectTest) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setInspectTest(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspectTest]);

  /* Trigger Test WhatsApp Notification */
  const triggerWhatsAppAlert = () => {
    const timeStr = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    const randomNum = Math.floor(98410 + Math.random() * 800);
    const newMsg = {
      id: Date.now(),
      sender: "IIoT Bot",
      time: timeStr,
      text: `⚡ LIVE ALERT: Unit #SN-${randomNum} PASS GATED. HV: 4.85kV • Earth: 0.038Ω • BIS PDF generated.`,
      type: "success",
    };
    setWaMessages((prev) => [newMsg, ...prev.slice(0, 3)]);
  };

  /* Trigger Thermal Label Print */
  const triggerPrintLabel = () => {
    setIsPrinting(true);
    setTimeout(() => {
      const nextNum = Math.floor(98410 + Math.random() * 500);
      setPrintedSn(`SN-2026-${nextNum}`);
      setIsPrinting(false);
    }, 800);
  };

  /* Filter category & search tests */
  const filteredTests = tests.filter((t) => {
    const matchesCat = activeCategory === "all" || t.category === activeCategory;
    const matchesQuery =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.specs.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.standard.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  /* Open Inspection Modal */
  const openInspector = (test) => {
    setInspectTest(test);
    setSliderVal(test.defaultVal);
  };

  const handleCardKeyDown = (e, action) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  };

  const activeWidgetObject = possibilities.find((p) => p.id === activeFeatureWidget) || possibilities[0];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-blue-50/50 py-24 text-slate-900 soft-grid">
      
      {/* Background ambient lighting accents */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/2 -right-40 h-[600px] w-[600px] rounded-full bg-cyan-500/5 blur-[140px]" />

      <Container className="relative z-10">

        {/* =====================================================
            § 1 — SECTION HEADER & EYEBROW
        ===================================================== */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-blue-700 shadow-sm">
            <Cpu size={14} className="animate-spin-slow text-blue-600" />
            {eyebrow} • Smart Test Rig
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-[#04264c] sm:text-5xl lg:text-6xl leading-[1.08]">
            Automated Industrial Safety &amp; <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Performance Test Intelligence
            </span>
          </h2>

          <p className="mt-4 mx-auto max-w-3xl text-base text-slate-600 sm:text-lg leading-relaxed font-medium">
            {description}
          </p>
        </div>

        {/* =====================================================
            § 2 — BENEFITS HIGHLIGHT GRID (LIGHT THEME CARDS)
        ===================================================== */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-blue-100 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={20} />
                    </div>
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-extrabold text-blue-700 border border-blue-200">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-sm font-extrabold text-slate-950">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-slate-600 font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-[10px] font-bold text-blue-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />
                  Active Feature
                </div>
              </article>
            );
          })}
        </div>


        {/* =====================================================
            § 3 — INTERACTIVE LIVE IIOT TEST SIMULATOR BENCH
        ===================================================== */}
        <TestRigSimulatorBench panelVisual={panelVisual} />


        {/* =====================================================
            § 4 — COMPREHENSIVE COVERAGE (LIGHT THEME)
        ===================================================== */}
        <div className="scroll-mt-28 mt-24" id="comprehensive-coverage">
          
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                <Layers size={13} /> Comprehensive Coverage
              </span>
              <h3 className="mt-3 text-3xl font-black text-[#04264c] sm:text-4xl">
                Testing Capabilities &amp; Specifications
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Complete electrical safety, mechanical, and operational test routines integrated into a connected IIoT architecture. Click any item to simulate parameters!
              </p>
            </div>

            {/* View Mode Switcher & Search Bar */}
            <div className="flex flex-wrap items-center gap-3">
              
              {/* Search input */}
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search test or standard..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white pl-9 pr-4 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition shadow-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear test search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>

              {/* View Switcher Toggle */}
              <div className="flex items-center rounded-xl border border-slate-300 bg-white p-1 shadow-sm">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    viewMode === "grid"
                      ? "bg-blue-600 text-white shadow"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                  title="Grid View"
                >
                  <Grid size={14} /> Grid Cards
                </button>
                <button
                  onClick={() => setViewMode("table")}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    viewMode === "table"
                      ? "bg-blue-600 text-white shadow"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                  title="Technical Specs Matrix View"
                >
                  <Table size={14} /> Specs Matrix
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
            {categories.map((cat) => {
              const count =
                cat.id === "all"
                  ? tests.length
                  : tests.filter((t) => t.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition-all duration-200 ${
                    activeCategory === cat.id
                      ? "bg-blue-600 text-white shadow-md ring-2 ring-blue-600"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                    activeCategory === cat.id ? "bg-white text-blue-900 font-black" : "bg-slate-100 text-slate-600"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* VIEW MODE 1: VISUAL CARDS GRID (LIGHT THEME) */}
          {viewMode === "grid" && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filteredTests.map((test) => {
                const Icon = test.icon;
                return (
                  <article
                    key={test.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => openInspector(test)}
                    onKeyDown={(e) => handleCardKeyDown(e, () => openInspector(test))}
                    className="group cursor-pointer relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/10 focus-visible:outline-2 focus-visible:outline-blue-600"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-blue-100 transition group-hover:bg-blue-600 group-hover:text-white">
                          <Icon size={20} />
                        </div>
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-extrabold text-blue-700 border border-blue-200">
                          {test.status}
                        </span>
                      </div>

                      <h4 className="mt-4 text-base font-black text-slate-950 group-hover:text-blue-600 transition">
                        {test.title}
                      </h4>

                      <p className="mt-1.5 text-xs leading-5 text-slate-600">
                        {test.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-3">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-mono font-bold text-blue-700">
                          {test.specs}
                        </p>
                        <SlidersHorizontal size={13} className="text-slate-400 group-hover:text-blue-600 transition" />
                      </div>

                      {/* Mini Sparkline Preview */}
                      <div className="mt-2 h-5 w-full">
                        <svg viewBox="0 0 100 20" className="h-full w-full opacity-70 group-hover:opacity-100 transition">
                          <polyline
                            points={test.spark.map((v, i) => `${i * 14},${20 - (v / test.defaultVal) * 10}`).join(" ")}
                            fill="none"
                            stroke="#2563eb"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
                        <span>Standard: <span className="text-slate-800 font-semibold">{test.standard}</span></span>
                        <span className="text-blue-600 font-bold group-hover:underline">Simulate →</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* VIEW MODE 2: TECHNICAL SPECS MATRIX TABLE (LIGHT THEME) */}
          {viewMode === "table" && (
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-[11px] uppercase tracking-wider text-slate-800 border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-4 font-black">Test Routine</th>
                    <th className="px-5 py-4 font-black">Operating Specification</th>
                    <th className="px-5 py-4 font-black">Compliance Standard</th>
                    <th className="px-5 py-4 font-black">Hardware Channel</th>
                    <th className="px-5 py-4 font-black">Cycle Time</th>
                    <th className="px-5 py-4 font-black">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredTests.map((test) => {
                    const Icon = test.icon;
                    return (
                      <tr
                        key={test.id}
                        onClick={() => openInspector(test)}
                        className="cursor-pointer hover:bg-blue-50/50 transition"
                      >
                        <td className="px-5 py-4 font-extrabold text-slate-950 flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                            <Icon size={16} />
                          </div>
                          <span>{test.title}</span>
                        </td>
                        <td className="px-5 py-4 font-mono text-blue-700 font-bold">
                          {test.specs}
                        </td>
                        <td className="px-5 py-4 text-slate-700 font-medium">
                          {test.standard}
                        </td>
                        <td className="px-5 py-4 font-mono text-xs text-amber-700">
                          {test.relayChannel}
                        </td>
                        <td className="px-5 py-4 font-mono text-slate-500">
                          {test.duration}
                        </td>
                        <td className="px-5 py-4">
                          <button className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-800">
                            Inspect <SlidersHorizontal size={12} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>


        {/* =====================================================
            INTERACTIVE TEST INSPECTION MODAL / DRAWER (LIGHT THEME)
        ===================================================== */}
        {inspectTest && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inspector-modal-title"
            onClick={() => setInspectTest(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-fade-in"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl border border-slate-300 bg-white p-6 md:p-8 shadow-2xl text-slate-900"
            >
              
              {/* Close Button */}
              <button
                type="button"
                aria-label="Close test parameter inspector"
                onClick={() => setInspectTest(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-950"
              >
                <X size={18} />
              </button>

              {/* Modal Header */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-blue-200">
                  <inspectTest.icon size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-black uppercase text-blue-700 border border-blue-200">
                      {inspectTest.standard}
                    </span>
                    <span className="text-xs font-mono font-bold text-amber-700">
                      {inspectTest.relayChannel}
                    </span>
                  </div>
                  <h3 id="inspector-modal-title" className="mt-1 text-2xl font-black text-slate-950">
                    {inspectTest.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    {inspectTest.description}
                  </p>
                </div>
              </div>

              {/* Interactive Parameter Slider Simulation */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                    <SlidersHorizontal size={14} /> Interactive Sensor Slider
                  </label>
                  <span className="text-xs font-mono font-bold text-slate-900">
                    Live Value: <span className="text-blue-700 text-base">{sliderVal} {inspectTest.unit}</span>
                  </span>
                </div>

                <input
                  type="range"
                  min={inspectTest.minLimit}
                  max={inspectTest.maxLimit}
                  step={inspectTest.unit === "Ω" || inspectTest.unit === "mA" ? 0.01 : 10}
                  value={sliderVal}
                  onChange={(e) => setSliderVal(parseFloat(e.target.value))}
                  className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                />

                <div className="mt-2 flex justify-between text-[10px] font-mono text-slate-500">
                  <span>Min: {inspectTest.minLimit} {inspectTest.unit}</span>
                  <span>Max: {inspectTest.maxLimit} {inspectTest.unit}</span>
                </div>

                {/* Dynamic Pass / Fail Gating Result */}
                <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-500">Pass Gating Condition</p>
                    <p className="text-xs font-mono text-blue-900 font-bold">Specification: {inspectTest.specs}</p>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-lg bg-emerald-100 px-3 py-1.5 text-xs font-black text-emerald-800 border border-emerald-300">
                    <CheckCircle2 size={15} /> PASS GATED
                  </div>
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div className="mt-6 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">
                  ⚡ Auto-logged to cloud with timestamp &amp; QR label
                </span>
                <button
                  onClick={() => setInspectTest(null)}
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-black text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
                >
                  Done Testing
                </button>
              </div>
            </div>
          </div>
        )}


        {/* =====================================================
            § 5 — CONNECTED PROCESS PIPELINE (LIGHT THEME)
        ===================================================== */}
        <div className="mt-24 rounded-3xl border border-slate-200 bg-white p-6 md:p-10 shadow-sm">
          
          <div className="text-center">
            <span className="text-xs font-black uppercase tracking-widest text-blue-700">
              End-to-End Workflow
            </span>
            <h3 className="mt-2 text-3xl font-black text-[#04264c] sm:text-4xl">
              From Testing to Production Intelligence
            </h3>
            <p className="mt-2 mx-auto max-w-2xl text-sm text-slate-600">
              Click any step to inspect the automated data acquisition and validation sequence.
            </p>
          </div>

          {/* Interactive Pipeline Steps Header */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((step) => {
              const Icon = step.icon;
              const isActive = activeStep === parseInt(step.number);

              return (
                <div
                  key={step.number}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveStep(parseInt(step.number))}
                  onKeyDown={(e) => handleCardKeyDown(e, () => setActiveStep(parseInt(step.number)))}
                  className={`cursor-pointer group relative rounded-2xl border p-4 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? "border-blue-600 bg-blue-50 shadow-md ring-1 ring-blue-600"
                      : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-black font-mono ${isActive ? "text-blue-700" : "text-slate-400"}`}>
                      STEP {step.number}
                    </span>
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                      isActive ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"
                    }`}>
                      <Icon size={16} />
                    </div>
                  </div>

                  <h4 className="mt-3 text-sm font-black text-slate-950">
                    {step.title}
                  </h4>

                  <p className="mt-1 text-[11px] font-semibold text-blue-700">
                    {step.subtitle}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Active Step Deep-Dive Panel */}
          {process[activeStep - 1] && (
            <div className="mt-6 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-950 via-[#04264c] to-blue-900 p-6 md:p-8 text-white shadow-xl animate-fade-in-up">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-3xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-cyan-300 border border-white/15">
                    <Sparkles size={12} /> Active Routine Detail — Step {process[activeStep - 1].number}
                  </span>
                  <h4 className="mt-3 text-2xl font-black text-white">
                    {process[activeStep - 1].title} — {process[activeStep - 1].subtitle}
                  </h4>
                  <p className="mt-2 text-sm text-blue-100 leading-relaxed font-medium">
                    {process[activeStep - 1].description}
                  </p>
                  <p className="mt-3 text-xs text-cyan-200 border-l-2 border-cyan-400 pl-3 py-0.5">
                    {process[activeStep - 1].detail}
                  </p>
                </div>

                <div className="shrink-0">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-xs font-black text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"
                  >
                    Request Rig Demo <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>


        {/* =====================================================
            § 6 — ENDLESS POSSIBILITIES & INTERACTIVE PLAYGROUND (LIGHT THEME)
        ===================================================== */}
        <div className="scroll-mt-28 mt-24" id="endless-possibilities">
          
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              <Sparkles size={13} /> Value Addition &amp; Integration
            </span>
            <h3 className="mt-3 text-3xl font-black text-[#04264c] sm:text-4xl">
              Endless Possibilities Beyond Testing
            </h3>
            <p className="mt-2 mx-auto max-w-2xl text-sm text-slate-600">
              Extend test automation into barcode label printing, WhatsApp alert triggers, ANDON displays, and defect pareto analytics. Select any feature to test the live simulator!
            </p>
          </div>

          {/* Feature Grid Selector Cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {possibilities.map((item) => {
              const Icon = item.icon;
              const isActive = activeFeatureWidget === item.id;

              return (
                <article
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveFeatureWidget(item.id)}
                  onKeyDown={(e) => handleCardKeyDown(e, () => setActiveFeatureWidget(item.id))}
                  className={`group cursor-pointer relative flex flex-col justify-between rounded-2xl border p-5 backdrop-blur-sm transition-all duration-300 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? "border-blue-600 bg-blue-50/80 shadow-md ring-1 ring-blue-600"
                      : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                        isActive ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white"
                      }`}>
                        <Icon size={20} />
                      </div>
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                        isActive ? "bg-blue-600 text-white font-black" : "bg-blue-50 text-blue-700 border border-blue-200"
                      }`}>
                        {item.badge}
                      </span>
                    </div>

                    <h4 className="mt-4 text-sm font-black text-slate-950">
                      {item.title}
                    </h4>

                    <p className="mt-1.5 text-xs leading-5 text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1 text-[11px] font-bold text-blue-700">
                    {isActive ? "Viewing Simulator ↓" : "Interactive Demo →"}
                  </div>
                </article>
              );
            })}
          </div>

          {/* ===================================================
              LIVE INTERACTIVE FEATURE PLAYGROUND WIDGET SUITE (LIGHT THEME)
          =================================================== */}
          <div className="mt-8 rounded-3xl border-2 border-blue-200 bg-white p-6 md:p-8 shadow-2xl relative overflow-hidden text-slate-900">
            
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600 animate-ping" />
                <h4 className="text-base font-black text-[#04264c] flex items-center gap-2">
                  Interactive Simulator — {activeWidgetObject.title}
                </h4>
              </div>
              <span className="text-xs font-mono text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200 font-bold">
                {activeWidgetObject.badge} Enabled
              </span>
            </div>

            {/* WIDGET 1: WHATSAPP ALERT SIMULATOR */}
            {activeFeatureWidget === "whatsapp-alerts" && (
              <div className="mt-6 grid gap-6 md:grid-cols-12 items-center">
                <div className="md:col-span-6 space-y-3">
                  <span className="text-xs font-black uppercase text-amber-700 tracking-wider">
                    💬 Real-time WhatsApp Dispatch
                  </span>
                  <h4 className="text-2xl font-black text-slate-950">
                    Instant Failure &amp; Shift Notifications
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    When 3 consecutive test failures or a major safety breakdown occurs, the IIoT test bench automatically dispatches structured WhatsApp notifications to quality supervisors.
                  </p>
                  
                  <button
                    onClick={triggerWhatsAppAlert}
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs font-black text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
                  >
                    <Send size={14} /> Send Test WhatsApp Message
                  </button>
                </div>

                {/* Simulated Phone Chat Screen */}
                <div className="md:col-span-6 rounded-2xl border border-slate-800 bg-slate-950 p-4 shadow-xl text-white">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-slate-950 font-black text-xs">
                        WA
                      </div>
                      <span className="text-xs font-bold text-white">Aplos IIoT Quality Bot</span>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-semibold">● Online</span>
                  </div>

                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {waMessages.map((msg) => (
                      <div key={msg.id} className="rounded-xl bg-emerald-950/40 border border-emerald-500/20 p-3 text-xs text-slate-200">
                        <div className="flex justify-between text-[10px] text-emerald-400 font-bold mb-1">
                          <span>{msg.sender}</span>
                          <span>{msg.time}</span>
                        </div>
                        <p>{msg.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* WIDGET 2: RATING PLATE & BARCODE PRINTER SIMULATOR */}
            {(activeFeatureWidget === "label-print" || activeFeatureWidget === "mrp-label") && (
              <div className="mt-6 grid gap-6 md:grid-cols-12 items-center">
                <div className="md:col-span-6 space-y-3">
                  <span className="text-xs font-black uppercase text-emerald-700 tracking-wider">
                    🏷️ Thermal Barcode &amp; QR Label Print
                  </span>
                  <h4 className="text-2xl font-black text-slate-950">
                    Automated Pass Label Printing
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Immediately upon successful pass gating, the test rig sends print signals to automated thermal printers to print product rating plates, MRP labels, and serial barcodes without operator delay.
                  </p>

                  <button
                    onClick={triggerPrintLabel}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-black text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-500"
                  >
                    <Printer size={14} className={isPrinting ? "animate-bounce" : ""} />
                    {isPrinting ? "Printing Label..." : "Print Sample Thermal Label"}
                  </button>
                </div>

                {/* Simulated Label Box */}
                <div className="md:col-span-6 flex justify-center">
                  <div className="w-full max-w-sm rounded-2xl border-2 border-dashed border-blue-400 bg-white p-5 text-slate-950 shadow-2xl relative">
                    <div className="flex justify-between items-start border-b border-slate-300 pb-2">
                      <div>
                        <h5 className="font-black text-sm uppercase text-blue-950">APLOS LOGIX RIG</h5>
                        <p className="text-[10px] text-slate-600 font-bold">MODEL: AP-900 INDUSTRIAL MOTOR</p>
                      </div>
                      <span className="rounded bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 border border-emerald-300">
                        PASS GATED
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] font-mono">
                      <div>VOLTS: <span className="font-bold">230V AC</span></div>
                      <div>FREQ: <span className="font-bold">50 Hz</span></div>
                      <div>HV TEST: <span className="font-bold text-emerald-700">4.85 kV PASS</span></div>
                      <div>GROUND: <span className="font-bold text-blue-700">0.038 Ω</span></div>
                    </div>

                    {/* Barcode & QR SVG Preview */}
                    <div className="mt-4 pt-2 border-t border-slate-300 flex items-center justify-between">
                      <div>
                        <p className="text-[9px] font-mono font-bold text-slate-500">SERIAL NUMBER:</p>
                        <p className="text-xs font-mono font-black text-slate-950">{printedSn}</p>
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center bg-slate-950 text-white rounded">
                        <QrCode size={24} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* WIDGET 3: ANDON LIVE SHOP FLOOR TV */}
            {activeFeatureWidget === "andon-tv" && (
              <div className="mt-6 grid gap-6 md:grid-cols-12 items-center">
                <div className="md:col-span-6 space-y-3">
                  <span className="text-xs font-black uppercase text-blue-700 tracking-wider">
                    📺 Shop-Floor ANDON TV Stream
                  </span>
                  <h4 className="text-2xl font-black text-slate-950">
                    Live Production &amp; Yield Telemetry
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Broadcast real-time line throughput, target vs actual output, and first-pass yield percentages directly to overhead factory TV screens.
                  </p>
                </div>

                <div className="md:col-span-6 rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-2xl text-white">
                  <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
                    <span className="text-xs font-black text-cyan-300 uppercase">ANDON LINE #02 FEED</span>
                    <span className="text-[10px] text-emerald-400 font-bold bg-emerald-400/10 px-2.5 py-0.5 rounded-full">
                      ● RUNNING
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                      <p className="text-[10px] text-slate-400 font-bold">Target Output</p>
                      <p className="text-xl font-black text-white mt-1">500</p>
                    </div>
                    <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                      <p className="text-[10px] text-slate-400 font-bold">Actual Passed</p>
                      <p className="text-xl font-black text-emerald-400 mt-1">488</p>
                    </div>
                    <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                      <p className="text-[10px] text-slate-400 font-bold">Line Yield</p>
                      <p className="text-xl font-black text-cyan-300 mt-1">97.6%</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* WIDGET 4: DEFECT PARETO ANALYSIS */}
            {activeFeatureWidget === "defect-pareto" && (
              <div className="mt-6 grid gap-6 md:grid-cols-12 items-center">
                <div className="md:col-span-6 space-y-3">
                  <span className="text-xs font-black uppercase text-rose-700 tracking-wider">
                    📊 Quality Rejection Analysis
                  </span>
                  <h4 className="text-2xl font-black text-slate-950">
                    Defect Pareto &amp; Root Cause Tracking
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Automatically categorize failure modes across high voltage breakdown, ground continuity faults, and insulation degradation for corrective action.
                  </p>
                </div>

                <div className="md:col-span-6 rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-2xl text-white">
                  <p className="text-xs font-black text-rose-400 uppercase mb-3">Defect Distribution (Last Shift)</p>
                  <div className="space-y-3">
                    {[
                      { label: "High Voltage Breakdown", pct: 45, count: "9 units", color: "bg-rose-500" },
                      { label: "Insulation Resistance Low", pct: 30, count: "6 units", color: "bg-amber-500" },
                      { label: "Earth Bond Resistance High", pct: 15, count: "3 units", color: "bg-cyan-500" },
                      { label: "Leakage Current Exceeded", pct: 10, count: "2 units", color: "bg-blue-500" },
                    ].map((d) => (
                      <div key={d.label}>
                        <div className="flex justify-between text-[11px] font-bold text-white mb-1">
                          <span>{d.label}</span>
                          <span className="text-slate-400">{d.pct}% ({d.count})</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-800">
                          <div className={`h-full rounded-full ${d.color}`} style={{ width: `${d.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* WIDGET 5: DEFAULT / CLOUD & MOBILE */}
            {(activeFeatureWidget === "mobile-dash" || activeFeatureWidget === "yield-trend" || activeFeatureWidget === "cloud-storage") && (
              <div className="mt-6 grid gap-6 md:grid-cols-12 items-center">
                <div className="md:col-span-6 space-y-3">
                  <span className="text-xs font-black uppercase text-blue-700 tracking-wider">
                    ☁️ Cloud &amp; Remote Intelligence
                  </span>
                  <h4 className="text-2xl font-black text-slate-950">
                    5-Year Archiving &amp; Mobile Web Access
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Every raw waveform, test value, operator ID, and serial timestamp is stored in encrypted cloud servers accessible via mobile devices anytime.
                  </p>
                </div>

                <div className="md:col-span-6 rounded-2xl border border-slate-200 bg-blue-50/50 p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-950">AES-256 Cloud Encrypted</p>
                      <p className="text-[10px] text-slate-600">Compliance Audit Ready • BIS Certificate Vault</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>


        {/* =====================================================
            § 7 — HIGH-IMPACT CALL TO ACTION BANNER (VIBRANT BLUE)
        ===================================================== */}
        <div className="mt-24 relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-500 p-8 sm:p-12 text-white shadow-2xl">
          
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/15 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-blue-100 backdrop-blur">
                Transform End-of-Line Quality
              </span>
              <h3 className="mt-3 text-3xl font-black sm:text-4xl leading-tight">
                {cta.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-blue-100">
                {cta.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={cta.primaryCTA.to}
                className="rounded-xl bg-white px-6 py-3.5 text-sm font-black text-blue-900 shadow-xl transition hover:bg-blue-50 hover:scale-105"
              >
                {cta.primaryCTA.label}
              </Link>

              <Link
                to={cta.secondaryCTA.to}
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-black text-white backdrop-blur transition hover:bg-white/20"
              >
                {cta.secondaryCTA.label} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

      </Container>
    </section>
  );
}
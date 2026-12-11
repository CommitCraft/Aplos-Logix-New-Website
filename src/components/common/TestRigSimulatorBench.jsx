import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Database,
  Pause,
  Play,
  RefreshCw,
  ShieldCheck,
  XCircle,
  Zap,
} from "lucide-react";

const SIMULATOR_MODES = [
  {
    id: "hv",
    name: "HV Withstand",
    targetVoltage: 4850,
    unitV: "V AC",
    targetCurrent: 0.14,
    unitI: "mA",
    limit: "< 2.0 mA",
    waveformColor: "#06b6d4",
    sampleRate: "100 kHz",
  },
  {
    id: "earth",
    name: "Earth Bond",
    targetVoltage: 12,
    unitV: "V AC",
    targetCurrent: 25.0,
    unitI: "A",
    targetRes: 0.038,
    unitR: "Ω",
    limit: "< 0.100 Ω",
    waveformColor: "#10b981",
    sampleRate: "50 kHz",
  },
  {
    id: "insulation",
    name: "Insulation Res",
    targetVoltage: 1000,
    unitV: "V DC",
    targetRes: 850,
    unitR: "MΩ",
    limit: "> 100 MΩ",
    waveformColor: "#3b82f6",
    sampleRate: "20 kHz",
  },
  {
    id: "leakage",
    name: "Leakage Current",
    targetVoltage: 230,
    unitV: "V AC",
    targetCurrent: 0.08,
    unitI: "mA",
    limit: "< 0.50 mA",
    waveformColor: "#f59e0b",
    sampleRate: "10 kHz",
  },
];

/** Isolated IIoT Test Bench Simulator paused automatically when scrolled offscreen. */
export default function TestRigSimulatorBench({ panelVisual }) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSimIndex, setActiveSimIndex] = useState(0);
  const [isSimRunning, setIsSimRunning] = useState(true);
  const [simStatus, setSimStatus] = useState("PASS");
  const [simLog, setSimLog] = useState([
    { id: "SN-98401", test: "HV Withstand", val: "4.85 kV", res: "PASS", time: "10:24:12" },
    { id: "SN-98402", test: "Earth Bond", val: "0.038 Ω", res: "PASS", time: "10:24:15" },
    { id: "SN-98403", test: "Insulation Res", val: "850 MΩ", res: "PASS", time: "10:24:18" },
  ]);
  const [waveformPhase, setWaveformPhase] = useState(0);

  const activeMode = SIMULATOR_MODES[activeSimIndex];

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "120px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isSimRunning || !isVisible) return undefined;

    const interval = setInterval(() => {
      setWaveformPhase((p) => (p + 0.18) % (Math.PI * 2));
    }, 120);

    return () => clearInterval(interval);
  }, [isSimRunning, isVisible]);

  useEffect(() => {
    if (!isSimRunning || !isVisible) return undefined;

    const timer = setInterval(() => {
      setActiveSimIndex((prevIdx) => {
        const nextIdx = (prevIdx + 1) % SIMULATOR_MODES.length;
        const timeStr = new Date().toLocaleTimeString("en-US", { hour12: false });
        const randomSn = `SN-${Math.floor(90000 + Math.random() * 9999)}`;
        const mode = SIMULATOR_MODES[nextIdx];
        const valStr =
          mode.id === "hv"
            ? `${(4.8 + Math.random() * 0.1).toFixed(2)} kV`
            : mode.id === "earth"
            ? `${(0.03 + Math.random() * 0.015).toFixed(3)} Ω`
            : mode.id === "insulation"
            ? `${Math.floor(800 + Math.random() * 120)} MΩ`
            : `${(0.07 + Math.random() * 0.02).toFixed(2)} mA`;

        setSimLog((prev) => [
          { id: randomSn, test: mode.name, val: valStr, res: "PASS", time: timeStr },
          ...prev.slice(0, 4),
        ]);
        return nextIdx;
      });
    }, 4500);

    return () => clearInterval(timer);
  }, [isSimRunning, isVisible]);

  const jitter = Math.sin(waveformPhase * 2) * 0.025;
  const liveVoltage = Math.round(activeMode.targetVoltage * (1 + jitter * 0.05));
  const liveCurrent = activeMode.targetCurrent
    ? (activeMode.targetCurrent * (1 + jitter * 0.04)).toFixed(2)
    : null;
  const liveRes = activeMode.targetRes
    ? (activeMode.targetRes * (1 + jitter * 0.03)).toFixed(3)
    : null;

  const waveformPath = useMemo(() => {
    const points = [];
    const width = 240;
    const centerY = 30;
    const freq = activeMode.id === "hv" ? 0.05 : 0.03;
    const amp = simStatus === "FAIL" ? 24 : 18;

    for (let x = 0; x <= width; x += 4) {
      const harmonic = Math.sin(x * freq * 2.3 + waveformPhase * 1.7) * 1.4;
      const y = centerY + Math.sin(x * freq + waveformPhase) * amp + harmonic;
      points.push(`${x},${y.toFixed(1)}`);
    }
    return `M ${points.join(" L ")}`;
  }, [activeMode.id, simStatus, waveformPhase]);

  return (
    <div
      id="live-simulator-bench"
      ref={containerRef}
      className="scroll-mt-28 mt-16 rounded-3xl border-2 border-blue-200 bg-white p-6 md:p-10 shadow-2xl shadow-blue-900/10 relative overflow-hidden"
    >
      {/* Simulator Top Bar */}
      <div className="relative z-10 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
            </span>
            <span className="text-xs font-black uppercase tracking-widest text-emerald-700">
              IIoT Rig Status: Live &amp; Telemetry Active
            </span>
          </div>
          <h3 className="mt-1 text-2xl font-black text-[#04264c] sm:text-3xl">
            {panelVisual.title}
          </h3>
          <p className="mt-1 text-xs text-slate-600">
            Interactive demonstration of real-time parameter sampling and instant pass/fail gating.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setIsSimRunning((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition-all duration-200 ${
              isSimRunning
                ? "bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200"
                : "bg-emerald-600 text-white font-black hover:bg-emerald-500 shadow-lg shadow-emerald-600/20"
            }`}
          >
            {isSimRunning ? (
              <>
                <Pause size={14} /> Pause Simulator
              </>
            ) : (
              <>
                <Play size={14} /> Resume Simulation
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setSimStatus((prev) => (prev === "PASS" ? "FAIL" : "PASS"))}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-extrabold transition-all ${
              simStatus === "PASS"
                ? "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                : "border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100"
            }`}
          >
            <RefreshCw size={13} className={isSimRunning && isVisible ? "animate-spin" : ""} />
            Signal: {simStatus}
          </button>
        </div>
      </div>

      {/* Test Profile Selector Tabs */}
      <div className="relative z-10 mt-6 flex flex-wrap gap-2">
        {SIMULATOR_MODES.map((mode, idx) => {
          const isActive = activeSimIndex === idx;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => setActiveSimIndex(idx)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 ring-2 ring-blue-600"
                  : "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 hover:text-slate-950"
              }`}
            >
              <Zap size={14} className={isActive ? "text-white" : "text-blue-600"} />
              {mode.name}
            </button>
          );
        })}
      </div>

      {/* Main Simulator Display Grid */}
      <div className="relative z-10 mt-6 grid gap-6 lg:grid-cols-12">
        {/* LEFT: Live Meters & Oscilloscope */}
        <div className="lg:col-span-8 flex flex-col gap-6 rounded-2xl border border-slate-900 bg-[#021329] p-6 text-white shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 ring-1 ring-cyan-400/30">
                <Activity size={20} />
              </div>
              <div>
                <h4 className="text-base font-black text-white">
                  {activeMode.name} Routine
                </h4>
                <p className="text-[11px] text-slate-400">
                  Sampling Rate: <span className="font-bold text-cyan-300">{activeMode.sampleRate}</span> • Limit: <span className="font-bold text-emerald-400">{activeMode.limit}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider ${
                  simStatus === "PASS"
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                    : "bg-rose-500/20 text-rose-400 border border-rose-500/40"
                }`}
              >
                {simStatus === "PASS" ? (
                  <>
                    <CheckCircle2 size={14} /> PASS GATED
                  </>
                ) : (
                  <>
                    <XCircle size={14} /> FAULT DETECTED
                  </>
                )}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 relative overflow-hidden">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Test Voltage</p>
              <p className="mt-1 text-3xl font-black text-cyan-300 font-mono">
                {liveVoltage} <span className="text-xs font-normal text-slate-400">{activeMode.unitV}</span>
              </p>
              <div className="mt-2 h-1 w-full rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-cyan-400 transition-all duration-300"
                  style={{ width: `${Math.min(100, (liveVoltage / 5000) * 100)}%` }}
                />
              </div>
            </div>

            {activeMode.targetCurrent && (
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 relative overflow-hidden">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Measured Current</p>
                <p className="mt-1 text-3xl font-black text-emerald-400 font-mono">
                  {liveCurrent} <span className="text-xs font-normal text-slate-400">{activeMode.unitI}</span>
                </p>
                <div className="mt-2 h-1 w-full rounded-full bg-slate-800">
                  <div className="h-full rounded-full bg-emerald-400 transition-all duration-300" style={{ width: "35%" }} />
                </div>
              </div>
            )}

            {activeMode.targetRes && (
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 relative overflow-hidden">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Measured Resistance</p>
                <p className="mt-1 text-3xl font-black text-amber-400 font-mono">
                  {liveRes} <span className="text-xs font-normal text-slate-400">{activeMode.unitR}</span>
                </p>
                <div className="mt-2 h-1 w-full rounded-full bg-slate-800">
                  <div className="h-full rounded-full bg-amber-400 transition-all duration-300" style={{ width: "65%" }} />
                </div>
              </div>
            )}

            <div className="rounded-xl border border-white/10 bg-white/5 p-4 relative overflow-hidden col-span-2 sm:col-span-1">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Cycle Time</p>
              <p className="mt-1 text-3xl font-black text-white font-mono">
                0.15 <span className="text-xs font-normal text-slate-400">sec</span>
              </p>
              <p className="mt-1 text-[10px] font-semibold text-emerald-400">⚡ Auto-Gated</p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-slate-900/90 p-4 relative">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                Live Waveform Telemetry — {activeMode.name}
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                CH-1: 500V/div • 10ms/div
              </span>
            </div>

            <div className="relative h-24 w-full bg-slate-950 rounded-lg overflow-hidden border border-white/5 flex items-center">
              <svg className="absolute inset-0 h-full w-full" stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                <line x1="0" y1="25%" x2="100%" y2="25%" />
                <line x1="0" y1="50%" x2="100%" y2="50%" />
                <line x1="0" y1="75%" x2="100%" y2="75%" />
                <line x1="25%" y1="0" x2="25%" y2="100%" />
                <line x1="50%" y1="0" x2="50%" y2="100%" />
                <line x1="75%" y1="0" x2="75%" y2="100%" />
              </svg>

              <svg className="relative h-full w-full overflow-visible" viewBox="0 0 240 60" preserveAspectRatio="none">
                <path
                  d={waveformPath}
                  fill="none"
                  stroke={simStatus === "FAIL" ? "#f43f5e" : activeMode.waveformColor}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full bg-cyan-500/20 px-2 py-0.5 text-[9px] font-bold text-cyan-300 border border-cyan-500/30">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                LIVE SENSORS
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Live Audit Log Ticker Pod */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#041d38] p-6 text-white shadow-xl">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="text-sm font-black text-white flex items-center gap-2">
                <Database size={16} className="text-cyan-400" />
                Digital Audit Stream
              </h4>
              <span className="text-[10px] font-bold text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-full border border-cyan-400/20">
                Cloud Synced
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {simLog.map((log) => (
                <div
                  key={`${log.id}-${log.time}`}
                  className="flex items-center justify-between rounded-xl border border-white/8 bg-white/5 p-3 text-xs transition duration-300 hover:bg-white/10"
                >
                  <div>
                    <p className="font-mono font-bold text-white">{log.id}</p>
                    <p className="text-[10px] text-slate-300">{log.test} • {log.val}</p>
                  </div>

                  <div className="text-right">
                    <span className="inline-block rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-black text-emerald-400 border border-emerald-500/30">
                      {log.res}
                    </span>
                    <p className="mt-0.5 text-[9px] font-mono text-slate-400">{log.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-3 text-[11px] text-cyan-200">
            <p className="font-bold flex items-center gap-1.5 text-cyan-300">
              <ShieldCheck size={14} /> 100% BIS &amp; ISO Compliant
            </p>
            <p className="mt-1 text-slate-300 leading-tight">
              Auto-generates PDF certificates immediately upon batch test completion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

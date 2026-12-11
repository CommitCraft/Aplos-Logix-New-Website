import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, CheckCircle2, Cpu } from "lucide-react";
import Container from "../components/common/Container";
import TestAutomationSection from "../components/common/TestAutomationSection";
import CTASection from "../components/common/CTASection";
import saralPanelImg from "../assets/image/panel.webp";

export default function TestRig() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-slate-50">
      {/* Page Hero Header */}
      <section className="relative overflow-hidden bg-[#04264c] py-16 text-white aplos-grid">
        <Container className="relative z-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-cyan-400 backdrop-blur">
            <Cpu size={14} className="animate-spin-slow text-cyan-400" />
            Standalone Test Bench Infrastructure
          </span>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            IIoT Smart Test Rig &amp; <br className="hidden sm:block" />
            <span className="text-orange-400">Automated Inspection Suite</span>
          </h1>

          <p className="mt-4 mx-auto max-w-2xl text-sm sm:text-base text-blue-100 font-medium">
            Full end-of-line electrical safety testing, real-time sensor telemetry, digital pass gating, automated BIS compliance reports, and live WhatsApp alerts.
          </p>

          <div className="mt-6 flex justify-center gap-2 text-xs text-blue-200">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-orange-400 font-bold">IIoT Test Rig</span>
          </div>
        </Container>
      </section>

      {/* Field-Deployed Hardware Showcase: SARAL Test Panel */}
      <section className="border-b border-slate-200 bg-white py-14">
        <Container>
          <div className="grid items-center gap-10 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50/40 p-6 sm:p-10 shadow-lg lg:grid-cols-[0.8fr_1.2fr]">
            <div className="mx-auto flex max-w-xs justify-center rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
              <img
                src={saralPanelImg}
                width="374"
                height="666"
                alt="SARAL Automated End-of-Line Test Panel with embedded HMI"
                className="max-h-[420px] w-auto object-contain"
              />
            </div>

            <div>
              <span className="inline-block rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-orange-700">
                Actual Shop-Floor Hardware
              </span>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-[#04264c] sm:text-4xl">
                SARAL Automated Safety &amp; Performance Test Panel
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Engineered for continuous factory-floor operation with an integrated industrial HMI touchscreen, dual guarded test sockets, precision rotary voltage/current controls, and real-time DigiQA pass/fail interlocking.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Embedded HMI Touchscreen with Live Waveform View",
                  "Dual Output Sockets & Illuminated Status Controls",
                  "Precision Voltage & Current Control Dials (HV / Earth)",
                  "Automatic Serial Logging, Label Print & BIS PDF Reports",
                ].map((pt) => (
                  <div key={pt} className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                    <span className="text-xs font-bold text-slate-800">{pt}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#live-simulator-bench"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-xs font-black text-white shadow-md transition hover:bg-blue-800"
                >
                  Open Live Telemetry Simulator <ArrowDown size={14} />
                </a>
                <Link
                  to="/contact?type=demo"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-black text-slate-800 transition hover:bg-slate-100"
                >
                  Request Panel Demo
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Full Interactive Test Automation Suite Section */}
      <TestAutomationSection />

      {/* Booking CTA Section */}
      <CTASection />
    </main>
  );
}

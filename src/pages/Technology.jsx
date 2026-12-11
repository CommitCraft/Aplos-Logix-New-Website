import { ArrowRight, Check } from "lucide-react";
import ArchitectureStack from "../components/common/ArchitectureStack";
import Breadcrumbs from "../components/common/Breadcrumbs";
import ButtonLink from "../components/common/ButtonLink";
import Container from "../components/common/Container";
import CTASection from "../components/common/CTASection";
import FeatureCard from "../components/common/FeatureCard";
import MetricStrip from "../components/common/MetricStrip";
import SectionHeading from "../components/common/SectionHeading";
import {
  technologyHero,
  technologyStats,
  architectureLayers,
  integrationSources,
  dataPipeline,
  deploymentModes,
  technologyHighlights,
  reliabilityFeatures,
  technologyBenefits,
} from "../content/technology";

export default function Technology() {
  return (
    <main className="overflow-hidden">
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/50 to-sky-100/70 soft-grid">
        <Container className="grid gap-10 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-14">
          <div className="relative z-10">
            <Breadcrumbs current="How It Works" />
            <p className="mt-5 inline-flex rounded-md border border-blue-200 bg-white px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-blue-700">
              {technologyHero.eyebrow}
            </p>
            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-blue-950 sm:text-5xl lg:text-6xl">
              {technologyHero.title}
            </h1>
            <p className="mt-4 text-xl font-black text-blue-600">
              {technologyHero.highlight}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
              {technologyHero.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink to="/contact?type=demo" variant="primary" arrow>
                Book a Demo
              </ButtonLink>
              <ButtonLink to="/solutions" variant="secondary">
                Explore Solutions
              </ButtonLink>
            </div>
          </div>

          <div className="relative min-h-105">
            <div className="absolute inset-x-8 top-0 bottom-0 overflow-hidden rounded-[3rem_0_3rem_0] shadow-2xl shadow-blue-950/10">
              <img
                src={technologyHero.image}
                alt="Connected industrial technology architecture"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-blue-950/25 via-transparent to-white/10" />
            </div>
            {/* <div className="absolute bottom-0 left-0 right-0 mx-auto w-[86%]"><DashboardMockup title="Factory Intelligence Layer" /></div> */}
          </div>
        </Container>
      </section>

      <Container className="-mt-1 py-6">
        <MetricStrip items={technologyStats} />
      </Container>

      <section className="py-12">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start py-12">
            {/* =====================================================
          LEFT CONTENT
      ===================================================== */}

            <div className="lg:sticky lg:top-24">
              <SectionHeading
                eyebrow="Step by Step"
                title="How Your Factory"
                highlight="Connects Safely"
                description="Every part has a clear purpose. Machines keep running uninterrupted on the shop floor, records stay safe and organized, and your team gets clear live visibility."
              />
            </div>

            {/* =====================================================
          RIGHT CONTENT
      ===================================================== */}

            <div className="min-w-0 space-y-6">
              {/* DESIGN PRINCIPLE CARD */}

              <div className="aplos-grid rounded-3xl bg-blue-950 p-6 text-white">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-400">
                  Our Approach
                </p>

                <h3 className="mt-2 text-xl font-black leading-tight">
                  Keep machines running smoothly — even without internet.
                </h3>

                <p className="mt-3 text-sm leading-6 text-blue-100/80">
                  Testing, quality checks, and machine monitoring never rely on fragile connections. Everything keeps working cleanly on site and grows easily as you add more lines.
                </p>

                {/* PRINCIPLES */}

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    "Works smoothly offline too",
                    "Organized audit-ready records",
                    "Add modules at your pace",
                    "Syncs cleanly with ERP",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-blue-50"
                    >
                      <Check size={15} className="shrink-0 text-orange-400" />

                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* ARCHITECTURE STACK */}

          <ArchitectureStack layers={architectureLayers} />
        </Container>
      </section>

      <section className="bg-slate-50 py-12">
        <Container>
          <SectionHeading
            center
            eyebrow="Equipment Coverage"
            title="Connects Everything on"
            highlight="Your Shop Floor"
            description="Collect counts, live machine status, test results, and meter readings from the equipment you already have."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {integrationSources.map((item) => (
              <FeatureCard key={item.title} {...item} compact />
            ))}
          </div>
          {/* <div className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-3xl border border-slate-200 bg-white p-5">
            {protocols.map((protocol) => <span key={protocol} className="rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-2.5 text-sm font-black text-blue-800">{protocol}</span>)}
          </div> */}
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <SectionHeading
            eyebrow="Step-by-Step Flow"
            title="From Machine Signal to"
            highlight="Daily Action"
            description="Built so plant teams always have accurate, trustworthy data for quality checks, tracking, and reports."
          />
          <div className="mt-2 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {dataPipeline.map((item, index) => (
              <article
                key={item.title}
                className="relative rounded-2xl border border-slate-200 bg-white p-4"
              >
                <span className="text-xs font-black text-orange-500">
                  {item.step}
                </span>
                <h3 className="mt-2 text-lg font-black text-blue-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-5 text-slate-600">
                  {item.text}
                </p>
                {index < dataPipeline.length - 1 ? (
                  <ArrowRight
                    className="absolute -right-6 top-1/2 z-10 hidden text-blue-300 lg:block"
                    size={22}
                  />
                ) : null}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="aplos-grid bg-linear-to-br from-blue-950 via-blue-900 to-blue-700 py-14">
        <Container>
          {/* HEADING */}

          <SectionHeading
            center
            light
            eyebrow="Deployment Options"
            title="Choose How You Want to"
            highlight="Run the System"
            description="Run everything privately inside your factory network, access it securely online, or combine both."
          />

          {/* CARDS */}

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {deploymentModes.map((mode) => {
              const Icon = mode.icon;

              return (
                <article
                  key={mode.title}
                  className="
              group
              flex h-full flex-col
              rounded-3xl
              border border-gray-300/70
              bg-white
              p-6
              

  
            "
                >
                  {/* ICON */}

                  <span
                    className="
                flex h-12 w-12
                items-center justify-center
                rounded-2xl
                bg-blue-50
                text-blue-600
               
              "
                  >
                    <Icon size={23} />
                  </span>

                  {/* TITLE */}

                  <h3 className="mt-5 text-2xl font-black leading-tight text-blue-950">
                    {mode.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {mode.text}
                  </p>

                  {/* BEST FIT */}

                  <div className="mt-auto pt-6">
                    <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                      <p className="text-[11px] font-black uppercase tracking-[0.16em] text-blue-600">
                        Best Fit
                      </p>

                      <p className="mt-2 text-sm font-medium leading-6 text-blue-950">
                        {mode.bestFor}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* <section className="py-12">
        <Container>
          <SectionHeading
            eyebrow="Engineering Stack"
            title="Practical Industrial"
            highlight="Technology Stack"
            description="A focused stack for edge connectivity, data handling, APIs, dashboards and plant-ready deployment."
          />
          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {techStack.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-4 text-center transition hover:-translate-y-0.5 hover:border-blue-300"
                >
                  <Icon className="mx-auto text-blue-700" />
                  <p className="mt-3 text-sm font-black text-blue-950">
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section> */}

      <section className="bg-slate-50 py-12">
        <Container>
          <SectionHeading
            eyebrow="Built for Factories"
            title="Reliable, Safe, and Ready to"
            highlight="Grow With Your Plant"
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {technologyHighlights.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Reliability & Data Safety"
                title="Keep Factory Data"
                highlight="Accurate & Safe"
                description="Your testing, production, and quality records stay dependable, traceable, and controlled."
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {reliabilityFeatures.map((item) => (
                <FeatureCard key={item.title} {...item} compact />
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {technologyBenefits.map((item) => (
              <FeatureCard key={item.title} {...item} compact />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Simple. Reliable. Factory-Ready."
        text="Let’s discuss the simplest way to connect your machines, test stations, and daily reporting."
        button="Book a Live Demo"
      />
    </main>
  );
}

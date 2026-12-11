import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";

const About = lazy(() => import("../pages/About"));
const Solutions = lazy(() => import("../pages/Solutions"));
const DigiQA = lazy(() => import("../pages/DigiQA"));
const TestRig = lazy(() => import("../pages/TestRig"));
const Industries = lazy(() => import("../pages/Industries"));
const Technology = lazy(() => import("../pages/Technology"));
const CaseStudies = lazy(() => import("../pages/CaseStudies"));
const Contact = lazy(() => import("../pages/Contact"));
const NotFound = lazy(() => import("../pages/NotFound"));

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-6 py-20">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="h-8 w-8 animate-spin rounded-full border-3 border-slate-200 border-t-blue-600" />
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">
          Loading Page...
        </p>
      </div>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="solutions" element={<Solutions />} />
          <Route path="test-rig" element={<TestRig />} />
          <Route path="digiqa" element={<DigiQA />} />
          <Route path="industries" element={<Industries />} />
          <Route path="technology" element={<Technology />} />
          <Route path="case-studies" element={<CaseStudies />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

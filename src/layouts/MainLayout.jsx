import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import ScrollToTop from "../components/common/ScrollToTop";
import SEO from "../components/common/SEO";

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

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <SEO />
      <ScrollToTop />
      <Header />
      <Suspense fallback={<RouteFallback />}>
        <Outlet />
      </Suspense>
      <Footer />
    </div>
  );
}

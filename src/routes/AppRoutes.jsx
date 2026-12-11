import { lazy } from "react";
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

export default function AppRoutes() {
  return (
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
  );
}

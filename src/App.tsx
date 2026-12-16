import { Suspense, lazy, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { CategoriesIndex, CategoryPage } from "./pages/Categories";

const Simulations = lazy(() => import("./pages/Simulations"));
const SimulationDetail = lazy(() => import("./pages/SimulationDetail"));
const C = (n: "About" | "WhyUs" | "FAQ" | "Disclaimer" | "Contact" | "Privacy" | "Terms") => lazy(() => import("./pages/Content").then((m) => ({ default: m[n] })));
const About = C("About"), WhyUs = C("WhyUs"), FAQ = C("FAQ"), Disclaimer = C("Disclaimer"), Contact = C("Contact"), Privacy = C("Privacy"), Terms = C("Terms");
const Feedback = lazy(() => import("./pages/Forms").then((m) => ({ default: m.Feedback })));
const RequestSimulation = lazy(() => import("./pages/Forms").then((m) => ({ default: m.RequestSimulation })));
const TrackTopicsPage = lazy(() => import("./pages/Tracks").then((m) => ({ default: m.TrackTopicsPage })));
const Labs3DPage = lazy(() => import("./pages/Tracks").then((m) => ({ default: m.Labs3DPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main id="main" className="flex-1">
        <Suspense fallback={<div className="container-x py-24 text-center text-muted" role="status">Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cbse-simulations" element={<TrackTopicsPage title="CBSE Simulations" intro="Interactive Physics simulations aligned with the CBSE curriculum." path="/cbse-simulations" />} />
            <Route path="/jee-mains-neet" element={<TrackTopicsPage title="JEE Mains/NEET" intro="Concept-building Physics simulations for JEE Mains and NEET preparation." path="/jee-mains-neet" />} />
            <Route path="/jee-advanced-olympiad" element={<TrackTopicsPage title="JEE Advanced + Olympiad" intro="Deep-dive Physics simulations for JEE Advanced and Olympiad problem solving." path="/jee-advanced-olympiad" />} />
            <Route path="/3d-labs" element={<Labs3DPage />} />
            <Route path="/simulations" element={<Simulations />} />
            <Route path="/simulations/:slug" element={<SimulationDetail />} />
            <Route path="/categories" element={<CategoriesIndex />} />
            <Route path="/categories/:id" element={<CategoryPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/why-luvuphysics" element={<WhyUs />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/request-simulation" element={<RequestSimulation />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

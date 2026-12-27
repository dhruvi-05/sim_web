import { Suspense, lazy, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { CategoriesIndex, CategoryPage } from "./pages/Categories";

const Simulations = lazy(() => import("./pages/Simulations"));
const SimulationDetail = lazy(() => import("./pages/SimulationDetail"));
const C = (n: "WhyUs" | "FAQ" | "Disclaimer" | "Privacy" | "Terms") => lazy(() => import("./pages/Content").then((m) => ({ default: m[n] })));
const WhyUs = C("WhyUs"), FAQ = C("FAQ"), Disclaimer = C("Disclaimer"), Privacy = C("Privacy"), Terms = C("Terms");
const Login = lazy(() => import("./pages/Account").then((m) => ({ default: m.Login })));
const Account = lazy(() => import("./pages/Account").then((m) => ({ default: m.Account })));
const ResetPassword = lazy(() => import("./pages/Account").then((m) => ({ default: m.ResetPassword })));
const Pricing = lazy(() => import("./pages/Pricing").then((m) => ({ default: m.Pricing })));
const FreeDemo = lazy(() => import("./pages/Pricing").then((m) => ({ default: m.FreeDemo })));
const RefundPolicy = lazy(() => import("./pages/Pricing").then((m) => ({ default: m.RefundPolicy })));
const Feedback = lazy(() => import("./pages/Forms").then((m) => ({ default: m.Feedback })));
const RequestSimulation = lazy(() => import("./pages/Forms").then((m) => ({ default: m.RequestSimulation })));
const ComplexConceptsPage = lazy(() => import("./pages/Tracks").then((m) => ({ default: m.ComplexConceptsPage })));
const ComplexConceptsCategoryPage = lazy(() => import("./pages/Tracks").then((m) => ({ default: m.ComplexConceptsCategoryPage })));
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
            <Route path="/3d-labs" element={<Labs3DPage />} />
            <Route path="/complex-concepts" element={<ComplexConceptsPage />} />
            <Route path="/complex-concepts/:id" element={<ComplexConceptsCategoryPage />} />
            <Route path="/simulations" element={<Simulations />} />
            <Route path="/simulations/:slug" element={<SimulationDetail />} />
            <Route path="/categories" element={<CategoriesIndex />} />
            <Route path="/categories/:id" element={<CategoryPage />} />
            <Route path="/why-luvuphysics" element={<WhyUs />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/request-simulation" element={<RequestSimulation />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/free-demo" element={<FreeDemo />} />
            <Route path="/login" element={<Login />} />
            <Route path="/account" element={<Account />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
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

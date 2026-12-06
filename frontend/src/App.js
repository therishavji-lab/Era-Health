import { Component, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CallbackModal from "@/components/CallbackModal";
import JobsModal from "@/components/JobsModal";
import { CallbackContext } from "@/context/CallbackContext";
import { AuthProvider } from "@/context/AuthContext";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";
import ServiceList from "@/pages/ServiceList";

class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-porcelain p-10 text-center">
          <p className="font-serif text-2xl text-teal-900">
            Something went wrong. Please refresh the page.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash && hash !== "#enquiry" ? document.getElementById(hash.slice(1)) : null;
    if (!target) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const timer = setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    return () => clearTimeout(timer);
  }, [pathname, hash]);
  return null;
}

function App() {
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [jobs, setJobs] = useState({ open: false, tab: "find" });
  const openCallback = () => setCallbackOpen(true);
  const openJobs = (tab = "find") => setJobs({ open: true, tab });

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <ErrorBoundary>
      <AuthProvider>
      <CallbackContext.Provider value={{ openCallback, openJobs }}>
        <BrowserRouter>
          <ScrollToTop />
          <Toaster position="top-center" richColors closeButton />
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/ndis" element={<ServiceList kind="ndis" />} />
            <Route path="/services/dva" element={<ServiceList kind="dva" />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <Footer />
          <CallbackModal open={callbackOpen} onOpenChange={setCallbackOpen} />
          <JobsModal
            open={jobs.open}
            initialTab={jobs.tab}
            onOpenChange={(v) => setJobs((s) => ({ ...s, open: v }))}
          />
        </BrowserRouter>
      </CallbackContext.Provider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;

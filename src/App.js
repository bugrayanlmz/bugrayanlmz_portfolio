import React, { Suspense, lazy, useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Sidebar from "./components/Sidebar";
import About from "./components/About";
import Journey from "./components/Journey";
import Projects from "./components/Projects";
import ProjectDetail from "./components/ProjectDetail";
import Writing from "./components/Writing";
import Trips from "./components/Trips";
import NotFound from "./components/NotFound";
import "./App.css";

// The glass menu is only downloaded on phones
const MobileMenu = lazy(() => import("./components/MobileMenu"));
const MOBILE_QUERY = "(max-width: 768px)";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_QUERY).matches
  );

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return isMobile;
}

function AppContent() {
  const isMobile = useIsMobile();
  const location = useLocation();

  // Start each page at the top (e.g. opening a project from further down the list)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Get current path to determine active section
  const getActiveSection = () => {
    // First path segment, so /projects/<slug> still highlights "projects"
    const section = location.pathname.split("/")[1];
    return section || "about";
  };

  // The writing page uses its own two-pane layout
  const isWritingPage =
    location.pathname === "/writing" ||
    location.pathname.startsWith("/writing/");

  // Soft colored background glow, per section (not on Home or Writing)
  const GLOW_SECTIONS = ["projects", "journey", "trips"];
  const section = location.pathname.split("/")[1];
  const glowClass = GLOW_SECTIONS.includes(section)
    ? `page-glow page-glow--${section}`
    : "";

  return (
    <div className="app">
      {isMobile ? (
        <Suspense fallback={<header className="mobile-bar" />}>
          <MobileMenu activeSection={getActiveSection()} />
        </Suspense>
      ) : (
        <Sidebar activeSection={getActiveSection()} />
      )}

      <main
        className={`main-container ${
          isWritingPage ? "main-container--writing" : ""
        } ${glowClass}`}
      >
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/writing/:slug?" element={<Writing />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

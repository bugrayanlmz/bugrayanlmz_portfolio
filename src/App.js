import React, { useEffect, useState } from "react";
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

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Start each page at the top (e.g. opening a project from further down the list)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const toggleSidebar = () => {
    setSidebarOpen((open) => !open);
  };

  const handleSectionChange = () => {
    if (window.innerWidth <= 768) {
      setSidebarOpen(false);
    }
  };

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
      <button
        type="button"
        className={`menu-toggle ${sidebarOpen ? "active" : ""}`}
        onClick={toggleSidebar}
        aria-label={sidebarOpen ? "Close menu" : "Open menu"}
        aria-expanded={sidebarOpen}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <Sidebar
        activeSection={getActiveSection()}
        onSectionChange={handleSectionChange}
        isOpen={sidebarOpen}
      />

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

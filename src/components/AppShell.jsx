"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import BackToTop from "./BackToTop.jsx";
import Loader from "./Loader.jsx";

// AppShell wraps every page: Navbar + Footer are shown everywhere, plus a
// brief loading splash on first load and a smooth scroll-to-top whenever
// the route changes. This replaces what App.jsx used to do with
// react-router's <Routes> — in the App Router, route switching is handled
// by the file system instead, so this component only needs the "chrome"
// around whichever page is currently rendered as `children`.
export default function AppShell({ children }) {
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  // Brief loading animation on first app boot.
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  // Smooth-scroll to the top of the page every time the route changes.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  if (loading) return <Loader />;

  return (
    <div className="app-shell">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <BackToTop />
    </div>
  );
}

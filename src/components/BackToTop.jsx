"use client";

import React, { useState, useEffect } from "react";

// Floating button that appears after scrolling down, and smooth-scrolls
// back to the top of the page when clicked.
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button className="back-to-top" onClick={scrollToTop} aria-label="Back to top">
      <i className="fa-solid fa-arrow-up"></i>
    </button>
  );
}

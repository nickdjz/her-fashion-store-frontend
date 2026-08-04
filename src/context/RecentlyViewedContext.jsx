"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// RecentlyViewedContext keeps track of the last products a shopper opened
// on the Product Details page, so the Account > Recently Viewed page can
// show them again later.
const RecentlyViewedContext = createContext();

const MAX_RECENTLY_VIEWED = 12;

// Custom hook so components can just call useRecentlyViewed() instead of
// importing useContext + RecentlyViewedContext every time.
export function useRecentlyViewed() {
  return useContext(RecentlyViewedContext);
}

export function RecentlyViewedProvider({ children }) {
  // Load any saved history from localStorage on first render.
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("hers-recently-viewed");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Whenever the history changes, save it to localStorage.
  useEffect(() => {
    localStorage.setItem(
      "hers-recently-viewed",
      JSON.stringify(recentlyViewed)
    );
  }, [recentlyViewed]);

  // Push a product to the front of the list, removing any earlier
  // occurrence and capping the total length.
  const addRecentlyViewed = (productId) => {
    setRecentlyViewed((prev) => {
      const withoutDuplicate = prev.filter((id) => id !== productId);
      return [productId, ...withoutDuplicate].slice(0, MAX_RECENTLY_VIEWED);
    });
  };

  const clearRecentlyViewed = () => setRecentlyViewed([]);

  const value = {
    recentlyViewed,
    addRecentlyViewed,
    clearRecentlyViewed,
  };

  return (
    <RecentlyViewedContext.Provider value={value}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}

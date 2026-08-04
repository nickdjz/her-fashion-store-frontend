import React from "react";

// Full-screen loading animation shown briefly while the app boots up.
export default function Loader() {
  return (
    <div className="loader">
      <div className="loader__ring"></div>
      <p className="loader__text">Her's</p>
    </div>
  );
}

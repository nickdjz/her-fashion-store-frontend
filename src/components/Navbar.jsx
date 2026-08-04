"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import SearchBar from "./SearchBar.jsx";

// Glassmorphism navbar: logo, nav links, search, cart badge, account area,
// and a responsive hamburger menu for tablet/mobile.
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { cartCount } = useCart();
  const { user, isLoggedIn, logout } = useAuth();
  const router = useRouter();
  const profileRef = useRef(null);

  // Add extra shadow/blur once the user scrolls down a bit.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the profile dropdown when clicking anywhere outside it.
  useEffect(() => {
    const onClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  // Close the mobile menu whenever a link is tapped.
  const closeMenu = () => setMenuOpen(false);

  // When a search is submitted, jump to the Products page with a query param.
  const handleSearch = (term) => {
    router.replace(`/products?search=${encodeURIComponent(term)}`);
    closeMenu();
  };

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    closeMenu();
    router.push("/");
  };

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <Link href="/" className="navbar__logo" onClick={closeMenu}>
          Her<span>'s</span>
        </Link>

        {/* Desktop links */}
        <nav className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
          <Link href="/" onClick={closeMenu}>Home</Link>
          <Link href="/products" onClick={closeMenu}>Products</Link>

          {/* Search bar shows inside the mobile menu too */}
          <div className="navbar__mobile-search">
            <SearchBar onSearch={handleSearch} />
          </div>

          {/* Auth links inside the mobile menu for small screens */}
          <div className="navbar__mobile-auth">
            {isLoggedIn ? (
              <>
                <Link href="/account" onClick={closeMenu}>My Profile</Link>
                <Link href="/orders" onClick={closeMenu}>My Orders</Link>
                <a href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }}>Logout</a>
              </>
            ) : (
              <>
                <Link href="/account" onClick={closeMenu}>Login</Link>
                <Link href="/account?mode=register" onClick={closeMenu}>Register</Link>
              </>
            )}
          </div>
        </nav>

        <div className="navbar__right">
          {/* Search bar (desktop, inline) */}
          <div className="navbar__search-desktop">
            <SearchBar onSearch={handleSearch} />
          </div>

          {/* Cart icon with live item count */}
          <Link href="/cart" className="navbar__icon-btn" aria-label="Cart" onClick={closeMenu}>
            <i className="fa-solid fa-bag-shopping"></i>
            {cartCount > 0 && <span className="navbar__badge">{cartCount}</span>}
          </Link>

          {/* Account area: profile dropdown when logged in, Login/Register when not */}
          {isLoggedIn ? (
            <div className="navbar__profile" ref={profileRef}>
              <button
                className="navbar__profile-btn"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-haspopup="true"
                aria-expanded={profileOpen}
              >
                <i className="fa-solid fa-circle-user"></i>
                <span className="navbar__profile-name">{user.name}</span>
                <i className={`fa-solid fa-chevron-down navbar__profile-caret ${profileOpen ? "is-open" : ""}`}></i>
              </button>

              {profileOpen && (
                <div className="navbar__profile-menu fade-in">
                  <Link href="/account" onClick={() => setProfileOpen(false)}>
                    <i className="fa-solid fa-user"></i> My Profile
                  </Link>
                  <Link href="/orders" onClick={() => setProfileOpen(false)}>
                    <i className="fa-solid fa-box-open"></i> My Orders
                  </Link>
                  <button onClick={handleLogout}>
                    <i className="fa-solid fa-right-from-bracket"></i> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="navbar__auth-buttons">
              <Link href="/account" className="btn btn--outline navbar__auth-btn">
                Login
              </Link>
              <Link
                href="/account?mode=register"
                className="btn btn--gradient navbar__auth-btn"
              >
                Register
              </Link>
            </div>
          )}

          {/* Hamburger toggle (mobile/tablet) */}
          <button
            className={`navbar__hamburger ${menuOpen ? "is-active" : ""}`}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

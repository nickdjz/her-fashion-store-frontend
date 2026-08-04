"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../../context/AuthContext.jsx";
import { SignIn, SignUp } from "@clerk/nextjs";

// The Account menu shown on the left once someone is signed in. Each item
// routes to its own dedicated page rendered via {children} below.
const menuItems = [
  { to: "/account", label: "Profile", icon: "fa-user" },
  { to: "/account/addresses", label: "Addresses", icon: "fa-location-dot" },
  { to: "/account/orders", label: "My Orders", icon: "fa-box-open" },
  {
    to: "/account/payment-history",
    label: "Payment History",
    icon: "fa-receipt",
  },
  { to: "/account/wishlist", label: "Wishlist", icon: "fa-heart" },
  {
    to: "/account/recently-viewed",
    label: "Recently Viewed",
    icon: "fa-clock-rotate-left",
  },
  {
    to: "/account/customer-service",
    label: "Customer Service",
    icon: "fa-headset",
  },
];

// Next.js requires any component using useSearchParams() to sit inside a
// Suspense boundary. The actual gate/dashboard logic lives in
// AccountLayoutContent below; this default export just adds that boundary.
export default function AccountLayout({ children }) {
  return (
    <Suspense fallback={<div className="account-page section" />}>
      <AccountLayoutContent>{children}</AccountLayoutContent>
    </Suspense>
  );
}

function AccountLayoutContent({ children }) {
  const pathname = usePathname();
  const { user, isLoggedIn, logout } = useAuth();

  // ---------- Signed-in view: sidebar menu + whichever sub-page is active ----------
  if (isLoggedIn) {
    return (
      <div className="account-page account-page--dashboard section">
        <aside className="account-sidebar fade-in">
          <div className="account-sidebar__user">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt="Profile"
                className="account-sidebar__avatar"
              />
            ) : (
              <i className="fa-solid fa-circle-user"></i>
            )}
            <div>
              <p className="account-sidebar__name">{user.name}</p>
              <p className="account-sidebar__email">{user.email}</p>
            </div>
          </div>

          <nav className="account-sidebar__nav">
            {menuItems.map((item) => (
              <Link
                key={item.to}
                href={item.to}
                className={`account-sidebar__link ${pathname === item.to ? "active" : ""}`}
              >
                <i className={`fa-solid ${item.icon}`}></i>
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            className="btn btn--outline btn--ripple account-sidebar__logout"
            onClick={logout}
          >
            <i className="fa-solid fa-right-from-bracket"></i> Log Out
          </button>
        </aside>

        <div className="account-content fade-in">{children}</div>
      </div>
    );
  }

  // ---------- Signed-out view: show Clerk's sign-in or sign-up flow ----------
  if (pathname === "/account/sign-up") {
    return (
      <div className="account-page section">
        <SignUp routing="hash" signInUrl="/account" redirectUrl="/account" />
      </div>
    );
  }

  return (
    <div className="account-page section">
      <SignIn
        routing="hash"
        signUpUrl="/account/sign-up"
        redirectUrl="/account"
      />
    </div>
  );
}

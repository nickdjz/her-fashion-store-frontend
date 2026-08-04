"use client";

import React, { createContext, useContext, useState } from "react";
import {
  useAuth as useClerkAuth,
  useUser,
  useSignIn,
  useSignUp,
  useClerk,
} from "@clerk/nextjs";

// AuthContext wraps Clerk so the rest of the app (Navbar, Account page,
// etc.) reads/calls the same simple shape it always has — `user`,
// `isLoggedIn`, `login`, `register`, `logout` — without every component
// needing to know about Clerk directly.
//
// Clerk owns name/email/password + sessions. Avatar and saved addresses
// aren't Clerk fields, so (same as before) they're kept in localStorage,
// namespaced per Clerk user id.
const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

// True once a real Clerk publishable key is present. Without this, Clerk's
// hooks (useSignIn/useSignUp) sit at isLoaded=false forever, which used to
// surface as a generic, misleading "Still loading — please try again."
// no matter how long you waited. This lets login/register throw a message
// that actually points at the fix instead.
const clerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
const CLERK_CONFIGURED = Boolean(clerkKey) && !clerkKey.includes("your-key-here");
const CLERK_NOT_CONFIGURED_MSG =
  "Sign in isn't set up yet — add your Clerk publishable key to .env.local (see README) and restart the dev server.";

function loadExtras(userId) {
  if (typeof window === "undefined") return { avatar: null, addresses: [] };
  try {
    const saved = localStorage.getItem(`hers-profile-extras-${userId}`);
    return saved ? JSON.parse(saved) : { avatar: null, addresses: [] };
  } catch (e) {
    return { avatar: null, addresses: [] };
  }
}

function saveExtras(userId, extras) {
  localStorage.setItem(`hers-profile-extras-${userId}`, JSON.stringify(extras));
}

function buildUser(clerkUser) {
  if (!clerkUser) return null;
  const extras = loadExtras(clerkUser.id);
  const name =
    [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") ||
    clerkUser.primaryEmailAddress?.emailAddress?.split("@")[0] ||
    "Shopper";
  return {
    id: clerkUser.id,
    email: clerkUser.primaryEmailAddress?.emailAddress || "",
    name,
    avatar: extras.avatar,
    addresses: extras.addresses,
  };
}

export function AuthProvider({ children }) {
  const { isSignedIn, isLoaded: authLoaded } = useClerkAuth();
  const { user: clerkUser, isLoaded: userLoaded } = useUser();
  const { signIn, setActive: setActiveFromSignIn, isLoaded: signInLoaded } = useSignIn();
  const { signUp, setActive: setActiveFromSignUp, isLoaded: signUpLoaded } = useSignUp();
  const { signOut } = useClerk();

  // Bumping this forces a re-render when avatar/addresses change, since
  // those live outside Clerk's own state (in localStorage).
  const [, setExtrasVersion] = useState(0);

  const loading = !authLoaded || !userLoaded;
  const user = isSignedIn ? buildUser(clerkUser) : null;

  // Real Clerk login.
  const login = async ({ email, password }) => {
    if (!CLERK_CONFIGURED) throw new Error(CLERK_NOT_CONFIGURED_MSG);
    if (!signInLoaded) throw new Error("Still loading — please try again.");
    const result = await signIn.create({ identifier: email, password });
    if (result.status === "complete") {
      await setActiveFromSignIn({ session: result.createdSessionId });
    } else {
      // Clerk can ask for extra verification steps (2FA, etc.) depending on
      // your dashboard settings — this demo assumes plain email+password.
      throw new Error("Additional verification is required for this account.");
    }
  };

  // Step 1 of registration: create the account, then Clerk emails a 6-digit
  // code. The account isn't active until that code is confirmed below.
  const register = async ({ name, email, password }) => {
    if (!CLERK_CONFIGURED) throw new Error(CLERK_NOT_CONFIGURED_MSG);
    if (!signUpLoaded) throw new Error("Still loading — please try again.");
    const [firstName, ...rest] = name.trim().split(" ");
    const lastName = rest.join(" ");
    await signUp.create({
      emailAddress: email,
      password,
      firstName,
      ...(lastName ? { lastName } : {}),
    });
    await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
    return { needsEmailConfirmation: true };
  };

  // Step 2 of registration: the person enters the code Clerk emailed them.
  const verifyRegistration = async (code) => {
    if (!signUpLoaded) throw new Error("Still loading — please try again.");
    const result = await signUp.attemptEmailAddressVerification({ code });
    if (result.status === "complete") {
      await setActiveFromSignUp({ session: result.createdSessionId });
    } else {
      throw new Error("That code didn't work — check it and try again.");
    }
  };

  const logout = async () => {
    await signOut();
  };

  // Name lives in Clerk; update it there directly.
  const updateProfile = async (updates) => {
    if (!clerkUser) return;
    if (updates.name) {
      const [firstName, ...rest] = updates.name.trim().split(" ");
      await clerkUser.update({ firstName, lastName: rest.join(" ") });
    }
    if (updates.email) {
      // Changing the primary email needs Clerk's own email-change +
      // verification flow — surfacing this clearly rather than doing
      // nothing silently. Ask me to wire this up if you need it.
      throw new Error("Email changes need Clerk's email-change verification flow — not wired up yet.");
    }
  };

  // ---- Profile extras (avatar, addresses) — still local per user id ----
  const bumpExtras = (userId, extras) => {
    saveExtras(userId, extras);
    setExtrasVersion((v) => v + 1);
  };

  const updateAvatar = (dataUrl) => {
    if (!clerkUser) return;
    const extras = loadExtras(clerkUser.id);
    bumpExtras(clerkUser.id, { ...extras, avatar: dataUrl });
  };

  const addAddress = (address) => {
    if (!clerkUser) return;
    const extras = loadExtras(clerkUser.id);
    const addresses = extras.addresses || [];
    const newAddress = { id: `ADDR-${Date.now().toString().slice(-8)}`, ...address };
    if (addresses.length === 0) newAddress.isDefault = true;
    bumpExtras(clerkUser.id, { ...extras, addresses: [...addresses, newAddress] });
  };

  const updateAddress = (id, updates) => {
    if (!clerkUser) return;
    const extras = loadExtras(clerkUser.id);
    const updated = (extras.addresses || []).map((a) => (a.id === id ? { ...a, ...updates } : a));
    bumpExtras(clerkUser.id, { ...extras, addresses: updated });
  };

  const removeAddress = (id) => {
    if (!clerkUser) return;
    const extras = loadExtras(clerkUser.id);
    const remaining = (extras.addresses || []).filter((a) => a.id !== id);
    if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
      remaining[0] = { ...remaining[0], isDefault: true };
    }
    bumpExtras(clerkUser.id, { ...extras, addresses: remaining });
  };

  const setDefaultAddress = (id) => {
    if (!clerkUser) return;
    const extras = loadExtras(clerkUser.id);
    const updated = (extras.addresses || []).map((a) => ({ ...a, isDefault: a.id === id }));
    bumpExtras(clerkUser.id, { ...extras, addresses: updated });
  };

  const value = {
    user,
    isLoggedIn: !!isSignedIn,
    authConfigured: CLERK_CONFIGURED,
    loading,
    login,
    register,
    verifyRegistration,
    logout,
    updateProfile,
    updateAvatar,
    addAddress,
    updateAddress,
    removeAddress,
    setDefaultAddress,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

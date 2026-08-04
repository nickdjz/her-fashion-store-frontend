import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/account(.*)",
  "/account/sign-up(.*)",
]);

// This runs on every request so Clerk can attach the signed-in user's
// session (if any) before your pages render. Every route in this app is
// public (no route is force-protected here) — pages individually check
// isLoggedIn/useAuth() and show a login form instead of gating at the
// middleware level, matching how the app worked before.
export default clerkMiddleware((auth, req) => {
  if (isPublicRoute(req)) {
    return;
  }

  void auth;
});

export const config = {
  matcher: [
    // Run on everything except Next.js internals and static files.
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};

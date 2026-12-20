"use client";

import dynamic from "next/dynamic";

const ScrollProgressBar = dynamic(
  () => import("@/lib/motion").then((m) => m.ScrollProgressBar),
  { ssr: false }
);
const GlobalScrollReveal = dynamic(
  () => import("@/src/components/shared/GlobalScrollReveal").then((m) => m.GlobalScrollReveal),
  { ssr: false }
);
const GlobalStatusToaster = dynamic(
  () => import("@/src/components/shared/UiverseStatusToast").then((m) => m.GlobalStatusToaster),
  { ssr: false }
);
const GlobalCommandCenterUniversal = dynamic(
  () => import("@/src/components/shared/GlobalCommandCenter").then((m) => m.GlobalCommandCenterUniversal),
  { ssr: false }
);
const MobileBottomNav = dynamic(
  () => import("@/src/components/layout/MobileBottomNav").then((m) => m.MobileBottomNav),
  { ssr: false }
);
const CookieConsentManager = dynamic(
  () => import("@/src/components/privacy/CookieConsentManager").then((m) => m.CookieConsentManager),
  { ssr: false }
);
const WelcomeToast = dynamic(
  () => import("@/src/components/auth/WelcomeToast").then((m) => m.WelcomeToast),
  { ssr: false }
);
const FaviconSync = dynamic(
  () => import("@/src/components/shared/FaviconSync").then((m) => m.FaviconSync),
  { ssr: false }
);
const LoginRequiredModal = dynamic(
  () => import("@/src/components/auth/LoginRequiredModal").then((m) => m.LoginRequiredModal),
  { ssr: false }
);

export function ClientTopScrollProgress() {
  return <ScrollProgressBar />;
}

export function ClientRootOverlays() {
  return (
    <>
      <GlobalScrollReveal />
      <GlobalStatusToaster />
      <GlobalCommandCenterUniversal />
      <MobileBottomNav />
      <CookieConsentManager />
      <WelcomeToast />
      <FaviconSync />
      <LoginRequiredModal />
    </>
  );
}

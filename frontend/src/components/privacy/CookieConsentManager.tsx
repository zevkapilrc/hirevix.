"use client";

import React from "react";
import { CookieConsentBanner } from "./CookieConsentBanner";
import { CookiePreferenceModal } from "./CookiePreferenceModal";

export function CookieConsentManager() {
  return (
    <>
      <CookieConsentBanner />
      <CookiePreferenceModal />
    </>
  );
}

export default CookieConsentManager;

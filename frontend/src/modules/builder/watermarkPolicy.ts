export const HIREVIX_STUDIO_WATERMARK_TEXT = "Hirevix Studio";

export interface AuthoritativeWatermarkState {
  isPro: boolean;
  planId: string;
  subscriptionState: string;
  watermarkText: string;
  isVerified: boolean;
}

/**
 * Pure security-enforced rule determining whether a rendered or exported resume
 * must display the "Hirevix Studio" footer watermark.
 *
 * - Free, guest, expired, pending, or unverified sessions ALWAYS render the watermark
 *   even if client storage (localStorage / Zustand) was manually altered.
 * - Verified Pro sessions default ON (`true`) and allow toggling OFF (`false`).
 */
export function computeEffectiveShowWatermark(
  isPro: boolean,
  userPreference: boolean = true
): boolean {
  if (!isPro) return true;
  return userPreference !== false;
}

/**
 * Resolves display watermark text with strict brand normalization.
 */
export function resolveWatermarkText(_serverText?: string | null): string {
  return HIREVIX_STUDIO_WATERMARK_TEXT;
}

/**
 * Coerces a persisted or user-supplied watermark toggle preference under
 * authoritative subscription entitlement so Free tiers fail closed.
 */
export function sanitizeWatermarkPreference(
  isPro: boolean,
  requestedShowWatermark: boolean
): boolean {
  if (!isPro) return true;
  return Boolean(requestedShowWatermark);
}

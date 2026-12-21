export const HIREVIX_STUDIO_WATERMARK_TEXT = "Hirevix Studio";

export interface AuthoritativeWatermarkState {
  isPro: boolean;
  planId: string;
  subscriptionState: string;
  watermarkText: string;
  isVerified: boolean;
}

/**
 * Watermark policy:
 * - Free users: Hirevix Studio watermark is ALWAYS ON.
 * - Pro users: Watermark defaults to ON, and Pro users can toggle it OFF.
 */
export function computeEffectiveShowWatermark(
  isPro: boolean,
  userPreference: boolean = true
): boolean {
  if (!isPro) return true;
  return Boolean(userPreference);
}

/**
 * Resolves display watermark text with strict brand normalization.
 */
export function resolveWatermarkText(_serverText?: string | null): string {
  return HIREVIX_STUDIO_WATERMARK_TEXT;
}

/**
 * Sanitizes user watermark preference against plan entitlement.
 * Free users cannot disable the Hirevix Studio watermark.
 */
export function sanitizeWatermarkPreference(
  isPro: boolean,
  requestedShowWatermark: boolean
): boolean {
  if (!isPro) return true;
  return Boolean(requestedShowWatermark);
}

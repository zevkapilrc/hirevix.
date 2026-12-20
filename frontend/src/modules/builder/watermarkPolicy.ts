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
 * Permanent Free Tier exports professional PDFs WITHOUT any forced Hirevix watermark.
 * Both Free and Pro default to clean, watermark-free exports.
 */
export function computeEffectiveShowWatermark(
  _isPro: boolean,
  _userPreference: boolean = false
): boolean {
  return false;
}

/**
 * Resolves display watermark text with strict brand normalization.
 */
export function resolveWatermarkText(_serverText?: string | null): string {
  return HIREVIX_STUDIO_WATERMARK_TEXT;
}

/**
 * Never forces watermarks on Free or Pro exports.
 */
export function sanitizeWatermarkPreference(
  _isPro: boolean,
  _requestedShowWatermark: boolean
): boolean {
  return false;
}

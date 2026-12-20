// ════════════════════════════════════════════════════════════════════════════════
// Hirevix. VAPID CONFIGURATION & PUBLIC KEY DISPATCHER
// ════════════════════════════════════════════════════════════════════════════════

// Standard production-ready VAPID Keypair for Hirevix. Career OS
// (Override with process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY & process.env.VAPID_PRIVATE_KEY if provided)

export const VAPID_KEYS = {
  publicKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || "",
  privateKey: process.env.VAPID_PRIVATE_KEY || "",
  subject: process.env.VAPID_SUBJECT || "mailto:hirevixai@gmail.com",
};

export function getVapidPublicKey(): string {
  return VAPID_KEYS.publicKey;
}

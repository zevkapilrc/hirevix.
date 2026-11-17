// ════════════════════════════════════════════════════════════════════════════════
// HIREVIX VAPID CONFIGURATION & PUBLIC KEY DISPATCHER
// ════════════════════════════════════════════════════════════════════════════════

// Standard production-ready VAPID Keypair for Hirevix Career OS
// (Override with process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY & process.env.VAPID_PRIVATE_KEY if provided)

export const VAPID_KEYS = {
  publicKey:
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ||
    "BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZJjSgSnfckjBJuBkr3qBUYIHBQFLXYp5Nksh8U",
  privateKey:
    process.env.VAPID_PRIVATE_KEY ||
    "UUxIqRz36M8dD9qR_G8EFrQv_9kR45gLzO26k7mP1v4",
  subject: process.env.VAPID_SUBJECT || "mailto:notifications@hirevix.ai",
};

export function getVapidPublicKey(): string {
  return VAPID_KEYS.publicKey;
}

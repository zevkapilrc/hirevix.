// ═══════════════════════════════════════════════════════════════
// elevenLabsService - Text-To-Speech audio synthesis wrapper
// Synthesizes interviewer questions into high-fidelity voice.
// Includes audio caching for common question templates to optimize API cost.
// ═══════════════════════════════════════════════════════════════

const audioCache = new Map<string, string>();

export async function speak(text: string, voiceId: string = "21m00Tcm4TlvDq8ikWAM"): Promise<HTMLAudioElement | null> {
  const cacheKey = `${voiceId}:${text}`;
  
  if (audioCache.has(cacheKey)) {
    const audioUrl = audioCache.get(cacheKey)!;
    const audio = new Audio(audioUrl);
    return audio;
  }

  try {
    const res = await fetch("/api/interview/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, voiceId }),
    });

    const contentType = res.headers.get("content-type") || "";
    if (res.ok && contentType.includes("audio")) {
      const blob = await res.blob();
      const audioUrl = URL.createObjectURL(blob);
      audioCache.set(cacheKey, audioUrl);
      const audio = new Audio(audioUrl);
      return audio;
    }
  } catch (err) {
    console.warn("[elevenLabsService] TTS request failed or offline fallback:", err);
  }

  // Web Speech API fallback if server-side ElevenLabs is unavailable
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  }
  return null;
}

export const elevenLabsService = { speak };
export default elevenLabsService;

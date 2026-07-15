"use client";
import React, { useState, useEffect } from "react";
import { Mic, Video, VideoOff, MicOff, Play, Square, UserCheck, Sparkles, RefreshCw, BarChart, Settings } from "lucide-react";
import InterviewVisual from "@/src/components/visuals/InterviewVisual";

export default function InterviewArenaPage() {
  const [sessionActive, setSessionActive] = useState(false);
  const [selectedMode, setSelectedMode] = useState("System Design");
  const [eyeContact, setEyeContact] = useState(92);
  const [speakingSpeed, setSpeakingSpeed] = useState(130); // words/min
  const [fillerWords, setFillerWords] = useState(2);
  const [timer, setTimer] = useState(0);
  const [transcript, setTranscript] = useState<string[]>([]);
  const [streamReport, setStreamReport] = useState(false);

  // Timer simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (sessionActive) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
        
        // Randomly simulate real-time metrics shifting slightly
        setEyeContact((prev) => Math.min(100, Math.max(70, prev + (Math.random() > 0.5 ? 2 : -2))));
        setSpeakingSpeed((prev) => Math.min(180, Math.max(100, prev + (Math.random() > 0.5 ? 5 : -5))));
        if (Math.random() > 0.85) setFillerWords((prev) => prev + 1);
      }, 1000);
    } else {
      setTimer(0);
    }
    return () => clearInterval(interval);
  }, [sessionActive]);

  // Transcripts mock simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (sessionActive) {
      const mockPhrases = [
        "AI Recruiter: Welcome! Let's start with your approach to designing a real-time messaging pipeline.",
        "Candidate: Sure, I would base it on a publish-subscribe model using Redis or Kafka to decouple services.",
        "AI Recruiter: Good choice. How would you handle backpressure during peak load spikes?",
        "Candidate: I'd use rate-limiting middleware combined with an overflow queue like RabbitMQ to gracefully buffer spikes.",
      ];
      let phraseIdx = 0;
      setTranscript([mockPhrases[0]]);
      
      interval = setInterval(() => {
        phraseIdx = (phraseIdx + 1) % mockPhrases.length;
        setTranscript((prev) => [...prev, mockPhrases[phraseIdx]].slice(-4));
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [sessionActive]);

  const startSession = () => {
    setSessionActive(true);
    setStreamReport(false);
    setFillerWords(0);
  };

  const endSession = () => {
    setSessionActive(false);
    setStreamReport(true);
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Title Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
            <Mic size={12} style={{ color: "var(--burgundy-light)" }} />
            <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--burgundy-light)" }}>Interview Arena</span>
          </div>
          <h1 className="font-heading font-black text-4xl leading-none mb-3">
            Simulated <span className="text-gradient">Real-Time Mock Trials</span>
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "15px" }}>
            Face real-time voice and emotional response screening powered by Gemini streaming.
          </p>
        </div>
        
        {/* Mode Selector */}
        <div className="flex gap-1.5 flex-wrap">
          {["System Design", "Technical", "Behavioral", "HR", "Leadership"].map((mode) => (
            <button
              key={mode}
              onClick={() => !sessionActive && setSelectedMode(mode)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all"
              style={{
                background: selectedMode === mode ? "rgba(107,18,56,0.2)" : "rgba(255,255,255,0.02)",
                border: `1px solid ${selectedMode === mode ? "rgba(107,18,56,0.4)" : "rgba(255,255,255,0.05)"}`,
                color: selectedMode === mode ? "white" : "var(--text-muted)",
                cursor: sessionActive ? "not-allowed" : "pointer"
              }}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Interview Visual Preview */}
      {!sessionActive && (
        <div className="flex justify-center mb-6">
          <InterviewVisual compact />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left/Middle: Video & Recruiter Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* AI Recruiter Pane */}
            <div className="aspect-[4/3] rounded-2xl relative overflow-hidden flex flex-col items-center justify-center p-6" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-burgundy-light animate-ping" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white">AI Recruiter Profile</span>
              </div>
              
              {/* Recruiter Waveform or Avatar */}
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center border" style={{ background: "rgba(107,18,56,0.12)", borderColor: "rgba(107,18,56,0.3)" }}>
                  <UserCheck size={36} style={{ color: "var(--burgundy-light)" }} />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Director of Engineering AI</div>
                  <div className="text-[10px] uppercase font-bold tracking-widest mt-0.5" style={{ color: "var(--text-muted)" }}>Evaluating: {selectedMode}</div>
                </div>
              </div>
              
              {/* Voice waveform animation */}
              {sessionActive && (
                <div className="flex items-center gap-1 mt-6 h-8">
                  {[0.3, 0.9, 0.4, 0.8, 0.5, 0.95, 0.4, 0.7, 0.3].map((val, i) => (
                    <div
                      key={i}
                      className="w-1 bg-burgundy-light rounded-full transition-all duration-300"
                      style={{ height: `${val * 100}%`, animation: "pulse 1s infinite", animationDelay: `${i * 100}ms` }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Candidate Camera Feed Container */}
            <div className="aspect-[4/3] rounded-2xl relative overflow-hidden flex flex-col items-center justify-center" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
              {sessionActive ? (
                <div className="absolute inset-0 flex flex-col justify-between p-4">
                  <div className="flex justify-between items-center z-10">
                    <span className="text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded">Active Camera Feed</span>
                    <span className="text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded">Eye Contact Verified</span>
                  </div>
                  {/* Mock Camera Scan Overlay */}
                  <div className="absolute inset-0 border border-burgundy-light/20 animate-pulse pointer-events-none" />
                  <div className="mx-auto flex flex-col items-center gap-2 mt-auto pb-4">
                    <Video size={36} style={{ color: "var(--burgundy-light)" }} />
                    <span className="text-[10px] text-text-faint">WebRTC Stream Link Active</span>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <VideoOff size={32} style={{ color: "var(--text-faint)" }} />
                  <div className="text-xs" style={{ color: "var(--text-muted)" }}>Camera Stream Disabled</div>
                </div>
              )}
            </div>

          </div>

          {/* Live Transcript Panel */}
          <div className="p-5 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Live Transcript Stream</span>
              {sessionActive && <span className="text-[10px] font-bold font-numbers text-burgundy-light">{formatTime(timer)}</span>}
            </div>
            <div className="h-40 overflow-y-auto space-y-3 pr-2">
              {transcript.length > 0 ? (
                transcript.map((line, i) => (
                  <div key={i} className="text-xs leading-relaxed" style={{ color: line.startsWith("Candidate:") ? "var(--text-secondary)" : "var(--burgundy-light)" }}>
                    {line}
                  </div>
                ))
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-text-faint">
                  Transcript will stream here once simulation starts
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Pane: Controls, Real-time Metrics, Audit Report */}
        <div className="space-y-6">
          
          {/* Main Controls Panel */}
          <div className="p-6 rounded-2xl space-y-4" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Simulation Controls</span>
            
            {!sessionActive ? (
              <button
                onClick={startSession}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-bold cursor-pointer transition-all duration-200"
                style={{ background: "var(--burgundy)", color: "white", boxShadow: "0 0 20px rgba(107,18,56,0.4)" }}
              >
                <Play size={12} fill="currentColor" /> Initialize Simulation
              </button>
            ) : (
              <button
                onClick={endSession}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-bold cursor-pointer transition-all duration-200"
                style={{ background: "#ef4444", color: "white", boxShadow: "0 0 20px rgba(239,68,68,0.2)" }}
              >
                <Square size={12} fill="currentColor" /> End & Generate Audit
              </button>
            )}
          </div>

          {/* Real-time Bio-Metrics */}
          <div className="p-6 rounded-2xl space-y-4" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Real-time Biometrics</span>
            
            <div className="space-y-3.5">
              {[
                { label: "Eye Contact Score", val: `${eyeContact}%`, target: "90% Min" },
                { label: "Speaking Velocity", val: `${speakingSpeed} WPM`, target: "120-150 WPM" },
                { label: "Filler Words Detected", val: `${fillerWords}`, target: "0 Max" },
              ].map((m, i) => (
                <div key={i} className="flex justify-between items-center text-xs">
                  <div>
                    <div className="font-bold text-white">{m.label}</div>
                    <div className="text-[9px] text-text-faint">Target: {m.target}</div>
                  </div>
                  <span className="font-black font-numbers" style={{ color: "var(--burgundy-light)" }}>{m.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Completed Audit Report Display */}
          {streamReport && (
            <div className="p-6 rounded-2xl space-y-4 animate-fade-in" style={{ background: "rgba(34,197,94,0.05)", border: "1px solid rgba(34,197,94,0.2)" }}>
              <div className="flex items-center gap-2 text-[#22c55e]">
                <Sparkles size={14} />
                <span className="text-xs font-black uppercase tracking-widest">Report Available</span>
              </div>
              <p className="text-xs leading-relaxed text-text-secondary">
                Interview score is saved to your profile workspace.
              </p>
              <div className="flex justify-between items-center text-xs pt-2">
                <span className="font-bold text-white">Overall Standing</span>
                <span className="font-black text-[#22c55e]">Outstanding (86%)</span>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

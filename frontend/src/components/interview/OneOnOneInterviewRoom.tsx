"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
  PhoneOff,
  Send,
  RotateCcw,
  Captions,
  Award,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Clock,
  FileText,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import {
  playHrInterviewerAudio,
  stopInterviewerSpeech,
} from "@/src/modules/interview/services/onlineQuestionService";

export type HrRoundPersona = "hr_partner" | "hiring_manager" | "executive_panel";

export interface HrConversationTurn {
  speaker: "interviewer" | "candidate";
  text: string;
  stage: string;
  timestamp: string;
  silentNote?: string;
  turnScore?: number;
}

interface HrPersonaMeta {
  name: string;
  title: string;
  tenure: string;
}

interface HrEvaluationReport {
  overallScore: number;
  verdict: string;
  turnsCompleted: number;
  dimensions: {
    communication: number;
    roleAlignment: number;
    behavioralDepth: number;
    ownership: number;
  };
  strengths: string[];
  growthAreas: string[];
  turnBreakdown: Array<{
    turnNumber: number;
    stage: string;
    questionAsked: string;
    candidateAnswer: string;
    hrNote: string;
    score: number;
  }>;
  hrSummaryMemo: string;
}

interface OneOnOneInterviewRoomProps {
  candidateName: string;
  targetRole: string;
  companyStyle: string;
  experienceLevel?: string;
  persona?: HrRoundPersona;
  resumeSkills?: string[];
  enableCameraOnStart?: boolean;
  onExit?: () => void;
  onSessionCompleted?: (summary: {
    overallScore: number;
    verdict: string;
    turnsCount: number;
    role: string;
    persona: string;
  }) => void;
}

const DEFAULT_PERSONA_META: Record<HrRoundPersona, HrPersonaMeta> = {
  hr_partner: {
    name: "Maya Ramanathan",
    title: "Principal HR Business Partner",
    tenure: "12+ yrs Talent Leadership",
  },
  hiring_manager: {
    name: "Vikram Kulkarni",
    title: "VP of Engineering & Hiring Lead",
    tenure: "15+ yrs Systems Leadership",
  },
  executive_panel: {
    name: "Ananya Deshmukh",
    title: "Director of People & Strategy",
    tenure: "14+ yrs Executive Hiring",
  },
};

export function OneOnOneInterviewRoom({
  candidateName,
  targetRole,
  companyStyle,
  experienceLevel = "Mid-Senior",
  persona = "hr_partner",
  resumeSkills = [],
  enableCameraOnStart = false,
  onExit,
  onSessionCompleted,
}: OneOnOneInterviewRoomProps) {
  const [personaMeta, setPersonaMeta] = useState<HrPersonaMeta>(
    DEFAULT_PERSONA_META[persona] || DEFAULT_PERSONA_META.hr_partner
  );
  const [stageIndex, setStageIndex] = useState(0);
  const [totalStages, setTotalStages] = useState(6);
  const [stageLabel, setStageLabel] = useState("Opening & Career Story");
  const [followUpUsedOnStage, setFollowUpUsedOnStage] = useState(false);

  const [history, setHistory] = useState<HrConversationTurn[]>([]);
  const [interviewerStatus, setInterviewerStatus] = useState<
    "connecting" | "speaking" | "listening" | "thinking"
  >("connecting");
  const [isInterviewComplete, setIsInterviewComplete] = useState(false);

  // Audio / Video / Captions
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [mediaNotice, setMediaNotice] = useState<string | null>(null);
  const [isRecordingMic, setIsRecordingMic] = useState(false);

  // Draft reply & Call Timer
  const [draftAnswer, setDraftAnswer] = useState("");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Final Post-Call Report
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [finalReport, setFinalReport] = useState<HrEvaluationReport | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<any>(null);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);

  const currentInterviewerLine =
    [...history].reverse().find((t) => t.speaker === "interviewer")?.text || "";

  const nowTime = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  // Speak line cleanly helper
  const speakLine = (text: string) => {
    if (!voiceEnabled || !text) {
      setInterviewerStatus("listening");
      return;
    }
    setInterviewerStatus("speaking");
    playHrInterviewerAudio(text, audioRef, () => {
      setInterviewerStatus("listening");
    });
  };

  // Connect & start 1-on-1 HR interview session cleanly (React StrictMode safe)
  useEffect(() => {
    let cancelled = false;

    async function startCall() {
      try {
        const res = await fetch("/api/interview/hr-session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "start",
            persona,
            candidateName,
            targetRole,
            companyStyle,
            experienceLevel,
            resumeSkills,
          }),
        });
        const data = await res.json();
        if (cancelled) return;

        if (data?.persona) setPersonaMeta(data.persona);
        if (data?.totalStages) setTotalStages(data.totalStages);
        if (data?.stageLabel) setStageLabel(data.stageLabel);

        const openingText =
          data?.interviewerMessage ||
          `Hi, thanks for joining me today for this 1-on-1 ${targetRole} conversation. Could you introduce yourself briefly and share what draws you to this role?`;

        setHistory([
          {
            speaker: "interviewer",
            text: openingText,
            stage: data?.stageLabel || "Opening & Career Story",
            timestamp: nowTime(),
          },
        ]);
        speakLine(openingText);
      } catch {
        if (cancelled) return;
        const fallbackText = `Hi, welcome to our 1-on-1 ${targetRole} interview. Could you walk me through your background and what motivates you for this next role?`;
        setHistory([
          {
            speaker: "interviewer",
            text: fallbackText,
            stage: "Opening & Career Story",
            timestamp: nowTime(),
          },
        ]);
        setInterviewerStatus("listening");
      }
    }

    startCall();
    if (enableCameraOnStart) {
      toggleCamera();
    }

    return () => {
      cancelled = true;
      stopInterviewerSpeech();
      if (audioRef.current) {
        try {
          audioRef.current.pause();
        } catch {}
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Call clock
  useEffect(() => {
    if (finalReport) return;
    const t = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [finalReport]);

  // Attach webcam stream
  useEffect(() => {
    if (videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream]);

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach((tr) => tr.stop());
      }
    };
  }, [cameraStream]);

  // Auto-scroll transcript cleanly inside container
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [history]);

  const toggleCamera = async () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((tr) => tr.stop());
      setCameraStream(null);
      return;
    }
    try {
      setMediaNotice(null);
      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        setMediaNotice("Camera unavailable in this browser environment. Voice/Chat mode active.");
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: "user" },
        audio: false,
      });
      setCameraStream(stream);
    } catch {
      setMediaNotice("Camera access unavailable or declined. Continuing 1-on-1 audio interview.");
    }
  };

  const toggleMicrophone = () => {
    if (isRecordingMic) {
      try {
        recognitionRef.current?.stop();
      } catch {}
      setIsRecordingMic(false);
      return;
    }

    if (typeof window === "undefined") return;
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setMediaNotice("Speech recognition requires Chrome/Edge. You can type your response directly below.");
      return;
    }

    try {
      setMediaNotice(null);
      stopInterviewerSpeech();
      if (audioRef.current) {
        try {
          audioRef.current.pause();
        } catch {}
      }
      const rec = new SpeechRec();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = "en-US";
      const existingDraft = draftAnswer.trim();

      rec.onresult = (event: any) => {
        let spoken = "";
        for (let i = 0; i < event.results.length; i++) {
          spoken += event.results[i][0].transcript + " ";
        }
        const cleaned = spoken.trim();
        if (cleaned) {
          setDraftAnswer(existingDraft ? `${existingDraft} ${cleaned}` : cleaned);
        }
      };

      rec.onerror = () => {
        setIsRecordingMic(false);
        setMediaNotice("Microphone capture stopped. Check browser audio permissions or type your answer.");
      };
      rec.onend = () => setIsRecordingMic(false);

      recognitionRef.current = rec;
      rec.start();
      setIsRecordingMic(true);
    } catch {
      setMediaNotice("Unable to activate microphone right now.");
    }
  };

  const toggleVoiceMute = () => {
    if (voiceEnabled) {
      stopInterviewerSpeech();
      if (audioRef.current) {
        try {
          audioRef.current.pause();
        } catch {}
      }
      setInterviewerStatus("listening");
      setVoiceEnabled(false);
    } else {
      setVoiceEnabled(true);
      if (currentInterviewerLine) {
        setInterviewerStatus("speaking");
        playHrInterviewerAudio(currentInterviewerLine, audioRef, () =>
          setInterviewerStatus("listening")
        );
      }
    }
  };

  const handleSendCandidateTurn = async () => {
    const trimmed = draftAnswer.trim();
    if (!trimmed || interviewerStatus === "thinking" || isInterviewComplete) return;

    if (isRecordingMic) {
      try {
        recognitionRef.current?.stop();
      } catch {}
      setIsRecordingMic(false);
    }
    stopInterviewerSpeech();
    if (audioRef.current) {
      try {
        audioRef.current.pause();
      } catch {}
    }

    const candidateTurn: HrConversationTurn = {
      speaker: "candidate",
      text: trimmed,
      stage: stageLabel,
      timestamp: nowTime(),
    };

    const nextHistory = [...history, candidateTurn];
    setHistory(nextHistory);
    setDraftAnswer("");
    setInterviewerStatus("thinking");

    try {
      const res = await fetch("/api/interview/hr-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "respond",
          persona,
          candidateName,
          targetRole,
          companyStyle,
          experienceLevel,
          resumeSkills,
          stageIndex,
          candidateMessage: trimmed,
          history: nextHistory,
          followUpUsedOnStage,
        }),
      });
      const data = await res.json();

      // Attach silent note onto the candidate turn just evaluated (used post-call!)
      const annotatedHistory = nextHistory.map((item, idx) =>
        idx === nextHistory.length - 1
          ? {
              ...item,
              silentNote: data?.silentNote,
              turnScore: data?.turnScore,
            }
          : item
      );

      const nextStageIdx = Number(data?.nextStageIndex ?? stageIndex + 1);
      const nextLbl = data?.stageLabel || stageLabel;
      const hrText =
        data?.interviewerMessage ||
        "Thank you for sharing that context. Could you elaborate on the measurable impact of that work?";

      const hrTurn: HrConversationTurn = {
        speaker: "interviewer",
        text: hrText,
        stage: nextLbl,
        timestamp: nowTime(),
      };

      setHistory([...annotatedHistory, hrTurn]);
      setStageIndex(nextStageIdx);
      setStageLabel(nextLbl);
      setFollowUpUsedOnStage(Boolean(data?.followUpTriggered));
      setIsInterviewComplete(Boolean(data?.isInterviewComplete));

      speakLine(hrText);
    } catch {
      setMediaNotice("Connection hiccup while reaching interviewer engine. Please retry sending your response.");
      setInterviewerStatus("listening");
    }
  };

  const handleEndCallAndGenerateReport = async () => {
    stopInterviewerSpeech();
    if (audioRef.current) {
      try {
        audioRef.current.pause();
      } catch {}
    }
    if (cameraStream) {
      cameraStream.getTracks().forEach((tr) => tr.stop());
      setCameraStream(null);
    }
    setIsGeneratingReport(true);

    try {
      const res = await fetch("/api/interview/hr-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "evaluate_session",
          persona,
          candidateName,
          targetRole,
          companyStyle,
          experienceLevel,
          history,
        }),
      });
      const data = await res.json();
      if (data?.report) {
        setFinalReport(data.report);
        if (onSessionCompleted && data.report.turnsCompleted > 0) {
          onSessionCompleted({
            overallScore: data.report.overallScore,
            verdict: data.report.verdict,
            turnsCount: data.report.turnsCompleted,
            role: targetRole,
            persona: personaMeta.title,
          });
        }
      }
    } catch {
      setMediaNotice("Could not compile post-interview committee report.");
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const silentNotesCount = history.filter((h) => h.speaker === "candidate" && h.silentNote).length;

  // POST-INTERVIEW CONFIDENTIAL HR COMMITTEE REPORT VIEW
  if (finalReport) {
    return (
      <div
        id="hr-post-interview-report"
        className="scroll-mt-24 rounded-[28px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xl p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6E1EC] pb-5">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5F4A8B] to-[#000000] text-white flex items-center justify-center shadow-sm">
              <Award size={24} />
            </div>
            <div>
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                Confidential HR Debrief · {personaMeta.name}
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#28252D] m-0">
                1-on-1 Interview Assessment Report
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] text-center">
              <div className="text-[10px] font-mono uppercase text-[#575163]">Recommendation</div>
              <div className="text-xs font-extrabold text-[#28252D]">{finalReport.verdict}</div>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-gradient-to-br from-[#5F4A8B] to-[#000000] text-white text-center shadow-xs">
              <div className="text-[10px] font-mono uppercase text-white/80">Score</div>
              <div className="text-xl font-black">{finalReport.overallScore}%</div>
            </div>
            {onExit && (
              <button
                type="button"
                onClick={onExit}
                className="px-4 py-2.5 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#2A2563] transition cursor-pointer"
              >
                Close Report
              </button>
            )}
          </div>
        </div>

        <p className="text-sm text-[#575163] bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-4 m-0 leading-relaxed">
          <strong className="text-[#28252D]">HR Committee Memo:</strong> {finalReport.hrSummaryMemo}
        </p>

        {/* 4 Dimension Bars */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: "Communication & Presence", val: finalReport.dimensions.communication },
            { label: "Role & Context Alignment", val: finalReport.dimensions.roleAlignment },
            { label: "Behavioral STAR Evidence", val: finalReport.dimensions.behavioralDepth },
            { label: "Personal Ownership", val: finalReport.dimensions.ownership },
          ].map((dim) => (
            <div key={dim.label} className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC]">
              <div className="text-[11px] font-mono text-[#575163]">{dim.label}</div>
              <div className="text-2xl font-black text-[#28252D] mt-1">{dim.val}%</div>
              <div className="h-1.5 rounded-full bg-[#E8DFF0] mt-2 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#5F4A8B]"
                  style={{ width: `${Math.min(100, dim.val)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Strengths & Growth Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-[#CBE3D6] space-y-2">
            <div className="font-extrabold text-[#287A55] flex items-center gap-1.5">
              <CheckCircle2 size={15} />
              <span>Strong Signals Noted by HR</span>
            </div>
            <ul className="m-0 pl-4 space-y-1.5 text-emerald-950 leading-relaxed">
              {finalReport.strengths.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 border border-[#E6E1EC]/35 space-y-2">
            <div className="font-extrabold text-[#5F4A8B] flex items-center gap-1.5">
              <AlertCircle size={15} />
              <span>Coaching Calibration Before Real HR Rounds</span>
            </div>
            <ul className="m-0 pl-4 space-y-1.5 text-amber-950 leading-relaxed">
              {finalReport.growthAreas.map((g, i) => (
                <li key={i}>{g}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Turn-by-Turn Transcript & Private Interviewer Notes */}
        {finalReport.turnBreakdown.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-[#28252D] m-0 flex items-center gap-2">
              <FileText size={15} className="text-[#5F4A8B]" />
              <span>Turn-by-Turn Transcript & Interviewer Notes</span>
            </h4>
            <div className="space-y-3">
              {finalReport.turnBreakdown.map((item) => (
                <div
                  key={item.turnNumber}
                  className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-[#5F4A8B]">
                      Turn {item.turnNumber} · {item.stage}
                    </span>
                    <span className="font-mono font-extrabold px-2.5 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                      {item.score}%
                    </span>
                  </div>
                  <div className="text-[#575163]">
                    <strong className="text-[#28252D]">Interviewer:</strong> {item.questionAsked}
                  </div>
                  <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                    <strong>Your Answer:</strong> {item.candidateAnswer}
                  </div>
                  <div className="text-[#575163] italic">
                    <strong>Private HR Note:</strong> {item.hrNote}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // LIVE 1-ON-1 ZOOM/MEET VIDEO CALL ROOM
  return (
    <div
      id="one-on-one-interview-room"
      className="scroll-mt-24 rounded-[28px] bg-[#0F0C29] text-white border border-[#2D266B] shadow-2xl overflow-hidden"
    >
      {/* Top Meeting Bar */}
      <div className="px-4 sm:px-6 py-3.5 bg-[#16123B] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-400/30 text-[10px] font-mono font-bold text-rose-300">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span>LIVE 1-ON-1</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-mono text-white/90">
            <Clock size={12} className="text-[#A894FF]" />
            <span>{formatDuration(elapsedSeconds)}</span>
          </span>
          <div className="hidden md:flex items-center gap-2 text-xs text-[#C9C3EE]">
            <span>
              Stage {Math.min(stageIndex + 1, totalStages)} of {totalStages}:
            </span>
            <strong className="text-white">{stageLabel}</strong>
          </div>
        </div>

        {/* Call Toolbar */}
        <div className="flex items-center flex-wrap gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 text-[11px] font-mono text-[#BDB6E8]">
            <ShieldCheck size={12} className="text-emerald-400" />
            <span>HR Notes Logged: {silentNotesCount}</span>
          </span>

          <button
            type="button"
            onClick={() => speakLine(currentInterviewerLine)}
            disabled={!currentInterviewerLine}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-[11px] font-bold transition cursor-pointer disabled:opacity-40"
            title="Ask interviewer to repeat question"
          >
            <RotateCcw size={13} />
            <span className="hidden sm:inline">Repeat</span>
          </button>

          <button
            type="button"
            onClick={() => setCaptionsEnabled((c) => !c)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition cursor-pointer ${
              captionsEnabled ? "bg-[#5F4A8B] text-white" : "bg-white/10 text-white/75"
            }`}
            title="Toggle live captions"
          >
            <Captions size={13} />
          </button>

          <button
            type="button"
            onClick={toggleVoiceMute}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition cursor-pointer ${
              voiceEnabled ? "bg-[#5F4A8B] text-white" : "bg-white/10 text-white/75"
            }`}
            title={voiceEnabled ? "Mute interviewer audio" : "Enable interviewer voice"}
          >
            {voiceEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
          </button>

          <button
            type="button"
            onClick={toggleCamera}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition cursor-pointer ${
              cameraStream ? "bg-emerald-500 text-white" : "bg-white/10 text-white/75"
            }`}
            title="Toggle your webcam"
          >
            {cameraStream ? <Video size={13} /> : <VideoOff size={13} />}
          </button>

          <button
            type="button"
            onClick={handleEndCallAndGenerateReport}
            disabled={isGeneratingReport}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold transition cursor-pointer shadow-sm"
          >
            {isGeneratingReport ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <PhoneOff size={13} />
            )}
            <span>End Call & Report</span>
          </button>
        </div>
      </div>

      {/* Main Split Meeting Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left/Center Video Stage */}
        <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[460px] bg-gradient-to-br from-[#130F33] via-[#1B154A] to-[#0D0A22] flex flex-col justify-between p-5 border-b lg:border-b-0 lg:border-r border-white/10">
          {/* Status Indicator Pill */}
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40  border border-white/10 text-xs">
              <span
                className={`w-2 h-2 rounded-full ${
                  interviewerStatus === "speaking"
                    ? "bg-[#8F6FFF] animate-ping"
                    : interviewerStatus === "thinking"
                    ? "bg-amber-400 animate-pulse"
                    : "bg-emerald-400"
                }`}
              />
              <span className="font-semibold text-white/90">
                {interviewerStatus === "speaking"
                  ? `${personaMeta.name} is speaking...`
                  : interviewerStatus === "thinking"
                  ? `${personaMeta.name} is reviewing & responding...`
                  : interviewerStatus === "connecting"
                  ? "Connecting 1-on-1 interview room..."
                  : `${personaMeta.name} is listening`}
              </span>
            </div>

            <span className="text-[11px] font-mono text-[#B5AFE0] hidden sm:inline">
              {targetRole} · {companyStyle}
            </span>
          </div>

          {/* Centered Lifelike AI HR Portrait & Voice Ring */}
          <div className="flex flex-col items-center justify-center my-4 relative">
            <div
              className={`relative w-32 h-32 sm:w-40 sm:h-40 rounded-full flex items-center justify-center transition-all duration-300 ${
                interviewerStatus === "speaking"
                  ? "ring-4 ring-[#8F6FFF] shadow-[0_0_50px_rgba(16,46,39,0.55)]"
                  : interviewerStatus === "thinking"
                  ? "ring-2 ring-amber-400/60"
                  : "ring-2 ring-white/20"
              } bg-gradient-to-b from-[#2E2575] to-[#1A1446]`}
            >
              {/* Stylized Executive Portrait Avatar */}
              <svg
                viewBox="0 0 120 120"
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="suitGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#5F4A8B" />
                    <stop offset="100%" stopColor="#38228E" />
                  </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="58" fill="#231B5B" />
                <path d="M22 115 C24 85, 96 85, 98 115 Z" fill="url(#suitGrad)" />
                <path d="M49 87 L60 106 L71 87 Z" fill="#F4F1FF" />
                <path d="M35 50 C35 28, 85 28, 85 50 L85 68 C85 75, 78 79, 72 78 L48 78 C42 79, 35 75, 35 68 Z" fill="#171236" />
                <circle cx="60" cy="52" r="19" fill="#F2C6A7" />
                <path d="M40 48 C41 30, 79 30, 80 48 C71 39, 49 39, 40 48 Z" fill="#1E183C" />
                <circle cx="53" cy="51" r="2" fill="#000000" />
                <circle cx="67" cy="51" r="2" fill="#000000" />
                <path d="M54 61 Q60 65 66 61" stroke="#B66B56" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              </svg>

              {/* Audio Visualizer Pills */}
              {interviewerStatus === "speaking" && (
                <div className="absolute -bottom-3 flex items-center gap-1 px-3 py-1 rounded-full bg-[#5F4A8B] border border-white/25 shadow-md">
                  <span className="w-1 h-3 bg-[#FFFFFF] rounded-full animate-pulse" />
                  <span className="w-1 h-4 bg-[#FFFFFF] rounded-full animate-pulse" />
                  <span className="w-1 h-2.5 bg-[#FFFFFF] rounded-full animate-pulse" />
                  <span className="w-1 h-3.5 bg-[#FFFFFF] rounded-full animate-pulse" />
                </div>
              )}
            </div>

            <div className="text-center mt-5">
              <div className="text-base sm:text-lg font-extrabold text-white">
                {personaMeta.name}
              </div>
              <div className="text-xs text-[#C6BFF2]">
                {personaMeta.title} · {personaMeta.tenure}
              </div>
            </div>
          </div>

          {/* Bottom Bar: Live Captions + Candidate PIP */}
          <div className="flex items-end justify-between gap-4">
            {captionsEnabled && currentInterviewerLine ? (
              <div className="flex-1 px-4 py-3 rounded-2xl bg-black/55  border border-white/10 text-xs sm:text-sm text-white/95 leading-relaxed max-h-28 overflow-y-auto">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#A894FF] block mb-0.5">
                  Live Caption · {personaMeta.name}
                </span>
                {currentInterviewerLine}
              </div>
            ) : (
              <div className="flex-1" />
            )}

            {/* Self-View PIP Tile */}
            <div className="w-28 sm:w-36 aspect-video rounded-2xl overflow-hidden bg-[#1D1752] border border-white/20 shadow-lg relative shrink-0 flex items-center justify-center">
              {cameraStream ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover scale-x-[-1]"
                />
              ) : (
                <div className="flex flex-col items-center gap-1 text-[#BDB6E8]">
                  <UserCheck size={18} />
                  <span className="text-[10px] font-mono">You</span>
                </div>
              )}
              <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/60 text-[9px] font-mono text-white flex items-center gap-1">
                {isRecordingMic ? (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                    <span>Mic On</span>
                  </>
                ) : (
                  <span>You</span>
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Conversational Meeting Transcript & Voice/Text Reply */}
        <div className="lg:col-span-5 bg-[#FFFFFF] text-[#28252D] flex flex-col justify-between h-[480px] sm:h-[520px]">
          <div className="px-5 py-3.5 border-b border-[#E6E1EC] flex items-center justify-between bg-[#FFFFFF]">
            <div>
              <div className="text-xs font-extrabold text-[#28252D]">
                1-on-1 Interview Conversation
              </div>
              <div className="text-[11px] text-[#575163]">
                Respond naturally via voice mic or chat message
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#E8DFF0] text-[#5F4A8B]">
              {Math.min(stageIndex + 1, totalStages)}/{totalStages} Phases
            </span>
          </div>

          {mediaNotice && (
            <div className="mx-4 mt-3 px-3 py-2 rounded-xl bg-[#FEF8D4] border border-[#E6E1EC]/35 text-[11px] text-[#5F4A8B] flex items-center justify-between gap-2">
              <span>{mediaNotice}</span>
              <button
                type="button"
                onClick={() => setMediaNotice(null)}
                className="text-[#5F4A8B] cursor-pointer"
              >
                <X size={12} />
              </button>
            </div>
          )}

          {/* Dialogue Thread */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
            {history.map((turn, idx) => {
              const isHr = turn.speaker === "interviewer";
              return (
                <div
                  key={idx}
                  className={`flex flex-col ${isHr ? "items-start" : "items-end"}`}
                >
                  <div className="text-[10px] font-mono text-[#575163] mb-1 px-1">
                    {isHr ? personaMeta.name.split(" ")[0] : "You"} · {turn.timestamp}
                  </div>
                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                      isHr
                        ? "bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] rounded-tl-xs"
                        : "bg-[#5F4A8B] text-white rounded-tr-xs"
                    }`}
                  >
                    {turn.text}
                  </div>
                </div>
              );
            })}
            {interviewerStatus === "thinking" && (
              <div className="flex items-center gap-2 text-xs text-[#5F4A8B] font-mono px-2">
                <Loader2 size={13} className="animate-spin" />
                <span>{personaMeta.name.split(" ")[0]} is formulating follow-up...</span>
              </div>
            )}
            <div ref={transcriptEndRef} />
          </div>

          {/* Reply Bar */}
          <div className="p-4 border-t border-[#E6E1EC] bg-[#FFFFFF] space-y-2.5">
            {isInterviewComplete ? (
              <button
                type="button"
                onClick={handleEndCallAndGenerateReport}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#5F4A8B] to-[#000000] text-white text-xs font-extrabold flex items-center justify-center gap-2 hover:opacity-95 shadow-sm transition cursor-pointer"
              >
                <Sparkles size={14} />
                <span>Interview Complete-View Confidential HR Report</span>
              </button>
            ) : (
              <>
                <div className="flex items-end gap-2">
                  <textarea
                    value={draftAnswer}
                    onChange={(e) => setDraftAnswer(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSendCandidateTurn();
                      }
                    }}
                    rows={2}
                    placeholder="Speak using mic button or type your natural spoken reply..."
                    className="flex-1 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2.5 text-xs sm:text-sm text-[#28252D] placeholder:text-[#28252D]/60 focus:outline-none focus:border-[#5F4A8B] resize-none"
                  />
                  <button
                    type="button"
                    onClick={handleSendCandidateTurn}
                    disabled={!draftAnswer.trim() || interviewerStatus === "thinking"}
                    className="h-10 px-4 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] disabled:opacity-45 transition cursor-pointer flex items-center gap-1.5 shrink-0"
                  >
                    <Send size={13} />
                    <span>Reply</span>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={toggleMicrophone}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold transition cursor-pointer ${
                      isRecordingMic
                        ? "bg-rose-600 text-white animate-pulse"
                        : "bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] hover:bg-[#E8DFF0]"
                    }`}
                  >
                    {isRecordingMic ? <MicOff size={13} /> : <Mic size={13} />}
                    <span>{isRecordingMic ? "Listening... Click to Pause" : "Speak via Mic"}</span>
                  </button>

                  <span className="text-[10px] font-mono text-[#575163]">
                    Enter to reply · Confidential HR scoring at end
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

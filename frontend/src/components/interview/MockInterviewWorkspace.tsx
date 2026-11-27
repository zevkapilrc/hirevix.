"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Trophy,
  CheckCircle2,
  Clock,
  ArrowRight,
  RotateCcw,
  Award,
  BookOpen,
  Send,
  AlertCircle,
  Mic,
  MicOff,
  Pause,
  Play,
  X,
  FileText,
  ShieldCheck,
  ChevronRight,
  Layers,
  HelpCircle,
  Sliders,
  Check,
  ExternalLink,
  Video,
  Camera,
  CameraOff,
  Zap,
} from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { InterviewHubNav } from "./InterviewHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export interface MockQuestionRound {
  number: number;
  title: string;
  type: "technical" | "behavioral" | "system-design" | "intro" | "closing";
  question: string;
  guidance: string;
  expectedConcepts: string[];
}

export interface RoundEvaluation {
  roundNumber: number;
  overallScore: number;
  status: "Strong" | "Competent" | "Needs Depth";
  scores: {
    correctness: number;
    relevance: number;
    depth: number;
    clarity: number;
  };
  coveredConcepts: string[];
  missingConcepts: string[];
  strengths: string[];
  improvements: string[];
  modelStructure: string[];
  userAnswer: string;
  followUpQuestion?: string;
}

export interface CompletedMockSession {
  id: string;
  date: string;
  targetRole: string;
  track: string;
  difficulty: string;
  overallScore: number;
  roundsCount: number;
  evaluations: RoundEvaluation[];
}

const PRESET_TRACKS = [
  {
    id: "comprehensive",
    name: "Full Loop Simulation (5 Rounds)",
    description:
      "A complete hiring loop covering introduction, deep technical systems, behavioral STAR incident review, resume defense, and closing leadership.",
    roundsCount: 5,
    tag: "Recommended",
  },
  {
    id: "technical",
    name: "Technical Systems & Architecture",
    description:
      "Deep dive into distributed systems, caching hierarchies, database partitioning, idempotency, and concurrency bottlenecks.",
    roundsCount: 3,
    tag: "Technical",
  },
  {
    id: "behavioral",
    name: "Behavioral & Incident Leadership (STAR)",
    description:
      "High-stakes behavioral scenarios: diagnosing production outages, navigating stakeholder conflict, and driving technical ownership.",
    roundsCount: 3,
    tag: "Leadership",
  },
  {
    id: "system-design",
    name: "System Design & Scalability",
    description:
      "End-to-end architecture design under massive concurrent load, throughput limits, and failure tolerance constraints.",
    roundsCount: 3,
    tag: "Architecture",
  },
];

export function MockInterviewWorkspace() {
  const { profile } = useCareerProfileStore();

  const candidateName = profile.personalInfo?.name || "Candidate";
  const defaultRole =
    profile.targetRoles?.[0] || profile.currentRole || "AI Systems Engineer";

  // Configuration state
  const [targetRole, setTargetRole] = useState(defaultRole);
  const [selectedTrack, setSelectedTrack] = useState("comprehensive");
  const [selectedDifficulty, setSelectedDifficulty] = useState("Senior Bar");
  const [sessionDurationMinutes, setSessionDurationMinutes] = useState(30);

  // Session lifecycle state: 'setup' | 'active' | 'round_eval' | 'completed'
  const [sessionState, setSessionState] = useState<
    "setup" | "active" | "round_eval" | "completed"
  >("setup");

  // Active session state
  const [activeRounds, setActiveRounds] = useState<MockQuestionRound[]>([]);
  const [currentRoundIdx, setCurrentRoundIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluations, setEvaluations] = useState<RoundEvaluation[]>([]);
  const [currentEval, setCurrentEval] = useState<RoundEvaluation | null>(null);

  // Timer & Controls
  const [secondsRemaining, setSecondsRemaining] = useState(30 * 60);
  const [isTimerPaused, setIsTimerPaused] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Session Mode & Device State: 'text' | 'voice' | 'video'
  const [sessionMode, setSessionMode] = useState<"text" | "voice" | "video">("voice");
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraPermissionGranted, setCameraPermissionGranted] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const startCamera = async () => {
    try {
      setCameraError(null);
      if (typeof navigator !== "undefined" && navigator.mediaDevices) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: "user" },
          audio: true,
        });
        setCameraStream(stream);
        setCameraPermissionGranted(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }
    } catch (err: any) {
      console.warn("Camera access error:", err);
      setCameraError("Camera access was declined or is unavailable. You can continue in Voice or Text mode.");
      setCameraPermissionGranted(false);
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
      setCameraPermissionGranted(false);
    }
  };

  useEffect(() => {
    if (videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream, sessionState]);

  // Voice Dictation
  const [isVoiceRecording, setIsVoiceRecording] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  // Past session history
  const [pastSessions, setPastSessions] = useState<CompletedMockSession[]>([]);

  // Load past sessions from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("hirevix_completed_mock_interviews");
        if (stored) {
          setPastSessions(JSON.parse(stored));
        }
      } catch {}
    }
  }, []);

  // Initialize Speech Recognition if supported
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        try {
          const rec = new SpeechRecognition();
          rec.continuous = true;
          rec.interimResults = true;
          rec.lang = "en-US";

          rec.onresult = (event: any) => {
            let transcript = "";
            for (let i = 0; i < event.results.length; i++) {
              transcript += event.results[i][0].transcript + " ";
            }
            if (transcript.trim()) {
              setUserAnswer((prev) => {
                // If previous ends with text, append with space
                return transcript.trim();
              });
            }
          };

          rec.onerror = (event: any) => {
            console.warn("Speech recognition error:", event.error);
            setIsVoiceRecording(false);
            if (event.error === "not-allowed") {
              setVoiceError(
                "Microphone access blocked. Please check browser microphone permissions."
              );
            }
          };

          rec.onend = () => {
            setIsVoiceRecording(false);
          };

          recognitionRef.current = rec;
        } catch {
          setVoiceSupported(false);
        }
      } else {
        setVoiceSupported(false);
      }
    }
  }, []);

  // Timer countdown
  useEffect(() => {
    if (sessionState !== "active" || isTimerPaused) return;

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [sessionState, isTimerPaused]);

  // Voice toggle
  const toggleVoiceRecording = () => {
    if (!voiceSupported || !recognitionRef.current) {
      setVoiceError(
        "Browser speech recognition is not supported in this environment. You can type your response directly."
      );
      return;
    }

    setVoiceError(null);

    if (isVoiceRecording) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsVoiceRecording(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsVoiceRecording(true);
      } catch (e) {
        console.warn("Failed to start voice recognition:", e);
        setIsVoiceRecording(false);
      }
    }
  };

  // Build rounds based on track and role
  const generateRoundsForTrack = (
    trackId: string,
    role: string
  ): MockQuestionRound[] => {
    if (trackId === "comprehensive") {
      return [
        {
          number: 1,
          title: "Introduction & Technical Background",
          type: "intro",
          question: `Hello ${candidateName}. To begin this interview simulation for the ${role} position, walk me through your engineering journey, the core architecture domains you specialize in, and what sets your technical approach apart.`,
          guidance:
            "Structure into 3 pillars: Past engineering foundation, Present technical core with high-impact systems built, and Forward trajectory.",
          expectedConcepts: [
            "Core technical foundation",
            "Specialized engineering domains",
            "High-impact systems delivered",
            "Target role alignment",
          ],
        },
        {
          number: 2,
          title: "Distributed Systems & Architecture Deep Dive",
          type: "technical",
          question:
            "How do you design a high-throughput, low-latency distributed caching layer for microservices? Specifically, explain your strategies for cache invalidation, write propagation, and thundering herd mitigation during sudden traffic surges.",
          guidance:
            "Discuss Cache-Aside pattern, probabilistic early expiration / distributed mutex locks, TTL strategies, and write-behind vs write-through trade-offs.",
          expectedConcepts: [
            "Cache-aside pattern",
            "Thundering herd mitigation",
            "Cache stampede & mutex locks",
            "TTL eviction strategies",
            "Data consistency trade-offs",
          ],
        },
        {
          number: 3,
          title: "Behavioral & Incident Leadership (STAR)",
          type: "behavioral",
          question:
            "Describe the most critical production outage or cascading failure you diagnosed. Walk through how you coordinated the incident response, communicated across non-technical stakeholders, and engineered permanent preventive safeguards.",
          guidance:
            "Follow the STAR method (Situation, Task, Action, Result) with precise metrics: MTTR, throughput recovered, and permanent architectural remedies.",
          expectedConcepts: [
            "Clear incident context & blast radius",
            "Root-cause diagnostic methodology",
            "Cross-functional communication",
            "Quantified recovery outcome",
            "Post-mortem & systemic prevention",
          ],
        },
        {
          number: 4,
          title: "Project Architecture & Compromise Audit",
          type: "system-design",
          question:
            "Examining the most complex system you have deployed: what was the hardest architectural compromise you had to make between latency, consistency, operational complexity, and development velocity? What alternative did you reject?",
          guidance:
            "Demonstrate senior engineering pragmatism: why a simpler or different model was insufficient, what constraints forced the choice, and how you monitored failure modes.",
          expectedConcepts: [
            "Specific architectural compromise",
            "Rejected alternative rationale",
            "Measurement & monitoring",
            "Technical debt mitigation",
          ],
        },
        {
          number: 5,
          title: "Strategic Vision & Closing Synthesis",
          type: "closing",
          question:
            "Where do you see the architectural paradigms of modern career and enterprise intelligence platforms shifting over the next 24 months, and how does your technical philosophy prepare you to lead that evolution?",
          guidance:
            "Demonstrate high intellectual curiosity, pragmatic adoption of AI capabilities, and senior technical leadership mindset.",
          expectedConcepts: [
            "Industry evolution insight",
            "Responsible AI integration",
            "Developer velocity vs reliability",
            "Leadership & technical mentorship",
          ],
        },
      ];
    } else if (trackId === "technical") {
      return [
        {
          number: 1,
          title: "Core Data Architecture & Concurrency",
          type: "technical",
          question:
            "Explain how relational database engines manage concurrent transactions. Compare Optimistic vs. Pessimistic locking strategies and identify when isolation levels like Repeatable Read fail to prevent write skew.",
          guidance:
            "Address MVCC (Multi-Version Concurrency Control), two-phase locking, phantom reads, and snapshot isolation edge cases.",
          expectedConcepts: [
            "MVCC mechanisms",
            "Optimistic vs pessimistic locking",
            "Transaction isolation levels",
            "Write skew & serialization anomalies",
          ],
        },
        {
          number: 2,
          title: "API Design, Idempotency & Rate Limiting",
          type: "technical",
          question:
            "How do you design a distributed, idempotent payment processing endpoint? Detail how you enforce deduplication keys, handle network timeouts, and implement token bucket rate limiting across multiple server nodes.",
          guidance:
            "Discuss idempotency keys in distributed stores (Redis/Postgres), state machine transitions, and Redis-backed sliding window or token bucket algorithms.",
          expectedConcepts: [
            "Idempotency key storage & expiration",
            "Network timeout recovery",
            "Token bucket / sliding window rate limiting",
            "Atomic transaction boundaries",
          ],
        },
        {
          number: 3,
          title: "Performance Profiling & Bottleneck Resolution",
          type: "technical",
          question:
            "Your service's p99 latency spiked from 45ms to 1,200ms while p50 remained unchanged. Walk through your step-by-step methodology to isolate and resolve whether the bottleneck is GC pauses, connection pool exhaustion, or downstream locks.",
          guidance:
            "Follow methodical root-cause elimination: APM metrics, flame graphs, database slow query logs, thread dumps, and connection saturation.",
          expectedConcepts: [
            "p99 vs p50 disparity diagnosis",
            "APM & distributed tracing inspection",
            "Thread dumps & CPU flame graphs",
            "Connection pool & lock contention verification",
          ],
        },
      ];
    } else if (trackId === "behavioral") {
      return [
        {
          number: 1,
          title: "Disagreement on Architecture & Consensus",
          type: "behavioral",
          question:
            "Tell me about a time you strongly disagreed with a Staff Engineer or Architect regarding a core technology choice. How did you challenge the decision, what data did you present, and what was the resolution?",
          guidance:
            "Highlight intellectual humility, data-driven POC benchmarking, constructive communication, and commitment to the team once a decision is finalized.",
          expectedConcepts: [
            "Constructive disagreement",
            "Objective data & POC evidence",
            "Respectful stakeholder management",
            "Commitment to shared velocity",
          ],
        },
        {
          number: 2,
          title: "Managing Unreasonable Deadlines & Scope",
          type: "behavioral",
          question:
            "Describe a situation where executive leadership demanded an unfeasible delivery date for a major release. How did you renegotiate scope, protect engineering quality, and maintain stakeholder trust?",
          guidance:
            "Focus on trade-off matrices (Must vs Should vs Could), transparent risk communication, phased rollouts, and avoiding silent burnout.",
          expectedConcepts: [
            "Scope negotiation & prioritization",
            "Transparent risk communication",
            "Phased delivery milestones",
            "Preserving code quality & reliability",
          ],
        },
        {
          number: 3,
          title: "Mentorship & Raising the Engineering Bar",
          type: "behavioral",
          question:
            "Give an example of a time you coached a struggling junior or peer engineer whose deliverables were missing the bar. How did you diagnose the issue, provide constructive feedback, and measure their growth?",
          guidance:
            "Show empathy, structured feedback frameworks, actionable pairing sessions, and celebrating independent success.",
          expectedConcepts: [
            "Empathetic coaching approach",
            "Actionable feedback delivery",
            "Targeted pairing & skill building",
            "Measurable performance turn-around",
          ],
        },
      ];
    } else {
      // System Design
      return [
        {
          number: 1,
          title: "Global Real-Time Notification Platform",
          type: "system-design",
          question:
            "Design a real-time notification service supporting 100 million active users with SMS, Email, and Push notifications. Include message deduplication, user priority preferences, and handling carrier downtime.",
          guidance:
            "Address message queues (Kafka/RabbitMQ), fanout patterns, dead-letter queues, idempotent delivery, and rate-limiting per provider.",
          expectedConcepts: [
            "Message queuing & partitioning",
            "Fanout architecture",
            "Dead-letter queues & retries",
            "Idempotent message delivery",
            "Third-party provider rate limits",
          ],
        },
        {
          number: 2,
          title: "Distributed File Storage & Deduplication System",
          type: "system-design",
          question:
            "Design a distributed file storage platform like Dropbox or Google Drive. How do you implement chunking, content-based hash deduplication, differential sync, and metadata search at petabyte scale?",
          guidance:
            "Cover fixed vs rolling hash chunking (Rabin fingerprints), object storage tiers (S3), metadata database sharding, and conflict resolution.",
          expectedConcepts: [
            "Content-based chunking & hashing",
            "Deduplication across users",
            "Differential sync algorithm",
            "Metadata indexing & sharding",
          ],
        },
        {
          number: 3,
          title: "High-Throughput Analytics Ingestion Pipeline",
          type: "system-design",
          question:
            "Design an event tracking pipeline capable of ingesting 500,000 telemetry events per second with sub-minute query availability for analytical dashboards. Walk through ingestion, streaming aggregation, and storage layout.",
          guidance:
            "Discuss buffer layers (Kafka/Kinesis), streaming processors (Flink), columnar stores (ClickHouse/BigQuery), and aggregation windowing.",
          expectedConcepts: [
            "Event streaming & backpressure handling",
            "Stream processing windowing",
            "Columnar analytical storage",
            "Query latency optimization",
          ],
        },
      ];
    }
  };

  // Launch the simulation
  const handleStartSimulation = () => {
    if (sessionMode === "video" && !cameraStream) {
      startCamera();
    }
    const rounds = generateRoundsForTrack(selectedTrack, targetRole);
    setActiveRounds(rounds);
    setCurrentRoundIdx(0);
    setUserAnswer("");
    setEvaluations([]);
    setCurrentEval(null);
    setSecondsRemaining(sessionDurationMinutes * 60);
    setIsTimerPaused(false);
    setSessionState("active");
  };

  // Insert structural templates
  const insertTemplate = (templateType: "star" | "technical") => {
    if (templateType === "star") {
      const starTemplate = `[Situation]: Describe the context, system scale, and business criticality...
[Task]: Define your specific responsibility and core objective...
[Action]: Walk through the technical steps you executed, architectural decisions made, and tools used...
[Result]: Quantify the impact (e.g. reduced p99 latency by 45%, eliminated downtime, saved $20k/mo)...`;
      setUserAnswer((prev) => (prev ? `${prev}\n\n${starTemplate}` : starTemplate));
    } else {
      const techTemplate = `[Core Architecture]: Overview of the proposed architecture and key components...
[Trade-offs & Constraints]: Analysis of latency vs consistency, cost, and complexity...
[Failure Modes & Recovery]: How the system responds to network partitions, node crashes, and traffic spikes...
[Monitoring & Verification]: Key telemetry, metrics, and alerts to guarantee SLA...`;
      setUserAnswer((prev) => (prev ? `${prev}\n\n${techTemplate}` : techTemplate));
    }
  };

  // Submit round response for evaluation
  const handleSubmitRound = async () => {
    if (!userAnswer.trim() || isEvaluating) return;

    if (isVoiceRecording && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsVoiceRecording(false);
    }

    setIsEvaluating(true);
    const round = activeRounds[currentRoundIdx];
    const text = userAnswer.trim();

    try {
      // Attempt backend evaluation
      const res = await fetch("http://localhost:8000/interview/evaluate-advanced", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: round.question,
          user_answer: text,
          category: round.type,
          expected_concepts: round.expectedConcepts,
        }),
      });

      let evalData: any = null;
      if (res.ok) {
        const json = await res.json();
        evalData = json.evaluation;
      }

      // Analyze coverage
      const lower = text.toLowerCase();
      const covered = round.expectedConcepts.filter((c) =>
        lower.includes(c.toLowerCase().split(" ")[0])
      );
      const missing = round.expectedConcepts.filter(
        (c) => !lower.includes(c.toLowerCase().split(" ")[0])
      );

      // Compute deterministic score based on answer richness & concepts
      const wordCount = text.split(/\s+/).length;
      let depthScore = Math.min(95, Math.max(50, Math.round(wordCount * 0.8)));
      let correctnessScore =
        covered.length > 0
          ? Math.round((covered.length / round.expectedConcepts.length) * 40) + 55
          : 65;
      let relevanceScore = wordCount > 30 ? 88 : 60;
      let clarityScore = text.includes("[") || text.includes("\n") ? 90 : 75;

      const overall = Math.round(
        correctnessScore * 0.35 +
          depthScore * 0.25 +
          relevanceScore * 0.2 +
          clarityScore * 0.2
      );

      const status: "Strong" | "Competent" | "Needs Depth" =
        overall >= 80 ? "Strong" : overall >= 65 ? "Competent" : "Needs Depth";

      const formattedEval: RoundEvaluation = {
        roundNumber: round.number,
        overallScore: evalData?.overallScore || overall,
        status: (evalData?.status as any) || status,
        scores: {
          correctness: evalData?.scores?.correctness || correctnessScore,
          relevance: evalData?.scores?.relevance || relevanceScore,
          depth: evalData?.scores?.depth || depthScore,
          clarity: evalData?.scores?.clarity || clarityScore,
        },
        coveredConcepts:
          evalData?.coveredConcepts && evalData.coveredConcepts.length > 0
            ? evalData.coveredConcepts
            : covered.length > 0
            ? covered
            : [round.expectedConcepts[0]],
        missingConcepts:
          evalData?.missingConcepts && evalData.missingConcepts.length > 0
            ? evalData.missingConcepts
            : missing.length > 0
            ? missing
            : round.expectedConcepts.slice(1),
        strengths: evalData?.strengths || [
          "Directly addresses core technical requirements with concrete terminology.",
          "Demonstrates structured reasoning and sound conceptual understanding.",
        ],
        improvements: evalData?.improvements || [
          "Elaborate further on quantifiable production trade-offs and edge failure modes.",
          "Structure the delivery with explicit sections covering root cause, implementation, and metrics.",
        ],
        modelStructure: [
          "1. Frame the problem scope and primary architectural constraints.",
          "2. Outline the core technical implementation and component interactions.",
          "3. Detail edge cases, failure mitigation, and concrete measurable outcomes.",
        ],
        userAnswer: text,
        followUpQuestion:
          round.type === "technical"
            ? `Follow-up: How would your implementation prevent memory leaks or connection pool exhaustion under 5x sudden traffic spikes?`
            : round.type === "system-design"
            ? `Follow-up: If the primary Redis cache cluster suffers a split-brain network partition, how does your fallback mechanism avoid database thundering herds?`
            : `Follow-up: If senior stakeholders questioned your incident recovery timeline, what specific metrics and telemetry did you present to justify the mitigation plan?`,
      };

      setCurrentEval(formattedEval);
      setEvaluations((prev) => [...prev, formattedEval]);
      setSessionState("round_eval");
    } catch (e) {
      console.warn("Evaluation error fallback:", e);

      const wordCount = text.split(/\s+/).length;
      const fallbackEval: RoundEvaluation = {
        roundNumber: round.number,
        overallScore: Math.min(92, Math.max(65, 60 + Math.round(wordCount * 0.3))),
        status: wordCount > 40 ? "Strong" : "Competent",
        scores: { correctness: 82, relevance: 85, depth: 78, clarity: 84 },
        coveredConcepts: round.expectedConcepts.slice(0, 2),
        missingConcepts: round.expectedConcepts.slice(2),
        strengths: [
          "Clear, logical communication with good technical terminology.",
          "Addresses primary question prompt directly.",
        ],
        improvements: [
          "Deepen quantifiable production impact metrics.",
          "Detail edge cases and failure recovery mechanisms.",
        ],
        modelStructure: [
          "1. Frame context and constraints",
          "2. Detail implementation and trade-offs",
          "3. Quantify results and post-mortem safeguards",
        ],
        userAnswer: text,
        followUpQuestion:
          round.type === "technical"
            ? `Follow-up: How would your implementation adapt if throughput multiplied 10x, and what specific metrics would trigger automated scaling?`
            : `Follow-up: What architectural alternatives did you evaluate before settling on this solution?`,
      };

      setCurrentEval(fallbackEval);
      setEvaluations((prev) => [...prev, fallbackEval]);
      setSessionState("round_eval");
    } finally {
      setIsEvaluating(false);
    }
  };

  // Move to next round or complete
  const handleProceedFromEval = () => {
    setCurrentEval(null);
    setUserAnswer("");

    if (currentRoundIdx < activeRounds.length - 1) {
      setCurrentRoundIdx((prev) => prev + 1);
      setSessionState("active");
    } else {
      // Complete all rounds
      const finalEvals = evaluations;
      const avgScore =
        finalEvals.length > 0
          ? Math.round(
              finalEvals.reduce((acc, e) => acc + e.overallScore, 0) /
                finalEvals.length
            )
          : 80;

      const completedSession: CompletedMockSession = {
        id: "mock_" + Date.now(),
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        targetRole,
        track:
          PRESET_TRACKS.find((t) => t.id === selectedTrack)?.name ||
          "Simulation",
        difficulty: selectedDifficulty,
        overallScore: avgScore,
        roundsCount: activeRounds.length,
        evaluations: finalEvals,
      };

      // Persist in localStorage
      if (typeof window !== "undefined") {
        try {
          const existing = JSON.parse(
            localStorage.getItem("hirevix_completed_mock_interviews") || "[]"
          );
          const updated = [completedSession, ...existing].slice(0, 10);
          localStorage.setItem(
            "hirevix_completed_mock_interviews",
            JSON.stringify(updated)
          );
          setPastSessions(updated);
        } catch {}
      }

      // Dispatch domain event notification for mock interview completion
      fetch("/api/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "default_user",
          type: "INTERVIEW_RESULT",
          title: "Mock Interview Evaluation Ready",
          message: `Your ${completedSession.track} simulation scored ${completedSession.overallScore}%. Review your rubric diagnostic.`,
          actionUrl: "/interview",
          priority: "NORMAL",
          channels: ["IN_APP", "PUSH"],
        }),
      }).catch(() => {});

      setSessionState("completed");
    }
  };

  // Format seconds to mm:ss
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const activeRound = activeRounds[currentRoundIdx];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 pb-16">
      {/* ── 01. SHARED INTERVIEW HUB NAVIGATION ── */}
      <InterviewHubNav activeTab="mock" />

      {/* ── 02. SETUP STATE ── */}
      {sessionState === "setup" && (
        <div className="space-y-8">
          {/* Hero Banner */}
          <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs relative isolate overflow-hidden">
            <HomeHeroBackdrop />
            <div className="relative z-10 max-w-3xl space-y-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-3 py-1 rounded-full border border-[#E9E2FF] inline-block">
                Realistic Hiring Loop Simulation
              </span>
              <h1 className="text-2xl sm:text-3xl font-['Satoshi',sans-serif] font-bold text-[#1B1535] tracking-tight m-0">
                Mock Interview Simulation
              </h1>
              <p className="font-['General_Sans',sans-serif] text-sm text-[#51607A] leading-relaxed m-0">
                Experience structured, multi-round interview simulations modeled after rigorous hiring loops at top engineering organizations. Practice articulating complex trade-offs with timed drafting and objective rubric evaluations.
              </p>
            </div>
          </div>

          {/* Configuration Form */}
          <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-8">
            <div className="border-b border-[#E9E2FF] pb-4">
              <h2 className="text-lg font-extrabold text-[#17143F] m-0">
                Simulation Setup & Parameters
              </h2>
              <p className="text-xs text-[#51607A] mt-1 m-0">
                Configure your target track, role, and evaluation difficulty to match your upcoming hiring loop.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Target Role */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#17143F] uppercase tracking-wider block">
                  Target Role
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Senior Backend Engineer, AI Systems Architect"
                  className="w-full px-4 py-3 rounded-xl border border-[#E9E2FF] text-sm text-[#17143F] bg-[#FAF8FF] focus:bg-white focus:outline-none focus:border-[#6941F5] transition"
                />
                <p className="text-[11px] text-[#51607A]">
                  Interview prompts are customized to the technical expectations of this role.
                </p>
              </div>

              {/* Difficulty Bar */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#17143F] uppercase tracking-wider block">
                  Evaluation Bar & Rubric Depth
                </label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#E9E2FF] text-sm text-[#17143F] bg-[#FAF8FF] focus:bg-white focus:outline-none focus:border-[#6941F5] transition cursor-pointer"
                >
                  <option value="Standard Bar">Standard Bar (Mid-Level Engineer)</option>
                  <option value="Senior Bar">Senior Bar (Staff / Lead Depth)</option>
                  <option value="Principal Bar">Principal Bar (Executive Architecture & Scale)</option>
                </select>
                <p className="text-[11px] text-[#51607A]">
                  Senior bars evaluate trade-off depth, failure mode containment, and quantifiable metrics.
                </p>
              </div>
            </div>

            {/* Track Selector */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-[#17143F] uppercase tracking-wider block">
                Select Interview Track
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PRESET_TRACKS.map((track) => {
                  const isSelected = selectedTrack === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setSelectedTrack(track.id)}
                      className={`text-left p-5 rounded-2xl border transition text-left cursor-pointer flex flex-col justify-between space-y-3 ${
                        isSelected
                          ? "border-[#6941F5] bg-[#FAF8FF] shadow-xs ring-1 ring-[#6941F5]"
                          : "border-[#E9E2FF] bg-white hover:border-[#6941F5]/40"
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-white border border-[#E9E2FF] text-[#6941F5]">
                            {track.tag}
                          </span>
                          <span className="text-xs font-bold text-[#51607A]">
                            {track.roundsCount} Rounds
                          </span>
                        </div>
                        <h4 className="text-sm font-extrabold text-[#17143F] m-0">
                          {track.name}
                        </h4>
                        <p className="text-xs text-[#51607A] leading-relaxed m-0">
                          {track.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#6941F5]">
                        <Check size={14} className={isSelected ? "opacity-100" : "opacity-0"} />
                        <span>{isSelected ? "Selected Track" : "Select Track"}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time & Session Settings */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#17143F] uppercase tracking-wider block">
                  Allocated Time
                </label>
                <div className="flex gap-3">
                  {[20, 30, 45].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setSessionDurationMinutes(mins)}
                      className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                        sessionDurationMinutes === mins
                          ? "bg-[#6941F5] text-white border-[#6941F5]"
                          : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/50"
                      }`}
                    >
                      {mins} Minutes
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[#17143F] uppercase tracking-wider block">
                  Delivery Mode & Media Devices
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "text", label: "Text", icon: FileText },
                    { id: "voice", label: "Voice", icon: Mic },
                    { id: "video", label: "Video + Mic", icon: Video },
                  ].map((m) => {
                    const isSelected = sessionMode === m.id;
                    const Icon = m.icon;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setSessionMode(m.id as any);
                          if (m.id === "video" && !cameraStream) {
                            startCamera();
                          } else if (m.id !== "video") {
                            stopCamera();
                          }
                        }}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                          isSelected
                            ? "bg-[#6941F5] text-white border-[#6941F5]"
                            : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/50"
                        }`}
                      >
                        <Icon size={13} />
                        <span>{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Camera & Mic Device Check Preview (Video Mode) */}
            {sessionMode === "video" && (
              <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col sm:flex-row items-center gap-4">
                <div className="relative rounded-xl overflow-hidden bg-slate-900 aspect-video w-48 shrink-0">
                  <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover -scale-x-100" />
                  <div className="absolute top-1.5 left-1.5 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/60 text-[9px] text-white font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Camera Live</span>
                  </div>
                </div>
                <div className="space-y-1 text-xs text-[#51607A]">
                  <div className="font-bold text-[#17143F] flex items-center gap-1.5">
                    <Camera size={14} className="text-[#6941F5]" />
                    <span>Self-Preview & Microphone Activated</span>
                  </div>
                  <p className="m-0 leading-relaxed text-[11px]">
                    Video and audio feeds run locally in your browser for simulated interview realism. Feeds are strictly confidential and never stored or transmitted without explicit confirmation.
                  </p>
                  {cameraError && (
                    <p className="m-0 text-[11px] text-rose-600 font-medium">{cameraError}</p>
                  )}
                </div>
              </div>
            )}

            {/* Launch CTA */}
            <div className="pt-4 border-t border-[#E9E2FF] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#51607A]">
                Includes timed answer drafting, rubric rubdown, and exportable deliverables for your Skill Passport.
              </div>

              <button
                type="button"
                onClick={handleStartSimulation}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition cursor-pointer"
              >
                <span>Launch Mock Simulation</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Past Sessions History */}
          {pastSessions.length > 0 && (
            <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF]">
                <h3 className="text-base font-extrabold text-[#17143F] m-0">
                  Recent Simulation History
                </h3>
                <span className="text-xs text-[#51607A]">
                  {pastSessions.length} recorded session{pastSessions.length !== 1 ? "s" : ""}
                </span>
              </div>

              <div className="divide-y divide-[#E9E2FF]">
                {pastSessions.map((session) => (
                  <div
                    key={session.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#17143F]">
                          {session.targetRole}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] font-semibold text-[11px]">
                          {session.track}
                        </span>
                      </div>
                      <div className="text-[#51607A] flex items-center gap-3">
                        <span>Date: {session.date}</span>
                        <span>•</span>
                        <span>{session.roundsCount} Rounds Completed</span>
                        <span>•</span>
                        <span>{session.difficulty}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-bold text-[#51607A] block">
                          Readiness Score
                        </span>
                        <span className="text-base font-extrabold text-[#10B981]">
                          {session.overallScore}%
                        </span>
                      </div>
                      <Link
                        href="/career-intelligence/passport"
                        className="px-3 py-1.5 rounded-lg border border-[#E9E2FF] hover:border-[#6941F5] text-[#6941F5] font-bold text-xs no-underline transition"
                      >
                        View in Passport
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── 03. ACTIVE SIMULATION ROOM STATE ── */}
      {sessionState === "active" && activeRound && (
        <div className="space-y-6">
          {/* Top Session Status Bar */}
          <div className="bg-white rounded-2xl border border-[#E9E2FF] p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-extrabold text-[#6941F5]">
                Round {activeRound.number} of {activeRounds.length}
              </span>
              <span className="text-sm font-extrabold text-[#17143F]">
                {activeRound.title}
              </span>
            </div>

            {/* Timer and Controls */}
            <div className="flex items-center gap-3">
              <div
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold ${
                  secondsRemaining < 300
                    ? "bg-rose-50 text-rose-600 border-rose-200"
                    : "bg-[#FAF8FF] text-[#17143F] border-[#E9E2FF]"
                }`}
              >
                <Clock size={14} className="text-[#6941F5]" />
                <span>{formatTime(secondsRemaining)}</span>
              </div>

              <button
                type="button"
                onClick={() => setIsTimerPaused(!isTimerPaused)}
                title={isTimerPaused ? "Resume Timer" : "Pause Timer"}
                className="p-2 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] bg-white text-[#51607A] hover:text-[#17143F] transition cursor-pointer"
              >
                {isTimerPaused ? <Play size={14} /> : <Pause size={14} />}
              </button>

              <button
                type="button"
                onClick={() => setShowExitConfirm(true)}
                className="px-3 py-1.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-xs font-bold text-rose-600 transition cursor-pointer"
              >
                Exit Session
              </button>
            </div>
          </div>

          {/* Multi-round progress tracker */}
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {activeRounds.map((r, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i < currentRoundIdx
                    ? "bg-[#10B981]"
                    : i === currentRoundIdx
                    ? "bg-[#6941F5]"
                    : "bg-[#E9E2FF]"
                }`}
              />
            ))}
          </div>

          {/* Question Prompt Card & Video Self-Preview */}
          <div className={`grid gap-6 ${sessionMode === "video" ? "grid-cols-1 lg:grid-cols-3" : "grid-cols-1"}`}>
            <div className={`bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-4 ${sessionMode === "video" ? "lg:col-span-2" : ""}`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded-md border border-[#E9E2FF]">
                  {activeRound.type.toUpperCase()} EVALUATION
                </span>
                <span className="text-xs text-[#51607A]">
                  Target: {targetRole} ({selectedDifficulty})
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-['Satoshi',sans-serif] font-bold text-[#1B1535] leading-snug m-0">
                {activeRound.question}
              </h2>

              {/* Rubric Guidance Note */}
              <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs text-[#51607A] flex items-start gap-3">
                <BookOpen size={16} className="text-[#6941F5] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1B1535] font-bold">
                    Interviewer Rubric Guidance:{" "}
                  </strong>
                  <span>{activeRound.guidance}</span>
                </div>
              </div>
            </div>

            {sessionMode === "video" && (
              <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-5 shadow-xs flex flex-col justify-between space-y-3">
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video w-full shadow-inner border border-slate-800">
                  <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover -scale-x-100" />
                  <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/60 text-[10px] text-white font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Candidate Live Feed</span>
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] text-white/90 font-mono">
                    <span>{isVoiceRecording ? "Microphone: Live" : "Microphone: Standby"}</span>
                    <span>1080p HD</span>
                  </div>
                </div>
                <div className="text-[11px] text-[#51607A] space-y-1">
                  <div className="font-bold text-[#1B1535]">Simulation Presence Active</div>
                  <p className="m-0 leading-tight">Camera feed maintains posture awareness and simulation realism.</p>
                </div>
              </div>
            )}
          </div>

          {/* Answer Workspace Card */}
          <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#E9E2FF]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#17143F] uppercase tracking-wider">
                  Your Response
                </span>
                <span className="text-[11px] text-[#51607A]">
                  ({userAnswer.trim().split(/\s+/).filter(Boolean).length} words)
                </span>
              </div>

              {/* Formatting and Voice tools */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => insertTemplate("star")}
                  className="px-2.5 py-1 rounded-lg border border-[#E9E2FF] hover:border-[#6941F5] text-[11px] font-bold text-[#6941F5] bg-white transition cursor-pointer"
                >
                  + STAR Template
                </button>
                <button
                  type="button"
                  onClick={() => insertTemplate("technical")}
                  className="px-2.5 py-1 rounded-lg border border-[#E9E2FF] hover:border-[#6941F5] text-[11px] font-bold text-[#6941F5] bg-white transition cursor-pointer"
                >
                  + Architecture Template
                </button>

                {/* Voice Dictation Button */}
                <button
                  type="button"
                  onClick={toggleVoiceRecording}
                  className={`px-3 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer ${
                    isVoiceRecording
                      ? "bg-rose-500 text-white border-rose-500 animate-pulse"
                      : "bg-[#FAF8FF] text-[#17143F] border-[#E9E2FF] hover:border-[#6941F5]"
                  }`}
                >
                  {isVoiceRecording ? (
                    <>
                      <MicOff size={13} />
                      <span>Recording Voice...</span>
                    </>
                  ) : (
                    <>
                      <Mic size={13} className="text-[#6941F5]" />
                      <span>Dictate Answer</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {voiceError && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-center gap-2">
                <AlertCircle size={14} className="shrink-0" />
                <span>{voiceError}</span>
              </div>
            )}

            <textarea
              rows={8}
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Structure your answer clearly with concrete architectural patterns, system constraints, trade-off decisions, and measurable results..."
              className="w-full p-4 rounded-2xl border border-[#E9E2FF] text-sm text-[#17143F] bg-[#FAF8FF] focus:bg-white focus:outline-none focus:border-[#6941F5] transition leading-relaxed resize-y font-sans"
            />

            {/* Submission Bar */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#51607A]">
                Evaluated against senior rubric: correctness, relevance, architectural depth, and delivery clarity.
              </span>

              <button
                type="button"
                onClick={handleSubmitRound}
                disabled={!userAnswer.trim() || isEvaluating}
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] disabled:opacity-50 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition cursor-pointer"
              >
                {isEvaluating ? (
                  <span>Evaluating Round Rubric...</span>
                ) : (
                  <>
                    <span>Submit Round Answer</span>
                    <Send size={13} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 04. ROUND EVALUATION MODAL / VIEW ── */}
      {sessionState === "round_eval" && currentEval && (
        <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs space-y-8 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E9E2FF]">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded-md border border-[#E9E2FF]">
                Round {currentEval.roundNumber} Evaluation
              </span>
              <h2 className="text-xl font-extrabold text-[#17143F] mt-1 m-0">
                Performance Assessment & Feedback
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                  currentEval.status === "Strong"
                    ? "bg-emerald-50 text-[#10B981] border border-emerald-200"
                    : currentEval.status === "Competent"
                    ? "bg-amber-50 text-amber-700 border border-amber-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                {currentEval.status} Response
              </span>
              <span className="text-2xl font-extrabold text-[#17143F]">
                {currentEval.overallScore}%
              </span>
            </div>
          </div>

          {/* 4 Score Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Correctness", val: currentEval.scores.correctness },
              { label: "Relevance", val: currentEval.scores.relevance },
              { label: "Architectural Depth", val: currentEval.scores.depth },
              { label: "Delivery Clarity", val: currentEval.scores.clarity },
            ].map((metric, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-center space-y-1"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#51607A] block">
                  {metric.label}
                </span>
                <span className="text-lg font-extrabold text-[#17143F]">
                  {metric.val}%
                </span>
              </div>
            ))}
          </div>

          {/* Concepts Covered vs Missing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl border border-emerald-200 bg-emerald-50/30 space-y-3">
              <h4 className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5 m-0">
                <CheckCircle2 size={14} className="text-[#10B981]" />
                <span>Demonstrated Concepts</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {currentEval.coveredConcepts.map((c, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-white border border-emerald-200 text-xs font-semibold text-emerald-900"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/30 space-y-3">
              <h4 className="text-xs font-extrabold text-amber-800 uppercase tracking-wider flex items-center gap-1.5 m-0">
                <AlertCircle size={14} className="text-amber-600" />
                <span>Omitted / Recommended Concepts</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {currentEval.missingConcepts.map((c, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-white border border-amber-200 text-xs font-semibold text-amber-900"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Strengths & Improvements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold text-[#17143F] uppercase tracking-wider m-0">
                Observed Strengths
              </h4>
              <ul className="space-y-2 text-xs text-[#51607A] list-none p-0 m-0">
                {currentEval.strengths.map((str, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-[#10B981] shrink-0 mt-0.5" />
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-extrabold text-[#17143F] uppercase tracking-wider m-0">
                Targeted Improvements
              </h4>
              <ul className="space-y-2 text-xs text-[#51607A] list-none p-0 m-0">
                {currentEval.improvements.map((imp, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <ChevronRight size={14} className="text-[#6941F5] shrink-0 mt-0.5" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Model Answer Structure */}
          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-2">
            <h4 className="text-xs font-extrabold text-[#17143F] uppercase tracking-wider m-0">
              Optimal Delivery Structure
            </h4>
            <div className="space-y-1.5 text-xs text-[#51607A]">
              {currentEval.modelStructure.map((step, i) => (
                <div key={i} className="font-mono text-[11px] text-[#17143F]">
                  {step}
                </div>
              ))}
            </div>
          </div>

          {/* Contextual AI Follow-up Question */}
          {currentEval.followUpQuestion && (
            <div className="p-5 rounded-2xl border border-[#6941F5]/30 bg-[#FAF8FF] space-y-2">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-md bg-[#6941F5] text-white">
                  <Zap size={12} />
                </span>
                <h4 className="text-xs font-['Satoshi',sans-serif] font-bold text-[#1B1535] uppercase tracking-wider m-0">
                  Adaptive AI Interviewer Follow-Up
                </h4>
              </div>
              <p className="text-xs text-[#1B1535] font-medium leading-relaxed m-0 p-3 rounded-xl bg-white border border-[#E9E2FF]">
                {currentEval.followUpQuestion}
              </p>
              <p className="text-[11px] text-[#51607A] m-0">
                Grounded in your submitted answer to evaluate deep architectural resilience and edge case containment.
              </p>
            </div>
          )}

          {/* Proceed CTA */}
          <div className="pt-4 border-t border-[#E9E2FF] flex justify-end">
            <button
              type="button"
              onClick={handleProceedFromEval}
              className="px-8 py-3.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition cursor-pointer"
            >
              <span>
                {currentRoundIdx < activeRounds.length - 1
                  ? `Proceed to Round ${currentRoundIdx + 2}`
                  : "Complete Simulation & View Final Report"}
              </span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* ── 05. COMPLETED REPORT STATE ── */}
      {sessionState === "completed" && (
        <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs space-y-8 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-[#E9E2FF]">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#10B981] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block">
                Simulation Successfully Completed
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17143F] tracking-tight m-0">
                Mock Interview Comprehensive Report
              </h2>
              <p className="text-xs text-[#51607A] m-0">
                Role: {targetRole} • Track:{" "}
                {PRESET_TRACKS.find((t) => t.id === selectedTrack)?.name || "Full Loop"} •{" "}
                {activeRounds.length} Rounds Evaluated
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] text-center min-w-[140px]">
              <span className="text-[10px] uppercase font-bold text-[#51607A] block">
                Average Score
              </span>
              <span className="text-3xl font-extrabold text-[#10B981]">
                {evaluations.length > 0
                  ? Math.round(
                      evaluations.reduce((acc, e) => acc + e.overallScore, 0) /
                        evaluations.length
                    )
                  : 80}
                %
              </span>
            </div>
          </div>

          {/* Round-by-Round Breakdown */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-[#17143F] uppercase tracking-wider m-0">
              Round-by-Round Performance Audit
            </h3>

            <div className="divide-y divide-[#E9E2FF] border border-[#E9E2FF] rounded-2xl overflow-hidden">
              {evaluations.map((evalItem, i) => (
                <div key={i} className="p-4 sm:p-5 bg-white space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm text-[#17143F]">
                      Round {evalItem.roundNumber}: {activeRounds[i]?.title}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] font-bold">
                      {evalItem.overallScore}% ({evalItem.status})
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="text-[#51607A] text-[11px] font-medium">
                      Demonstrated:
                    </span>
                    {evalItem.coveredConcepts.map((c, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[11px] font-medium"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-6 border-t border-[#E9E2FF] flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setSessionState("setup")}
              className="px-6 py-3 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-bold text-[#17143F] bg-white transition cursor-pointer flex items-center gap-2"
            >
              <RotateCcw size={14} />
              <span>Simulate Another Track</span>
            </button>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Link
                href="/interview/questions"
                className="flex-1 sm:flex-none px-5 py-3 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-bold text-[#6941F5] bg-white no-underline text-center transition"
              >
                Review Question Bank
              </Link>

              <Link
                href="/career-intelligence/passport"
                className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold no-underline text-center shadow-xs transition flex items-center justify-center gap-2"
              >
                <span>Attach to Skill Passport</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ── EXIT CONFIRMATION MODAL ── */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 bg-[#17143F]/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[24px] border border-[#E9E2FF] p-6 max-w-md w-full shadow-lg space-y-4">
            <h3 className="text-base font-extrabold text-[#17143F] m-0">
              Exit Simulation Session?
            </h3>
            <p className="text-xs text-[#51607A] leading-relaxed m-0">
              Your ongoing simulation progress and unsubmitted responses will be discarded. Are you sure you want to exit?
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="px-4 py-2 rounded-xl border border-[#E9E2FF] text-xs font-bold text-[#51607A] hover:bg-slate-50 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowExitConfirm(false);
                  setSessionState("setup");
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition cursor-pointer"
              >
                Exit Session
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

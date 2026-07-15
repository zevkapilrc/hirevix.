"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mic, MicOff, Video, VideoOff, Phone, MessageSquare,
  Clock, TrendingUp, AlertCircle, CheckCircle2,
  Play, Pause, RotateCcw, Sparkles, Brain
} from "lucide-react";
import { PremiumCard } from "./Card";
import { PremiumButton } from "./Button";
import { PremiumBadge } from "./Badge";
import { PremiumProgress } from "./Progress";
import { ScrollReveal } from "./ScrollReveal";
import { fadeInUp, scaleUp, pulse } from "@/src/lib/animations/framer-variants";

const questions = [
  {
    id: 1,
    question: "Tell me about yourself and your experience with software development.",
    category: "Introduction",
    difficulty: "Easy",
    timeLimit: 120
  },
  {
    id: 2,
    question: "Describe a challenging technical problem you solved and your approach.",
    category: "Problem Solving",
    difficulty: "Medium",
    timeLimit: 180
  },
  {
    id: 3,
    question: "How do you handle disagreements with team members on technical decisions?",
    category: "Behavioral",
    difficulty: "Medium",
    timeLimit: 150
  },
  {
    id: 4,
    question: "Explain the concept of microservices architecture and when to use it.",
    category: "Technical",
    difficulty: "Hard",
    timeLimit: 200
  },
];

export function PremiumInterviewModule() {
  const [isRecording, setIsRecording] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(questions[0].timeLimit);
  const [isPaused, setIsPaused] = useState(false);
  const [confidenceScore, setConfidenceScore] = useState(0);
  const [eyeContactScore, setEyeContactScore] = useState(0);
  const [speechAnalysis, setSpeechAnalysis] = useState<any>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!isPaused && timeRemaining > 0) {
      const timer = setInterval(() => setTimeRemaining(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [timeRemaining, isPaused]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    // Simulate AI analysis
    setTimeout(() => {
      setConfidenceScore(85);
      setEyeContactScore(92);
      setSpeechAnalysis({
        pace: "Normal",
        clarity: 95,
        fillerWords: 3,
        vocabulary: "Advanced"
      });
    }, 2000);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsPaused(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setTimeRemaining(questions[currentQuestion + 1].timeLimit);
      setIsPaused(false);
      setConfidenceScore(0);
      setEyeContactScore(0);
      setSpeechAnalysis(null);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setTimeRemaining(questions[0].timeLimit);
    setIsPaused(false);
    setIsRecording(false);
    setConfidenceScore(0);
    setEyeContactScore(0);
    setSpeechAnalysis(null);
  };

  return (
    <div className="min-h-screen bg-[var(--color-black)]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--color-black)]/80 backdrop-blur-[var(--glass-blur-strong)] border-b border-[var(--glass-border)]">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-[var(--color-white)]"
            >
              <Brain className="w-5 h-5 text-[var(--color-burgundy)]" />
              <span className="text-lg font-bold font-display">AI Interview Arena</span>
            </motion.button>
            <PremiumBadge variant="info">Practice Mode</PremiumBadge>
          </div>
          
          <div className="flex items-center gap-3">
            <PremiumButton variant="outline" size="sm">Exit Session</PremiumButton>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Main Interview Area */}
        <main className="flex-1 p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Video & AI Avatar */}
            <ScrollReveal>
              <div className="grid lg:grid-cols-3 gap-6">
                {/* AI Interviewer */}
                <PremiumCard variant="glass" className="lg:col-span-2 p-6">
                  <div className="relative aspect-video bg-[var(--color-black-elevated)] rounded-2xl overflow-hidden">
                    {/* AI Avatar */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{
                          scale: [1, 1.05, 1],
                          opacity: [0.8, 1, 0.8],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="w-32 h-32 rounded-full bg-gradient-to-br from-[var(--color-burgundy)] to-[var(--color-burgundy-dark)] flex items-center justify-center shadow-[var(--shadow-burgundy)]"
                      >
                        <Sparkles className="w-16 h-16 text-white" />
                      </motion.div>
                    </div>
                    
                    {/* User Video Feed */}
                    {isVideoOn && (
                      <div className="absolute bottom-4 right-4 w-32 h-24 rounded-xl bg-[var(--color-gray-800)] border-2 border-[var(--glass-border)] overflow-hidden">
                        <div className="w-full h-full flex items-center justify-center">
                          <Video className="w-8 h-8 text-[var(--color-white-muted)]" />
                        </div>
                      </div>
                    )}
                    
                    {/* Recording Indicator */}
                    <AnimatePresence>
                      {isRecording && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/20 border border-red-500/30"
                        >
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="w-2 h-2 rounded-full bg-red-500"
                          />
                          <span className="text-xs font-semibold text-red-400">Recording</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    {/* Timer */}
                    <div className="absolute top-4 right-4 px-4 py-2 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[var(--color-burgundy)]" />
                        <span className={`text-lg font-mono font-bold ${timeRemaining < 30 ? "text-red-400" : "text-[var(--color-white)]"}`}>
                          {formatTime(timeRemaining)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Controls */}
                  <div className="flex items-center justify-center gap-4 mt-6">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                        isVideoOn 
                          ? "bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white)]" 
                          : "bg-red-500/20 border border-red-500/30 text-red-400"
                      }`}
                    >
                      <Video className="w-6 h-6" />
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsAudioOn(!isAudioOn)}
                      className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                        isAudioOn 
                          ? "bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white)]" 
                          : "bg-red-500/20 border border-red-500/30 text-red-400"
                      }`}
                    >
                      {isAudioOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={isRecording ? handleStopRecording : handleStartRecording}
                      className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
                        isRecording 
                          ? "bg-red-500 text-white" 
                          : "bg-[var(--color-burgundy)] text-white"
                      }`}
                    >
                      {isRecording ? <Pause className="w-7 h-7" /> : <Mic className="w-7 h-7" />}
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleRestart}
                      className="w-14 h-14 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white)] flex items-center justify-center"
                    >
                      <RotateCcw className="w-6 h-6" />
                    </motion.button>
                  </div>
                </PremiumCard>
                
                {/* Real-time Analysis */}
                <PremiumCard variant="glass" className="p-6 space-y-6">
                  <h3 className="text-lg font-semibold text-[var(--color-white)]">Real-time Analysis</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[var(--color-white)]">Confidence Score</span>
                        <span className="text-[var(--color-white-muted)]">{confidenceScore}%</span>
                      </div>
                      <PremiumProgress value={confidenceScore} size="sm" variant="success" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[var(--color-white)]">Eye Contact</span>
                        <span className="text-[var(--color-white-muted)]">{eyeContactScore}%</span>
                      </div>
                      <PremiumProgress value={eyeContactScore} size="sm" variant="default" />
                    </div>
                    
                    {speechAnalysis && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-3 pt-4 border-t border-[var(--glass-border)]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[var(--color-white-muted)]">Speech Pace</span>
                          <span className="text-sm font-medium text-[var(--color-white)]">{speechAnalysis.pace}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[var(--color-white-muted)]">Clarity</span>
                          <span className="text-sm font-medium text-emerald-400">{speechAnalysis.clarity}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[var(--color-white-muted)]">Filler Words</span>
                          <span className="text-sm font-medium text-[var(--color-white)]">{speechAnalysis.fillerWords}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[var(--color-white-muted)]">Vocabulary</span>
                          <span className="text-sm font-medium text-[var(--color-burgundy)]">{speechAnalysis.vocabulary}</span>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </PremiumCard>
              </div>
            </ScrollReveal>
            
            {/* Question Panel */}
            <ScrollReveal delay={0.1}>
              <PremiumCard variant="glass" className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <PremiumBadge variant="info">{questions[currentQuestion].category}</PremiumBadge>
                      <PremiumBadge variant={questions[currentQuestion].difficulty === "Easy" ? "success" : questions[currentQuestion].difficulty === "Medium" ? "warning" : "error"}>
                        {questions[currentQuestion].difficulty}
                      </PremiumBadge>
                    </div>
                    <p className="text-2xl font-semibold text-[var(--color-white)] leading-relaxed">
                      {questions[currentQuestion].question}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[var(--color-white-muted)]">Question</p>
                    <p className="text-2xl font-bold text-[var(--color-burgundy)]">
                      {currentQuestion + 1}/{questions.length}
                    </p>
                  </div>
                </div>
                
                {/* Navigation */}
                <div className="flex items-center justify-between pt-6 border-t border-[var(--glass-border)]">
                  <div className="flex items-center gap-2">
                    {questions.map((_, index) => (
                      <div
                        key={index}
                        className={`w-3 h-3 rounded-full transition-colors ${
                          index === currentQuestion 
                            ? "bg-[var(--color-burgundy)]" 
                            : index < currentQuestion 
                              ? "bg-emerald-500" 
                              : "bg-[var(--color-gray-700)]"
                        }`}
                      />
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {currentQuestion > 0 && (
                      <PremiumButton variant="outline" onClick={() => setCurrentQuestion(prev => prev - 1)}>
                        Previous
                      </PremiumButton>
                    )}
                    {currentQuestion < questions.length - 1 ? (
                      <PremiumButton onClick={handleNextQuestion} icon={<MessageSquare className="w-4 h-4" />}>
                        Next Question
                      </PremiumButton>
                    ) : (
                      <PremiumButton icon={<CheckCircle2 className="w-4 h-4" />}>
                        Complete Interview
                      </PremiumButton>
                    )}
                  </div>
                </div>
              </PremiumCard>
            </ScrollReveal>
            
            {/* Tips Panel */}
            <ScrollReveal delay={0.2}>
              <PremiumCard variant="glass" className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-burgundy)]/10 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-[var(--color-burgundy)]" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-[var(--color-white)] mb-2">AI Tips</h4>
                    <ul className="space-y-2 text-sm text-[var(--color-white-muted)]">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>Maintain eye contact with the camera to appear more engaged</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>Speak clearly and at a moderate pace for better comprehension</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>Use the STAR method (Situation, Task, Action, Result) for behavioral questions</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </PremiumCard>
            </ScrollReveal>
          </div>
        </main>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Server,
  Database,
  Layers,
  Cpu,
  Globe,
  Radio,
  HardDrive,
  Send,
  Sparkles,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  RotateCcw
} from "lucide-react";
import { AnswerAnalysisModal, AnswerEvaluationResult } from "./AnswerAnalysisModal";

interface ArchNode {
  id: string;
  type: string;
  label: string;
  x: number;
  y: number;
  icon: any;
}

export function SystemDesignArena() {
  const [activeProblem, setActiveProblem] = useState("url_shortener");
  const [candidateExplanation, setCandidateExplanation] = useState(`1. Requirements & Scale:
- 100M writes/month (~40 writes/sec), 100:1 read-to-write ratio (~4,000 reads/sec).
- 5-year storage capacity: 6 billion URLs (~3 TB storage).
- Sub-10ms read latency with 99.99% availability.

2. Short URL Encoding:
- Base62 encoding (a-z, A-Z, 0-9) yielding 62^7 = 3.5 Trillion unique 7-character keys.
- Pre-allocated Key Generation Service (KGS) prevents real-time collision race conditions.

3. Architecture & Caching:
- Client -> Cloudflare CDN -> ALB -> Stateless App Cluster -> Redis (LRU top 20% URLs) -> PostgreSQL Sharded Cluster.
- Async Kafka queue publishes click events to ClickHouse for analytics processing.

4. Trade-offs & Reliability:
- HTTP 302 redirect preferred over 301 to ensure accurate analytics telemetry.
- Multi-master Redis replication with automatic failover sentinel.`);

  const [nodes, setNodes] = useState<ArchNode[]>([
    { id: "1", type: "Client", label: "Mobile / Web Client", x: 40, y: 50, icon: Globe },
    { id: "2", type: "LoadBalancer", label: "App Load Balancer", x: 220, y: 50, icon: Radio },
    { id: "3", type: "Service", label: "Shortener API Service", x: 420, y: 50, icon: Server },
    { id: "4", type: "Cache", label: "Redis LRU Cache", x: 620, y: 20, icon: Layers },
    { id: "5", type: "Database", label: "PostgreSQL DB Cluster", x: 620, y: 90, icon: Database },
  ]);

  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<AnswerEvaluationResult | null>(null);

  const COMPONENT_PALETTE = [
    { type: "Client", label: "Client App", icon: Globe },
    { type: "LoadBalancer", label: "Load Balancer", icon: Radio },
    { type: "Service", label: "Microservice", icon: Server },
    { type: "Cache", label: "Redis Cache", icon: Layers },
    { type: "Database", label: "Database", icon: Database },
    { type: "Queue", label: "Message Queue (Kafka)", icon: Cpu },
    { type: "Storage", label: "Object Storage (S3)", icon: HardDrive }
  ];

  const handleAddNode = (comp: any) => {
    const newNode: ArchNode = {
      id: `${comp.type}-${Date.now()}`,
      type: comp.type,
      label: comp.label,
      x: 100 + (nodes.length * 30),
      y: 80,
      icon: comp.icon
    };
    setNodes([...nodes, newNode]);
  };

  const handleRemoveNode = (id: string) => {
    setNodes(nodes.filter((n) => n.id !== id));
  };

  const handleSubmitSystemDesign = async () => {
    if (!candidateExplanation.trim() || isEvaluating) return;

    setIsEvaluating(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/interview/evaluate-advanced`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: "Design a URL Shortener service capable of generating 100M URLs/month with sub-10ms read latency.",
          user_answer: candidateExplanation,
          category: "system_design",
          expected_concepts: ["Requirements & Scale", "Base62 Encoding", "Key Generation Service", "Redis Caching", "Database Sharding", "HTTP 301 vs 302"]
        })
      });

      if (res.ok) {
        const json = await res.json();
        setEvaluation(json.evaluation);
      }
    } catch (e) {
      console.error("System design evaluation error:", e);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 text-[#28252D]">
      {/* Header */}
      <div className="bg-[#FFFFFF] p-5 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center shadow-sm">
            <Server size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-[16px] font-extrabold text-[#28252D]">System Design Arena</h2>
              <span className="text-[10px] font-bold bg-[#5F4A8B]/10 text-white px-2 py-0.5 rounded-full border border-[#5F4A8B]/20">
                Architecture Canvas
              </span>
            </div>
            <p className="text-[12px] text-[#536174]">
              Build architecture diagrams and provide evidence-grounded scaling & trade-off explanations.
            </p>
          </div>
        </div>

        <button
          onClick={handleSubmitSystemDesign}
          disabled={isEvaluating}
          className="px-6 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] disabled:opacity-50 text-white text-[12px] font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
        >
          {isEvaluating ? <span>Evaluating Architecture...</span> : <span>Submit for 7-Metric Evaluation</span>}
        </button>
      </div>

      {/* Interactive Component Palette & Visual Canvas */}
      <div className="bg-[#FFFFFF] p-5 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-bold uppercase tracking-wider text-[#536174]">
            Architecture Canvas Components
          </span>
          <span className="text-[11px] text-[#536174]">Click component to place on canvas</span>
        </div>

        {/* Palette Buttons */}
        <div className="flex flex-wrap gap-2 pb-3 border-b border-[#E6E1EC]">
          {COMPONENT_PALETTE.map((comp) => {
            const Icon = comp.icon;
            return (
              <button
                key={comp.type}
                onClick={() => handleAddNode(comp)}
                className="px-3 py-1.5 rounded-xl bg-[#F7F5F2] hover:bg-[#FFFFFF] text-[#28252D] text-[12px] font-bold border border-[#E6E1EC] flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Icon size={14} className="text-[#28252D]" />
                <span>+ {comp.label}</span>
              </button>
            );
          })}
        </div>

        {/* Visual Architecture Layout Area */}
        <div className="w-full min-h-[160px] bg-[#F7F5F2] rounded-xl border border-dashed border-[#E6E1EC] p-4 flex flex-wrap gap-3 items-center">
          {nodes.map((node) => {
            const Icon = node.icon;
            return (
              <div
                key={node.id}
                className="p-3 bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] shadow-xs flex items-center gap-2.5 group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#5F4A8B]/10 text-white flex items-center justify-center">
                  <Icon size={16} />
                </div>
                <div className="flex flex-col text-[12px]">
                  <span className="font-bold text-[#28252D]">{node.label}</span>
                  <span className="text-[10px] text-[#536174] font-mono">{node.type}</span>
                </div>
                <button
                  onClick={() => handleRemoveNode(node.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-[#B42318] hover:bg-[#B42318]/10 rounded transition-all cursor-pointer"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Candidate Written Explanation */}
      {evaluation ? (
        <AnswerAnalysisModal
          evaluation={evaluation}
          questionText="Design a URL shortener service handling 100M new URLs per month with sub-10ms read latency."
          userAnswerText={candidateExplanation}
          onContinue={() => setEvaluation(null)}
          onRetry={() => setEvaluation(null)}
        />
      ) : (
        <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <label className="text-[12px] font-bold uppercase tracking-wider text-[#536174]">
              Technical Proposal & Trade-offs
            </label>
            <span className="text-[11px] text-[#536174]">
              Evaluated on: Requirements (15%), Architecture (20%), Scalability (20%), Trade-offs (15%), Reliability (10%), Security (10%), Clarity (10%)
            </span>
          </div>

          <textarea
            rows={12}
            value={candidateExplanation}
            onChange={(e) => setCandidateExplanation(e.target.value)}
            className="w-full p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[13px] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] leading-relaxed resize-none font-mono"
          />
        </div>
      )}
    </div>
  );
}

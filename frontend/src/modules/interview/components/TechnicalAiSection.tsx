"use client";

import React, { useState } from "react";
import { Cpu, Sparkles, BookOpen, CheckCircle2, ChevronRight, Layers, Database, Activity, Code } from "lucide-react";

export const TechnicalAiSection: React.FC = () => {
  const [selectedRoleTrack, setSelectedRoleTrack] = useState<"ai_engineer" | "fullstack" | "backend">("ai_engineer");

  const aiTopics = [
    {
      title: "Generative AI & LLM Systems",
      icon: <Sparkles size={16} className="text-[#120D2B]" />,
      description: "Transformer mechanics, multi-head attention, context window utilization, and temperature decoding.",
      concepts: ["Self-Attention vs Cross-Attention", "Rotary Position Embeddings (RoPE)", "KV-Cache Management", "Temperature / Top-P sampling"],
      sampleQuestion: "How does KV-caching reduce computational complexity during autoregressive token generation from O(N^2) to O(N)?",
      expectedDepth: "Candidate should explain that past token key and value projections are memoized in GPU VRAM so only the latest single prompt token computes Q @ K^T on each forward pass.",
    },
    {
      title: "RAG & Vector Retrieval",
      icon: <Database size={16} className="text-[#120D2B]" />,
      description: "Dense embeddings, chunking strategies, vector index algorithms (HNSW), and cross-encoder re-ranking.",
      concepts: ["Cosine vs Dot Product distance", "HNSW vs Flat indexing tradeoffs", "Semantic vs Hybrid search (BM25 + Dense)", "Hallucination mitigation via citation grounding"],
      sampleQuestion: "When would you prefer HNSW over IVF indexing in a production vector database?",
      expectedDepth: "HNSW maintains a multi-layer proximity graph offering superior recall (98%+) with sub-10ms latency at the cost of higher RAM consumption. IVF requires training centroids and cluster probes.",
    },
    {
      title: "Deep Learning & PyTorch",
      icon: <Cpu size={16} className="text-[#120D2B]" />,
      description: "Autograd backpropagation, custom loss functions, multi-GPU DDP (DistributedDataParallel), and mixed precision.",
      concepts: ["Gradient accumulation", "FP16 / BF16 mixed precision", "LoRA (Low-Rank Adaptation) parameter efficiency", "Vanishing / Exploding gradients"],
      sampleQuestion: "Explain the mathematical premise behind LoRA fine-tuning.",
      expectedDepth: "Decomposes the high-rank weight update matrix Delta_W (d x k) into two low-rank matrices B (d x r) and A (r x k) where r << min(d, k), reducing trainable parameters by 99% while freezing base weights.",
    },
    {
      title: "MLOps & Model Deployment",
      icon: <Layers size={16} className="text-[#120D2B]" />,
      description: "Containerization, Triton inference server, dynamic request batching, vLLM PagedAttention, and telemetry.",
      concepts: ["PagedAttention memory fragmentation reduction", "CUDA out-of-memory (OOM) recovery", "Async FastAPI token streaming", "Data drift & latency monitoring"],
      sampleQuestion: "How does continuous batching differ from traditional static batching in LLM serving?",
      expectedDepth: "Static batching waits for a fixed batch size and delays until the slowest generation finishes. Continuous batching evicts finished requests token-by-token and injects incoming requests dynamically, boosting throughput 3-5x.",
    },
  ];

  return (
    <section className="bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] p-6 sm:p-8 shadow-xs space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E3F5] pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-[#EEE9E0] px-2 py-0.5 rounded-full border border-[#E7E3F5]">
              Role Depth
            </span>
            <span className="text-xs text-[#6B6585]">•</span>
            <span className="text-xs text-[#6B6585] font-semibold">Specialized Track</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B1535] tracking-tight">
            AI Engineer & Technical Depth Module
          </h2>
          <p className="text-xs text-[#6B6585] mt-0.5">
            Rigorous technical interrogation modules covering LLM architectures, vector retrieval, PyTorch internals, and production MLOps.
          </p>
        </div>

        {/* Track Pills */}
        <div className="flex items-center gap-1.5 bg-[#EEE9E0]/50 p-1 rounded-xl border border-[#E7E3F5]">
          <button
            onClick={() => setSelectedRoleTrack("ai_engineer")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              selectedRoleTrack === "ai_engineer"
                ? "bg-[#120D2B] text-[#FFFCF7] shadow-2xs"
                : "text-[#6B6585] hover:text-[#1B1535]"
            }`}
          >
            AI Engineer
          </button>
          <button
            onClick={() => setSelectedRoleTrack("backend")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              selectedRoleTrack === "backend"
                ? "bg-[#120D2B] text-[#FFFCF7] shadow-2xs"
                : "text-[#6B6585] hover:text-[#1B1535]"
            }`}
          >
            Backend & Systems
          </button>
          <button
            onClick={() => setSelectedRoleTrack("fullstack")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              selectedRoleTrack === "fullstack"
                ? "bg-[#120D2B] text-[#FFFCF7] shadow-2xs"
                : "text-[#6B6585] hover:text-[#1B1535]"
            }`}
          >
            Full Stack Web
          </button>
        </div>
      </div>

      {/* Grid of Specialized Competency Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {aiTopics.map((topic, idx) => (
          <div
            key={idx}
            className="bg-[#EEE9E0]/40 rounded-2xl border border-[#E7E3F5] p-5 space-y-4 hover:border-[#120D2B]/40 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#FFFCF7] border border-[#E7E3F5] flex items-center justify-center shrink-0">
                  {topic.icon}
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#1B1535]">{topic.title}</h3>
                  <p className="text-[11px] text-[#6B6585] line-clamp-1">{topic.description}</p>
                </div>
              </div>

              {/* Core Concepts Badges */}
              <div className="flex flex-wrap gap-1">
                {topic.concepts.map((c) => (
                  <span
                    key={c}
                    className="px-2 py-0.5 rounded-md bg-[#FFFCF7] border border-[#E7E3F5] text-[10px] font-semibold text-[#6B6585]"
                  >
                    {c}
                  </span>
                ))}
              </div>

              {/* Sample Question & Depth Box */}
              <div className="bg-[#FFFCF7] p-3.5 rounded-xl border border-[#E7E3F5] space-y-2 text-xs">
                <div>
                  <span className="font-extrabold text-[#1B1535] block mb-0.5">
                    Interview Question:
                  </span>
                  <p className="text-[#1B1535] italic font-medium leading-snug">
                    &ldquo;{topic.sampleQuestion}&rdquo;
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E7E3F5] text-[11px] text-[#6B6585] leading-relaxed">
                  <span className="font-bold text-[#1B1535]">Expected Candidate Depth: </span>
                  {topic.expectedDepth}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E7E3F5]/70 flex items-center justify-between text-xs">
              <span className="text-[11px] text-[#6B6585] font-mono">Benchmark Depth: Advanced</span>
              <span className="text-xs font-bold text-[#120D2B] hover:text-[#0A1F5C] hover:underline flex items-center gap-1 cursor-pointer">
                <span>Practice Topic Questions</span>
                <ChevronRight size={12} />
              </span>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

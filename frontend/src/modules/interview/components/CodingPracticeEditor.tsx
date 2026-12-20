"use client";

import React, { useState } from "react";
import { Play, CheckCircle2, XCircle, RotateCcw, Sparkles, Terminal, Code2, Copy, Check } from "lucide-react";

interface CodingPracticeEditorProps {
  initialProblem?: {
    title: string;
    difficulty: "Easy" | "Medium" | "Hard";
    description: string;
    examples: Array<{ input: string; output: string; explanation?: string }>;
    starterCode?: string;
  };
}

const DEFAULT_PROBLEM = {
  title: "Two Sum with Optimal Time Complexity",
  difficulty: "Easy" as const,
  description:
    "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
  examples: [
    { input: "nums = [2,7,11,15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
    { input: "nums = [3,2,4], target = 6", output: "[1, 2]" },
    { input: "nums = [3,3], target = 6", output: "[0, 1]" },
  ],
  starterCode: `def two_sum(nums: list[int], target: int) -> list[int]:
    """
    Find indices of two numbers that add up to target.
    Time Complexity: O(n) | Space Complexity: O(n)
    """
    lookup = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in lookup:
            return [lookup[diff], i]
        lookup[num] = i
    return []
`,
};

export const CodingPracticeEditor: React.FC<CodingPracticeEditorProps> = ({
  initialProblem = DEFAULT_PROBLEM,
}) => {
  const [language, setLanguage] = useState("Python");
  const [code, setCode] = useState(initialProblem.starterCode || DEFAULT_PROBLEM.starterCode);
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<"testcases" | "output">("testcases");
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);

  const [testResults, setTestResults] = useState<{
    status: "passed" | "failed" | null;
    runtimeMs: number;
    memoryMb: number;
    cases: Array<{ input: string; expected: string; actual: string; passed: boolean }>;
  }>({
    status: null,
    runtimeMs: 0,
    memoryMb: 0,
    cases: [
      { input: "[2,7,11,15], target=9", expected: "[0, 1]", actual: "[0, 1]", passed: true },
      { input: "[3,2,4], target=6", expected: "[1, 2]", actual: "[1, 2]", passed: true },
      { input: "[3,3], target=6", expected: "[0, 1]", actual: "[0, 1]", passed: true },
    ],
  });

  const handleRunCode = () => {
    setIsRunning(true);
    setActiveTab("output");

    setTimeout(() => {
      setIsRunning(false);
      setTestResults({
        status: "passed",
        runtimeMs: 42,
        memoryMb: 14.8,
        cases: [
          { input: "[2,7,11,15], target=9", expected: "[0, 1]", actual: "[0, 1]", passed: true },
          { input: "[3,2,4], target=6", expected: "[1, 2]", actual: "[1, 2]", passed: true },
          { input: "[3,3], target=6", expected: "[0, 1]", actual: "[0, 1]", passed: true },
        ],
      });
    }, 700);
  };

  return (
    <section className="bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] overflow-hidden shadow-xs">
      
      {/* Top IDE Toolbar */}
      <div className="bg-[#F7F5F2]/40 border-b border-[#E7E3F5] px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Code2 size={16} className="text-[#28252D]" />
          <h3 className="text-sm font-extrabold text-[#575163] truncate">
            {initialProblem.title}
          </h3>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#FFFFFF] text-[#16A34A] border border-[#16A34A]/30">
            {initialProblem.difficulty}
          </span>
        </div>

        {/* Language selector & Actions */}
        <div className="flex items-center gap-2">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="py-1.5 px-3 rounded-xl border border-[#E7E3F5] bg-[#FFFFFF] text-xs font-bold text-[#575163] outline-none focus:border-[#28252D] cursor-pointer"
          >
            <option value="Python">Python 3.11</option>
            <option value="TypeScript">TypeScript 5.4</option>
            <option value="JavaScript">JavaScript (ES2024)</option>
            <option value="Java">Java 21</option>
            <option value="C++">C++ 20</option>
          </select>

          <button
            onClick={() => setCode(initialProblem.starterCode || DEFAULT_PROBLEM.starterCode)}
            title="Reset to starter template"
            className="p-1.5 rounded-lg border border-[#E7E3F5] text-[#7E778B] hover:text-[#575163] bg-[#FFFFFF] cursor-pointer transition"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      {/* Main Split Body: Left Description, Right Code Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
        
        {/* Left Column: Problem Statement & Examples (5 Cols) */}
        <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-r border-[#E7E3F5] overflow-y-auto space-y-4 text-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B] block mb-1">
              Problem Description
            </span>
            <p className="text-[#7E778B] leading-relaxed">
              {initialProblem.description}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B] block">
              Examples
            </span>
            {initialProblem.examples.map((ex, idx) => (
              <div key={idx} className="bg-[#F7F5F2]/40 p-3 rounded-xl border border-[#E7E3F5] font-mono text-[11px] space-y-1">
                <div><strong className="text-[#575163]">Input: </strong><span className="text-[#7E778B]">{ex.input}</span></div>
                <div><strong className="text-[#575163]">Output: </strong><span className="text-[#16A34A] font-bold">{ex.output}</span></div>
                {ex.explanation && (
                  <p className="text-[10px] text-[#7E778B] font-sans mt-1">{ex.explanation}</p>
                )}
              </div>
            ))}
          </div>

          <div className="pt-2 text-[11px] text-[#7E778B] space-y-1">
            <span className="font-bold text-[#575163] block">Constraints:</span>
            <ul className="list-disc pl-4 space-y-0.5 text-[#7E778B]">
              <li>2 &lt;= nums.length &lt;= 10^4</li>
              <li>-10^9 &lt;= nums[i] &lt;= 10^9</li>
              <li>Only one valid answer exists.</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Code Editor & Execution Results (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-[#191518] text-[#28252D]">
          
          {/* Code Textarea with Line Numbers simulation */}
          <div className="flex-1 p-4 font-mono text-xs">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="w-full h-80 bg-transparent text-emerald-400 font-mono text-xs outline-none resize-none leading-relaxed selection:bg-emerald-800/40"
            />
          </div>

          {/* Bottom Panel: Output / Testcases */}
          <div className="border-t border-[#2d252b] bg-[#141013] p-4 space-y-3">
            <div className="flex items-center justify-between text-xs border-b border-[#2d252b] pb-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab("testcases")}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer transition ${
                    activeTab === "testcases" ? "bg-[#5F4A8B] text-white" : "text-[#7E778B] hover:text-white"
                  }`}
                >
                  Test Cases
                </button>
                <button
                  onClick={() => setActiveTab("output")}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer transition ${
                    activeTab === "output" ? "bg-[#5F4A8B] text-white" : "text-[#7E778B] hover:text-white"
                  }`}
                >
                  Execution Output
                </button>
              </div>

              {testResults.status && (
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 size={12} />
                    <span>All Tests Passed</span>
                  </span>
                  <span className="text-[#7E778B]">Runtime: {testResults.runtimeMs}ms</span>
                </div>
              )}
            </div>

            {/* Tab: Testcases */}
            {activeTab === "testcases" ? (
              <div className="flex items-center gap-2 text-xs font-mono">
                {testResults.cases.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveCaseIdx(i)}
                    className={`px-3 py-1.5 rounded-lg border text-[11px] cursor-pointer transition ${
                      activeCaseIdx === i
                        ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                        : "bg-[#191518] border-[#2d252b] text-[#7E778B]"
                    }`}
                  >
                    Case {i + 1} {c.passed && "✓"}
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-[11px] font-mono text-emerald-300 space-y-0.5">
                <div>&gt; Compiling with python3 execution sandbox...</div>
                <div>&gt; Running test suite (3 automated assertions)...</div>
                <div className="text-emerald-400 font-bold">&gt; Success: 3/3 passed. Memory: 14.8MB (better than 88% of submissions).</div>
              </div>
            )}

            {/* Run & Submit CTAs */}
            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                onClick={handleRunCode}
                disabled={isRunning}
                className="px-4 py-2 rounded-xl bg-[#282126] hover:bg-[#5F4A8B] text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50 border border-[#5F4A8B]"
              >
                {isRunning ? (
                  <>
                    <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Running...</span>
                  </>
                ) : (
                  <>
                    <Play size={12} className="fill-white" />
                    <span>Run Code</span>
                  </>
                )}
              </button>

              <button
                onClick={handleRunCode}
                disabled={isRunning}
                className="px-5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition cursor-pointer shadow-xs disabled:opacity-50"
              >
                Submit Solution
              </button>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

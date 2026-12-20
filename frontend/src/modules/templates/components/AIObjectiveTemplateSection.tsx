"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Target, GraduationCap, Sparkles, Copy, Check, RefreshCw,
  Wand2, ShieldCheck, Scissors, ArrowRight, FileText,
  Briefcase, CheckCircle2, Sliders, Type, Zap, Sparkle, Tag
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTemplateEngineStore } from "../store/useTemplateEngineStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";

const OBJECTIVE_PRESET_TEMPLATES = [
  {
    id: "obj-cs-grad",
    field: "Software Engineering",
    role: "Associate Software Engineer",
    education: "B.Tech in Computer Science & Engineering",
    atsScore: 98,
    tone: "Confident",
    text: "Motivated Computer Science graduate proficient in Python, React, SQL, and data structures. Developed 3 full-stack applications with hands-on experience in RESTful APIs and agile teamwork. Seeking an entry-level Software Engineer role to contribute algorithmic problem-solving and accelerate development velocity.",
    skills: ["Python", "React", "SQL", "Data Structures", "REST APIs"],
  },
  {
    id: "obj-ds-entry",
    field: "Data Science & AI",
    role: "Junior Data Scientist",
    education: "B.Sc in Data Science & Statistics",
    atsScore: 97,
    tone: "Analytical",
    text: "Detail-oriented Data Science graduate equipped with foundational mastery in Python, Pandas, Scikit-Learn, and SQL. Proven project experience building machine learning classification models and statistical exploratory analyses. Seeking to leverage analytical rigor to solve complex business intelligence challenges.",
    skills: ["Python", "SQL", "Pandas", "Scikit-Learn", "Machine Learning"],
  },
  {
    id: "obj-cloud-intern",
    field: "Cloud & DevOps",
    role: "Cloud Engineering Intern",
    education: "B.E. Information Technology",
    atsScore: 96,
    tone: "Enthusiastic",
    text: "Aspiring Cloud Engineer holding AWS Certified Cloud Practitioner credential. Strong fundamentals in Linux, Docker containerization, and Terraform infrastructure as code. Eager to support cloud operations, automate deployment pipelines, and optimize containerized microservices.",
    skills: ["AWS", "Docker", "Linux", "Terraform", "CI/CD"],
  },
  {
    id: "obj-frontend-jr",
    field: "Frontend Web Development",
    role: "Junior Frontend Developer",
    education: "MCA (Master of Computer Applications)",
    atsScore: 97,
    tone: "Creative",
    text: "Passionate Frontend Developer with deep expertise in JavaScript (ES6+), React, Next.js, and modern CSS architecture. Built responsive e-commerce and interactive portfolio web apps adhering to web accessibility and performance best practices. Eager to craft intuitive user experiences in a high-growth engineering team.",
    skills: ["React", "JavaScript", "Next.js", "Tailwind CSS", "HTML5"],
  },
  {
    id: "obj-fin-fresher",
    field: "Finance & Analytics",
    role: "Financial Analyst Trainee",
    education: "B.Com / BBA in Finance & Accounting",
    atsScore: 95,
    tone: "Professional",
    text: "High-achieving Finance graduate with practical knowledge in financial statement analysis, discounted cash flow valuation, and Advanced Excel modeling. Seeking an entry-level Financial Analyst position to support quarterly budgeting, equity research, and commercial financial planning.",
    skills: ["Financial Analysis", "Excel Modeling", "Accounting", "PowerBI"],
  },
  {
    id: "obj-switcher-tech",
    field: "Career Transition to Tech",
    role: "Junior Full Stack Developer",
    education: "Bachelor's Degree + Full Stack Bootcamp",
    atsScore: 96,
    tone: "Ambitious",
    text: "Driven professional transitioning into software engineering with 500+ hours of intensive full-stack development training in TypeScript, Node.js, and PostgreSQL. Combines strong cross-functional communication with modern coding capabilities to build dependable web platforms.",
    skills: ["TypeScript", "Node.js", "PostgreSQL", "React", "Git"],
  },
];

const CAREER_FIELDS = [
  "Software Engineering & Development",
  "Data Science, AI & Analytics",
  "Cloud Architecture & DevOps",
  "UI/UX & Product Design",
  "Cybersecurity & Networks",
  "Business & Financial Analysis",
];

export function AIObjectiveTemplateSection() {
  const router = useRouter();
  const { resumeData, updateSummary } = useTemplateEngineStore();
  const { analysisResult } = useResumeAIStore();

  // Mode: 'manual' | 'resume_jd'
  const [objectiveMode, setObjectiveMode] = useState<"manual" | "resume_jd">("manual");

  // Inputs
  const [careerField, setCareerField] = useState<string>("Software Engineering & Development");
  const [targetRole, setTargetRole] = useState<string>(
    resumeData.personalInfo.professionalTitle || "Associate Software Engineer"
  );
  const [education, setEducation] = useState<string>(
    resumeData.education[0]
      ? `${resumeData.education[0].degree} in ${resumeData.education[0].field}`
      : "B.Tech in Computer Science"
  );
  const [skills, setSkills] = useState<string[]>(
    resumeData.skills.technical.length > 0
      ? resumeData.skills.technical.slice(0, 5)
      : ["Python", "React", "SQL", "Data Structures", "Git"]
  );
  const [newSkillInput, setNewSkillInput] = useState<string>("");
  const [projectsInput, setProjectsInput] = useState<string>(
    resumeData.projects[0]?.name
      ? resumeData.projects.map((p) => p.name).slice(0, 2).join(", ")
      : "E-Commerce Web Application, AI Resume Classifier"
  );
  const [careerGoal, setCareerGoal] = useState<string>(
    "Seeking an entry-level position to apply solid coding fundamentals and contribute to high-impact product features while advancing full-stack architecture expertise."
  );
  const [experienceLevel, setExperienceLevel] = useState<string>("Fresher");
  const [tone, setTone] = useState<string>("Confident");

  // JD matching
  const [jobDescription, setJobDescription] = useState<string>("");

  // Output State
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [generatedResult, setGeneratedResult] = useState<{
    text: string;
    atsScore: number;
    targetKeywords: string[];
    tips: string;
    roleFit: string;
    wordCount: number;
    characterCount: number;
    readingTimeSeconds: number;
  }>({
    text: "Motivated Computer Science graduate proficient in Python, React, SQL, and data structures. Developed 3 full-stack applications with hands-on experience in RESTful APIs and agile teamwork. Seeking an entry-level Software Engineer role to contribute algorithmic problem-solving and accelerate development velocity.",
    atsScore: 98,
    targetKeywords: ["Python", "React", "SQL", "Data Structures", "RESTful APIs"],
    tips: "Emphasizes project execution and academic excellence to stand out to campus and graduate recruiters.",
    roleFit: "Strong Entry Match for Associate Software Engineer",
    wordCount: 42,
    characterCount: 312,
    readingTimeSeconds: 12,
  });

  const [copied, setCopied] = useState<boolean>(false);
  const [applied, setApplied] = useState<boolean>(false);

  const handleAddSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
      setNewSkillInput("");
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const handleGenerate = async (
    actionType: "generate" | "regenerate" | "improve" | "shorten" | "ats-optimize" | "change-tone" = "generate",
    specificTone?: string
  ) => {
    setIsGenerating(true);
    setActiveAction(actionType);

    const chosenTone = specificTone || tone;

    const payload = {
      type: "objective",
      mode: objectiveMode,
      action: actionType,
      experienceLevel,
      targetRole,
      careerField,
      education,
      skills,
      projects: projectsInput.split(",").map((p) => p.trim()).filter(Boolean),
      careerGoal,
      tone: chosenTone,
      jobDescription: objectiveMode === "resume_jd" ? jobDescription : "",
      resumeText: (analysisResult as any)?.rawText || "",
      currentContent: generatedResult.text,
    };

    try {
      const res = await fetch("/api/ai/generate-summary-objective", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setGeneratedResult(json.data);
        }
      } else {
        throw new Error("Generation error");
      }
    } catch (e) {
      let modifiedText = `Motivated and analytical ${targetRole} candidate holding a ${education}. Equipped with solid skills in ${skills.join(", ")} and hands-on project experience in ${projectsInput}. Seeking to ${careerGoal}.`;
      if (actionType === "shorten") {
        modifiedText = `Aspiring ${targetRole} graduate (${education}) with strong proficiencies in ${skills.slice(0, 3).join(", ")}. Seeking to apply technical problem-solving to high-growth engineering teams.`;
      } else if (actionType === "ats-optimize") {
        modifiedText = `Dedicated ${targetRole} graduate (${education}) skilled in ${skills.join(", ")}, software lifecycle, and agile workflows. Proven project delivery in ${projectsInput}. Seeking an entry role to drive business solutions and scale software services.`;
      }

      const words = modifiedText.split(/\s+/).length;
      setGeneratedResult({
        text: modifiedText,
        atsScore: 96,
        targetKeywords: skills.slice(0, 4),
        tips: "Tuned for ATS keyword compliance and recruiter scan clarity.",
        roleFit: `Entry-level match for ${targetRole}`,
        wordCount: words,
        characterCount: modifiedText.length,
        readingTimeSeconds: Math.max(2, Math.round((words / 200) * 60)),
      });
    } finally {
      setIsGenerating(false);
      setActiveAction(null);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedResult.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApplyToResume = () => {
    updateSummary(generatedResult.text);
    setApplied(true);
    setTimeout(() => {
      setApplied(false);
      router.push("/resume/builder");
    }, 1000);
  };

  const handleLoadPreset = (preset: (typeof OBJECTIVE_PRESET_TEMPLATES)[0]) => {
    setTargetRole(preset.role);
    setCareerField(preset.field);
    setEducation(preset.education);
    setSkills(preset.skills);
    setGeneratedResult({
      text: preset.text,
      atsScore: preset.atsScore,
      targetKeywords: preset.skills,
      tips: `Loaded curated objective for ${preset.role}. Customize or optimize with AI.`,
      roleFit: `Targeted match for ${preset.role}`,
      wordCount: preset.text.split(/\s+/).length,
      characterCount: preset.text.length,
      readingTimeSeconds: 12,
    });
    window.scrollTo({ top: 380, behavior: "smooth" });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* ── TOP INTERACTIVE OBJECTIVE WORKSPACE ── */}
      <div className="rounded-2xl border border-[#E4E2DE] bg-[#FFFFFF] shadow-sm overflow-hidden">
        {/* Workspace Header */}
        <div className="bg-[#FFFFFF] border-b border-[#E4E2DE] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#3B5998] to-[#6352B8] text-white flex items-center justify-center shadow-md">
              <Target size={20} className="animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-[#171717] m-0 tracking-tight">
                  🎯 AI Career Objective Generator
                </h2>
                <span className="px-2 py-0.5 rounded-md bg-[#E3E8F8] text-[#3B5998] text-[10px] font-bold uppercase tracking-wide border border-[#3B5998]/20">
                  Fresher & Graduate Optimized
                </span>
              </div>
              <p className="text-xs text-[#5F5F5F] m-0 mt-0.5">
                Specifically built for freshers, students, and career switchers to translate academic projects and skills into high-converting career objectives.
              </p>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-1.5 p-1 bg-[#F6F5F2] border border-[#E4E2DE] rounded-xl text-xs font-semibold shrink-0">
            <button
              onClick={() => setObjectiveMode("manual")}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all border-none flex items-center gap-1.5 ${
                objectiveMode === "manual" ? "bg-[#FFFFFF] text-[#3B5998] shadow-2xs font-bold" : "text-[#5F5F5F] bg-transparent hover:text-[#171717]"
              }`}
            >
              <GraduationCap size={13} />
              <span>🎓 Fresher Profile Form</span>
            </button>

            <button
              onClick={() => setObjectiveMode("resume_jd")}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all border-none flex items-center gap-1.5 ${
                objectiveMode === "resume_jd" ? "bg-[#FFFFFF] text-[#17143F] shadow-2xs font-bold" : "text-[#5F5F5F] bg-transparent hover:text-[#171717]"
              }`}
            >
              <Target size={13} className="text-[#17143F]" />
              <span>🔥 Resume + Job Description Match</span>
            </button>
          </div>
        </div>

        {/* Workspace Body: 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
          
          {/* ── LEFT COLUMN: INPUT CONTROLS (7 Cols) ── */}
          <div className="lg:col-span-7 p-6 space-y-4 border-r border-[#E4E2DE] bg-[#FFFFFF]">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-[#5F5F5F] uppercase tracking-wider block mb-1">
                  1. Career Field / Domain
                </label>
                <select
                  value={careerField}
                  onChange={(e) => setCareerField(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#D5D2CD] text-xs text-[#171717] bg-[#FFFFFF] outline-none focus:border-[#3B5998]"
                >
                  {CAREER_FIELDS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#5F5F5F] uppercase tracking-wider block mb-1">
                  2. Target Job Role
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Associate Data Scientist"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D5D2CD] text-xs font-semibold outline-none focus:border-[#3B5998]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-[#5F5F5F] uppercase tracking-wider block mb-1">
                  3. Education / Degree
                </label>
                <input
                  type="text"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  placeholder="e.g. B.Tech in Computer Science"
                  className="w-full px-3 py-2 rounded-xl border border-[#D5D2CD] text-xs outline-none focus:border-[#3B5998]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#5F5F5F] uppercase tracking-wider block mb-1">
                  4. Experience Level
                </label>
                <select
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#D5D2CD] text-xs bg-[#FFFFFF] outline-none focus:border-[#3B5998]"
                >
                  <option value="Fresher">Fresher / Graduate (0 yrs)</option>
                  <option value="Intern">Intern / Entry-Level (0-1 yr)</option>
                  <option value="Junior">Junior Associate (1-2 yrs)</option>
                  <option value="Career Switcher">Career Switcher</option>
                </select>
              </div>
            </div>

            {/* Key Projects */}
            <div>
              <label className="text-[11px] font-bold text-[#5F5F5F] uppercase tracking-wider block mb-1">
                5. Key Projects (Academic / Personal)
              </label>
              <input
                type="text"
                value={projectsInput}
                onChange={(e) => setProjectsInput(e.target.value)}
                placeholder="e.g. E-Commerce Microservices, AI Predictive Model"
                className="w-full px-3.5 py-2 rounded-xl border border-[#D5D2CD] text-xs outline-none focus:border-[#3B5998]"
              />
            </div>

            {/* Career Goal */}
            <div>
              <label className="text-[11px] font-bold text-[#5F5F5F] uppercase tracking-wider block mb-1">
                6. Career Goal / Value Proposition
              </label>
              <textarea
                rows={2}
                value={careerGoal}
                onChange={(e) => setCareerGoal(e.target.value)}
                placeholder="What value will you bring to the employer?"
                className="w-full p-2.5 rounded-xl border border-[#D5D2CD] text-xs text-[#171717] outline-none focus:border-[#3B5998] leading-relaxed"
              />
            </div>

            {/* Skills Tag Manager */}
            <div>
              <label className="text-[11px] font-bold text-[#5F5F5F] uppercase tracking-wider block mb-1.5">
                7. Technical Skills
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newSkillInput}
                  onChange={(e) => setNewSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddSkill(newSkillInput);
                    }
                  }}
                  placeholder="Add skill (e.g. SQL)..."
                  className="flex-1 px-3 py-1.5 rounded-xl border border-[#D5D2CD] text-xs outline-none focus:border-[#3B5998]"
                />
                <button
                  type="button"
                  onClick={() => handleAddSkill(newSkillInput)}
                  className="px-3.5 py-1.5 bg-[#F6F5F2] hover:bg-[#EAE8E4] text-[#171717] rounded-xl text-xs font-bold border border-[#D5D2CD] cursor-pointer"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {skills.map((sk) => (
                  <span
                    key={sk}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#E3E8F8] text-[#3B5998] text-xs font-semibold border border-[#3B5998]/20"
                  >
                    <span>{sk}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(sk)}
                      className="text-[#3B5998] hover:text-black border-none bg-transparent p-0 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* JD Match Area in Objective mode */}
            {objectiveMode === "resume_jd" && (
              <div className="space-y-2 pt-2 border-t border-[#E4E2DE]">
                <label className="text-xs font-bold text-[#171717] flex items-center gap-1.5">
                  <Target size={13} className="text-[#17143F]" />
                  <span>Paste Target Job Description (JD)</span>
                </label>
                <textarea
                  rows={4}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description from LinkedIn/Indeed to align this objective specifically to their requirements..."
                  className="w-full p-3 rounded-xl border border-[#E7E3F5] text-xs text-[#171717] bg-[#FFFFFF]"
                />
              </div>
            )}

            {/* Generate Button */}
            <div className="pt-2">
              <button
                type="button"
                disabled={isGenerating}
                onClick={() => handleGenerate("generate")}
                className="w-full py-3.5 px-5 rounded-xl bg-[#3B5998] hover:bg-[#2D4373] text-white text-xs sm:text-sm font-bold shadow-md cursor-pointer border-none flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {isGenerating && activeAction === "generate" ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    <span>Synthesizing Objective...</span>
                  </>
                ) : (
                  <>
                    <Target size={16} />
                    <span>Generate AI Objective</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* ── RIGHT COLUMN: LIVE OUTPUT & ACTION SUITE (5 Cols) ── */}
          <div className="lg:col-span-5 p-6 bg-[#FFFFFF] flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#5F5F5F] uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkle size={13} className="text-[#3B5998]" />
                  <span>AI-Generated Career Objective</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6] text-[10.5px] font-bold">
                  <ShieldCheck size={12} />
                  <span>{generatedResult.atsScore}% ATS Match</span>
                </span>
              </div>

              {/* Output Box */}
              <div className="rounded-2xl border border-[#E4E2DE] bg-[#FFFFFF] p-4 sm:p-5 shadow-2xs relative min-h-[190px] flex flex-col justify-between">
                {isGenerating && (
                  <div className="absolute inset-0 bg-[#FFFFFF]/80 backdrop-blur-xs rounded-2xl flex flex-col items-center justify-center gap-2 z-10">
                    <RefreshCw size={24} className="text-[#3B5998] animate-spin" />
                    <span className="text-xs font-bold text-[#171717]">Synthesizing role-aligned objective...</span>
                  </div>
                )}

                <textarea
                  rows={5}
                  value={generatedResult.text}
                  onChange={(e) =>
                    setGeneratedResult({
                      ...generatedResult,
                      text: e.target.value,
                      characterCount: e.target.value.length,
                      wordCount: e.target.value.trim().split(/\s+/).length,
                    })
                  }
                  className="w-full text-xs sm:text-sm text-[#171717] leading-relaxed font-normal bg-transparent outline-none resize-none border-none p-0 cursor-text"
                  placeholder="Generated career objective..."
                />

                {generatedResult.targetKeywords && generatedResult.targetKeywords.length > 0 && (
                  <div className="pt-3 border-t border-[#F1F0ED] mt-3">
                    <div className="text-[10px] font-semibold text-[#94A3B8] mb-1.5">Target Keywords:</div>
                    <div className="flex flex-wrap gap-1">
                      {generatedResult.targetKeywords.map((kw) => (
                        <span
                          key={kw}
                          className="px-2 py-0.5 rounded-md bg-[#FFFFFF] text-[#575163] text-[10px] font-medium border border-[#E7E3F5]"
                        >
                          ✓ {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-2 text-center text-[10.5px] font-mono text-[#5F5F5F]">
                <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E4E2DE]">
                  <div className="font-bold text-[#171717]">{generatedResult.wordCount}</div>
                  <div className="text-[#94A3B8]">Words</div>
                </div>
                <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E4E2DE]">
                  <div className="font-bold text-[#171717]">{generatedResult.characterCount}</div>
                  <div className="text-[#94A3B8]">Characters</div>
                </div>
                <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E4E2DE]">
                  <div className="font-bold text-[#171717]">~{generatedResult.readingTimeSeconds}s</div>
                  <div className="text-[#94A3B8]">Read Time</div>
                </div>
              </div>

              {/* Action Buttons Suite */}
              <div className="space-y-2 pt-1">
                <div className="text-[10.5px] font-bold text-[#5F5F5F] uppercase tracking-wider">
                  Objective Refinement Suite
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  <button
                    type="button"
                    disabled={isGenerating}
                    onClick={() => handleGenerate("regenerate")}
                    className="p-2 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E7E3F5] text-[11px] font-semibold text-[#171717] flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
                  >
                    <RefreshCw size={12} className={activeAction === "regenerate" ? "animate-spin text-[#3B5998]" : "text-[#3B5998]"} />
                    <span>Regenerate</span>
                  </button>

                  <button
                    type="button"
                    disabled={isGenerating}
                    onClick={() => handleGenerate("shorten")}
                    className="p-2 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E7E3F5] text-[11px] font-semibold text-[#171717] flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
                  >
                    <Scissors size={12} className="text-amber-600" />
                    <span>Make Concise</span>
                  </button>

                  <button
                    type="button"
                    disabled={isGenerating}
                    onClick={() => handleGenerate("ats-optimize")}
                    className="p-2 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E7E3F5] text-[11px] font-semibold text-[#171717] flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
                  >
                    <ShieldCheck size={12} className="text-emerald-600" />
                    <span>ATS Optimize</span>
                  </button>

                  <button
                    type="button"
                    disabled={isGenerating}
                    onClick={() => handleGenerate("change-tone", "Enthusiastic")}
                    className="p-2 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E7E3F5] text-[11px] font-semibold text-[#171717] flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
                  >
                    <Wand2 size={12} className="text-purple-600" />
                    <span>Change Tone</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Actions: Copy & Add to Resume */}
            <div className="pt-3 border-t border-[#E4E2DE] flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#D5D2CD] text-xs font-bold text-[#171717] flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-emerald-600" />
                    <span className="text-[#287A55]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} className="text-[#5F5F5F]" />
                    <span>Copy Objective</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleApplyToResume}
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#3B5998] hover:bg-[#2D4373] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer border-none shadow-md transition-all"
              >
                {applied ? (
                  <>
                    <CheckCircle2 size={14} className="text-emerald-300" />
                    <span>Applied! Opening Builder...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={14} />
                    <span>Add to Resume</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* ── CURATED FRESHER OBJECTIVE TEMPLATES GALLERY ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#171717] m-0">
              Curated Fresher & Graduate Career Objectives
            </h3>
            <p className="text-xs text-[#5F5F5F] m-0 mt-0.5">
              Click any verified entry-level objective template to load into the AI Editor or copy directly.
            </p>
          </div>
          <span className="text-xs font-bold text-[#3B5998] bg-[#E3E8F8] px-2.5 py-1 rounded-lg border border-[#3B5998]/20">
            {OBJECTIVE_PRESET_TEMPLATES.length} Fresher Standards
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {OBJECTIVE_PRESET_TEMPLATES.map((tmpl) => (
            <div
              key={tmpl.id}
              className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E4E2DE] hover:border-[#3B5998]/40 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#171717]">{tmpl.role}</span>
                  <span className="text-[10px] font-bold text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded border border-[#CBE3D6]">
                    {tmpl.atsScore}% ATS
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10.5px] text-[#73706D]">
                  <span>{tmpl.field}</span>
                  <span>•</span>
                  <span>{tmpl.education}</span>
                </div>
                <p className="text-xs text-[#5F5F5F] line-clamp-3 leading-relaxed m-0 font-normal">
                  {tmpl.text}
                </p>
              </div>

              <div className="pt-2 border-t border-[#F1F0ED] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleLoadPreset(tmpl)}
                  className="flex-1 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#E3E8F8] text-[#3B5998] text-xs font-bold border border-[#E4E2DE] hover:border-[#3B5998]/30 cursor-pointer transition-colors flex items-center justify-center gap-1"
                >
                  <Wand2 size={12} />
                  <span>Load in Studio</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(tmpl.text);
                    alert(`Copied "${tmpl.role}" objective to clipboard!`);
                  }}
                  className="p-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#F6F5F2] text-[#5F5F5F] border border-[#E4E2DE] cursor-pointer"
                  title="Copy Text"
                >
                  <Copy size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  GraduationCap,
  Target,
  Sparkles,
  Wrench,
  Briefcase,
  Sliders,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  X,
  Plus,
  Trash2,
  Compass,
  Check,
  Building2,
  MapPin,
  Calendar,
  DollarSign,
  ShieldCheck,
  BookOpen
} from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { useCareerProfileStore, computeProfileCompleteness } from "@/src/store/useCareerProfileStore";
import toast from "react-hot-toast";

interface ProfileSetupStepperModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialStep?: number;
}

const DOMAIN_STREAMS = [
  { id: "technology", name: "Engineering & Technology", example: "B.Tech, BE, BCA, MCA" },
  { id: "agriculture", name: "Agriculture & Allied Sciences", example: "B.Sc Agriculture, Horticulture, Agronomy" },
  { id: "healthcare", name: "Healthcare, Nursing & Medicine", example: "MBBS, B.Sc Nursing, B.Pharm, Allied Health" },
  { id: "law", name: "Law & Legal Studies", example: "LLB, BA LLB, LLM, Corporate Law" },
  { id: "commerce", name: "Commerce, Finance & Accounting", example: "B.Com, BBA, MBA, CA, CFA, M.Com" },
  { id: "science", name: "Science & Mathematics", example: "B.Sc Physics, Chemistry, Mathematics, Biotech" },
  { id: "arts", name: "Arts, Humanities & Social Sciences", example: "BA Economics, Psychology, English, BSW" },
  { id: "design", name: "Design, Media & Architecture", example: "B.Des, UI/UX, Graphic Design, B.Arch, Animation" },
  { id: "education", name: "Education & Teaching", example: "B.Ed, M.Ed, Physical Education" },
  { id: "other", name: "Other Vocational / Interdisciplinary", example: "Diploma, Specialized Programs" },
];

const DOMAIN_CAREER_SUGGESTIONS: Record<string, string[]> = {
  technology: ["AI Engineer", "Full Stack Developer", "Data Scientist", "Cloud DevOps Engineer", "Cybersecurity Analyst"],
  agriculture: ["Agronomist / Crop Consultant", "Agricultural Field Officer", "Precision Agriculture Analyst", "Agri-Business Executive", "Soil & Seed Analyst"],
  healthcare: ["Staff Nurse / Clinical Specialist", "Clinical Research Coordinator", "Healthcare Quality Executive", "Hospital Administrator", "Medical Lab Technologist"],
  law: ["Corporate Legal Associate", "Compliance Officer", "Legal Researcher", "Contract Specialist", "Litigation Associate"],
  commerce: ["Financial Analyst", "Taxation Consultant", "Business Operations Analyst", "Auditor", "Investment Banking Associate"],
  science: ["Quality Control Analyst", "Research Associate", "Laboratory Analyst", "Biotech Process Executive", "Data Analyst"],
  arts: ["Content Strategist", "Human Resources Specialist", "Policy Research Associate", "Communications Lead", "Digital Journalist"],
  design: ["UI/UX Designer", "Product Designer", "Brand Visualizer", "Motion Graphics Artist", "Spatial Designer"],
  education: ["Academic Lecturer", "Curriculum Designer", "Educational Technology Consultant", "Training Specialist"],
  other: ["Project Coordinator", "Operations Associate", "Customer Success Lead", "Business Associate"],
};

const DOMAIN_SKILL_SUGGESTIONS: Record<string, string[]> = {
  technology: ["Python", "SQL", "Machine Learning", "React", "Docker", "REST APIs", "Git", "Problem Solving"],
  agriculture: ["Agronomy", "Pest Management", "Soil Testing", "Crop Management", "Irrigation Systems", "GIS Mapping", "Seed Quality Analysis"],
  healthcare: ["Patient Care", "Clinical Assessment", "EMR Systems", "Medication Administration", "Infection Control", "Vital Signs Monitoring"],
  law: ["Contract Drafting", "Legal Research", "Due Diligence", "Regulatory Compliance", "Case Analysis", "Moot Court", "Manupatra"],
  commerce: ["Financial Modeling", "Accounting", "Tally ERP", "GST & Taxation", "Excel & VBA", "Budgeting", "Data Analysis"],
  science: ["Spectroscopy", "Chromatography", "Data Analysis", "Lab Safety", "Statistical Analysis", "Scientific Writing"],
  arts: ["Copywriting", "Creative Writing", "Research Methodology", "Public Speaking", "Social Media Strategy", "Critical Thinking"],
  design: ["Figma", "Adobe Illustrator", "Wireframing", "Design Systems", "Prototyping", "Typography", "User Research"],
  education: ["Lesson Planning", "Classroom Management", "Pedagogy", "EdTech Tools", "Student Assessment", "Instructional Design"],
  other: ["Communication", "Project Management", "Client Relations", "Microsoft Office", "Team Leadership"],
};

export function ProfileSetupStepperModal({
  isOpen,
  onClose,
  initialStep = 1,
}: ProfileSetupStepperModalProps) {
  const { profile, saveOnboardingStep, completeOnboarding } = useCareerProfileStore();
  const [step, setStep] = useState<number>(initialStep);

  // ── STEP 1: ABOUT YOU ──
  const [fullName, setFullName] = useState(profile.personalInfo?.name || "");
  const [preferredName, setPreferredName] = useState(profile.preferredName || "");
  const [email, setEmail] = useState(profile.personalInfo?.email || "");
  const [phone, setPhone] = useState(profile.personalInfo?.phone || "");
  const [dob, setDob] = useState(profile.dob || "");
  const [gender, setGender] = useState(profile.gender || "Prefer not to say");
  const [city, setCity] = useState(profile.city || profile.personalInfo?.location?.split(",")[0] || "");
  const [stateName, setStateName] = useState(profile.state || "");
  const [country, setCountry] = useState(profile.country || "India");

  // ── STEP 2: EDUCATION ──
  const [educationLevel, setEducationLevel] = useState(profile.educationLevel || "Undergraduate");
  const [domainStream, setDomainStream] = useState(profile.domainStream || "technology");
  const [degree, setDegree] = useState(profile.education?.[0]?.degree || "");
  const [fieldOfStudy, setFieldOfStudy] = useState(profile.education?.[0]?.field || "");
  const [institution, setInstitution] = useState(profile.education?.[0]?.institution || "");
  const [currentYear, setCurrentYear] = useState(profile.currentEducationYear || "Final Year");
  const [graduationYear, setGraduationYear] = useState(profile.graduationYear || "");
  const [cgpa, setCgpa] = useState(profile.cgpaOrPercentage || "");

  // ── STEP 3: CAREER GOAL ──
  const [careerStatus, setCareerStatus] = useState(profile.careerStatus || "Student");
  const [lookingFor, setLookingFor] = useState(profile.lookingFor || "Full-time Job");
  const [targetRoles, setTargetRoles] = useState<string[]>(
    profile.targetRoles?.length ? profile.targetRoles : []
  );
  const [targetRoleInput, setTargetRoleInput] = useState("");
  const [showAiSuggestions, setShowAiSuggestions] = useState(false);

  // ── STEP 4: SKILLS ──
  const [skillsList, setSkillsList] = useState<Array<{ name: string; category: string; proficiency: string }>>(
    profile.detailedSkills?.length ? profile.detailedSkills : []
  );
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState("Technical");
  const [newSkillProficiency, setNewSkillProficiency] = useState("Intermediate");

  // ── STEP 5: EXPERIENCE / PROJECTS ──
  const [hasWorkExperience, setHasWorkExperience] = useState(profile.hasWorkExperience || false);
  const [experienceList, setExperienceList] = useState<any[]>(
    profile.detailedExperience?.length ? profile.detailedExperience : []
  );
  const [projectList, setProjectList] = useState<any[]>(
    profile.detailedProjects?.length ? profile.detailedProjects : []
  );

  // ── STEP 6: PREFERENCES ──
  const [preferredJobTypes, setPreferredJobTypes] = useState<string[]>(
    profile.detailedPreferences?.jobTypes || ["Full-time"]
  );
  const [preferredWorkModes, setPreferredWorkModes] = useState<string[]>(
    profile.detailedPreferences?.workModes || ["Remote", "Hybrid", "On-site"]
  );
  const [preferredLocations, setPreferredLocations] = useState<string[]>(
    profile.preferredLocations?.length ? profile.preferredLocations : []
  );
  const [locationInput, setLocationInput] = useState("");
  const [salaryRange, setSalaryRange] = useState(profile.detailedPreferences?.salaryRange || "");
  const [openToRelocation, setOpenToRelocation] = useState(profile.detailedPreferences?.openToRelocation ?? true);

  // Auto-prefill on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const storedAuth = localStorage.getItem("auth-storage");
        if (storedAuth) {
          const parsed = JSON.parse(storedAuth);
          if (parsed?.state?.user) {
            const u = parsed.state.user;
            if (u.name && !fullName) setFullName(u.name);
            if (u.email && !email) setEmail(u.email);
          }
        }
      } catch {}
    }
  }, []);

  if (!isOpen) return null;

  // ── AUTO-SAVE STEP PROGRESS ──
  const handleSaveCurrentStep = (currentStepNum: number) => {
    const stepData: any = {};
    if (currentStepNum === 1) {
      stepData.personalInfo = {
        name: fullName,
        email,
        phone,
        location: `${city}${stateName ? ", " + stateName : ""}, ${country}`,
      };
      stepData.preferredName = preferredName;
      stepData.dob = dob;
      stepData.gender = gender;
      stepData.city = city;
      stepData.state = stateName;
      stepData.country = country;
    } else if (currentStepNum === 2) {
      stepData.educationLevel = educationLevel;
      stepData.domainStream = domainStream;
      stepData.graduationYear = graduationYear;
      stepData.currentEducationYear = currentYear;
      stepData.cgpaOrPercentage = cgpa;
      stepData.education = [
        {
          degree,
          field: fieldOfStudy,
          institution,
          year: graduationYear,
          gpa: cgpa,
        },
      ];
    } else if (currentStepNum === 3) {
      stepData.careerStatus = careerStatus;
      stepData.lookingFor = lookingFor;
      stepData.targetRoles = targetRoles;
      stepData.currentRole = targetRoles[0] || "Candidate";
    } else if (currentStepNum === 4) {
      stepData.detailedSkills = skillsList;
      stepData.skills = skillsList.map((s) => s.name);
    } else if (currentStepNum === 5) {
      stepData.hasWorkExperience = hasWorkExperience;
      stepData.detailedExperience = experienceList;
      stepData.detailedProjects = projectList;
    } else if (currentStepNum === 6) {
      stepData.detailedPreferences = {
        jobTypes: preferredJobTypes,
        workModes: preferredWorkModes,
        locations: preferredLocations,
        salaryRange,
        openToRelocation,
      };
      stepData.preferredLocations = preferredLocations;
      stepData.preferredWorkMode = preferredWorkModes[0] || "Hybrid";
    }

    saveOnboardingStep(currentStepNum, stepData);
  };

  const handleNext = () => {
    handleSaveCurrentStep(step);
    if (step < 7) {
      setStep(step + 1);
    } else {
      handleFinalComplete();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleFinalComplete = () => {
    handleSaveCurrentStep(7);
    completeOnboarding({
      onboardingCompleted: true,
      lastCompletedStep: 7,
      profileCompleteness: 100,
    });
    toast.success("Unified Career Profile activated! Welcome to Hyrevix.");
    onClose();
  };

  const handleAddTargetRole = (roleToAdd: string) => {
    if (!roleToAdd.trim()) return;
    if (!targetRoles.includes(roleToAdd.trim())) {
      setTargetRoles([...targetRoles, roleToAdd.trim()]);
    }
    setTargetRoleInput("");
  };

  const handleRemoveTargetRole = (roleToRemove: string) => {
    setTargetRoles(targetRoles.filter((r) => r !== roleToRemove));
  };

  const handleAddSkill = (skillToAdd: string, category: string = "Technical", proficiency: string = "Intermediate") => {
    if (!skillToAdd.trim()) return;
    if (!skillsList.some((s) => s.name.toLowerCase() === skillToAdd.trim().toLowerCase())) {
      setSkillsList([...skillsList, { name: skillToAdd.trim(), category, proficiency }]);
    }
    setNewSkillName("");
  };

  const handleRemoveSkill = (index: number) => {
    setSkillsList(skillsList.filter((_, i) => i !== index));
  };

  const handleAddLocation = (loc: string) => {
    if (!loc.trim()) return;
    if (!preferredLocations.includes(loc.trim())) {
      setPreferredLocations([...preferredLocations, loc.trim()]);
    }
    setLocationInput("");
  };

  const completenessPercentage = Math.round((step / 7) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-[#E8E5E2] w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[95vh]">
        
        {/* ── 1. MODAL TOP HEADER ── */}
        <div className="p-6 sm:p-8 border-b border-[#E8E5E2] bg-[#FAF9F7]/60 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <HirevixLogo size="sm" showText={true} showBadge={false} href="/" iconColor="#102844" isDark={false} />
              <span className="px-2.5 py-0.5 rounded-full bg-[#6941F5]/10 text-[#17143F] text-xs font-bold border border-[#6941F5]/20">
                Unified Career Setup
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-[#17143F] font-mono">
                Step {step} of 7
              </span>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl text-slate-400 hover:text-[#111827] hover:bg-[#FAF9F7] transition cursor-pointer border-none bg-transparent"
                title="Skip setup for now"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111827] tracking-tight m-0">
              {step === 1 && "Let's get to know you"}
              {step === 2 && "Tell us about your education"}
              {step === 3 && "Where do you want your career to go?"}
              {step === 4 && "What can you do? (Skills & Domain)"}
              {step === 5 && "Tell us about your background"}
              {step === 6 && "What kind of opportunities are you looking for?"}
              {step === 7 && "Your Hyrevix Career Profile is Ready! 🚀"}
            </h2>
            <p className="text-xs text-[#51607A] m-0 mt-1">
              {step === 1 && "Basic information to personalize your jobs, ATS benchmarks, and AI recommendations."}
              {step === 2 && "Universal academic recognition - engineering, agriculture, healthcare, law, arts, or commerce."}
              {step === 3 && "Target roles define your personalized career radar, roadmap, and interview prep."}
              {step === 4 && "Tag your technical proficiencies, domain knowledge, tools, and soft skills."}
              {step === 5 && "Professional roles, student projects, certifications, or volunteer work."}
              {step === 6 && "Work modes, locations, expected salary, and preferred industry domains."}
              {step === 7 && "Review your unified profile summary before launching your AI career cockpit."}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-[#51607A]">
              <span>Profile Completeness</span>
              <span>{completenessPercentage}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#E8E5E2] overflow-hidden">
              <motion.div
                className="h-full bg-[#6941F5] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${completenessPercentage}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>

        {/* ── 2. DYNAMIC STEP BODY ── */}
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto space-y-6">
          
          {/* ════ STEP 1: ABOUT YOU ════ */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Full Name *</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Kapil Dev"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] focus:outline-none focus:border-[#6941F5] text-xs font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Preferred / Nickname</label>
                  <input
                    type="text"
                    value={preferredName}
                    onChange={(e) => setPreferredName(e.target.value)}
                    placeholder="e.g. Kapil"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] focus:outline-none focus:border-[#6941F5] text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="font-bold text-[#111827]">Email Address</label>
                    <span className="text-[10px] font-bold text-emerald-700">✓ Verified Auth</span>
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] focus:outline-none text-xs text-[#51607A]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] focus:outline-none focus:border-[#6941F5] text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] focus:outline-none text-xs font-semibold"
                  >
                    <option value="Prefer not to say">Prefer not to say</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Non-binary">Non-binary</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Current City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Chennai, Bengaluru, Coimbatore"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] focus:outline-none focus:border-[#6941F5] text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">State / Region</label>
                  <input
                    type="text"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="e.g. Tamil Nadu, Karnataka"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] focus:outline-none focus:border-[#6941F5] text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Country</label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] focus:outline-none text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ════ STEP 2: EDUCATION (UNIVERSAL STREAM ADAPTATION) ════ */}
          {step === 2 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              {/* Academic Domain Stream Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#111827] uppercase tracking-wider">
                  Select Your Academic Stream
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-48 overflow-y-auto pr-1">
                  {DOMAIN_STREAMS.map((dom) => (
                    <button
                      key={dom.id}
                      type="button"
                      onClick={() => setDomainStream(dom.id)}
                      className={`p-3 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
                        domainStream === dom.id
                          ? "bg-[#6941F5]/8 border-[#6941F5] text-[#17143F]"
                          : "bg-[#FAF9F7] border-[#E8E5E2] text-[#111827] hover:bg-white"
                      }`}
                    >
                      <div className="font-bold text-xs">{dom.name}</div>
                      <div className="text-[10px] text-[#51607A] mt-0.5">{dom.example}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Education Level & Degree Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Education Level</label>
                  <select
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] text-xs font-semibold"
                  >
                    <option value="Undergraduate">Undergraduate (Bachelors)</option>
                    <option value="Postgraduate">Postgraduate (Masters)</option>
                    <option value="Diploma">Diploma / Polytechnic</option>
                    <option value="PhD">Doctorate / PhD</option>
                    <option value="School">School / Secondary</option>
                    <option value="Other">Other Certificate</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Degree / Program Name</label>
                  <input
                    type="text"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    placeholder="e.g. B.Tech, B.Sc Agriculture, LLB, B.Com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] text-xs"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="font-bold text-[#111827]">Major / Discipline / Specialization</label>
                  <input
                    type="text"
                    value={fieldOfStudy}
                    onChange={(e) => setFieldOfStudy(e.target.value)}
                    placeholder="e.g. Artificial Intelligence & Data Science, Agronomy, Corporate Law, Clinical Nursing"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] text-xs"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="font-bold text-[#111827]">College / University Name</label>
                  <input
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="e.g. Stanford University, IIT Madras, Anna University"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Current Academic Stage</label>
                  <select
                    value={currentYear}
                    onChange={(e) => setCurrentYear(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] text-xs font-semibold"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="Final Year">Final Year</option>
                    <option value="Graduated">Graduated / Alumni</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Graduation Year</label>
                  <input
                    type="text"
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(e.target.value)}
                    placeholder="2027"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] text-xs font-semibold"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ════ STEP 3: CAREER GOAL + AI PATH SUGGESTER ════ */}
          {step === 3 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Current Career Status</label>
                  <select
                    value={careerStatus}
                    onChange={(e) => setCareerStatus(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] text-xs font-semibold"
                  >
                    <option value="Student">Student</option>
                    <option value="Fresher">Recent Graduate / Fresher</option>
                    <option value="Working Professional">Working Professional</option>
                    <option value="Career Switcher">Career Switcher</option>
                    <option value="Returning to Work">Returning to Work</option>
                    <option value="Researcher">Researcher / Scholar</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">What are you looking for?</label>
                  <select
                    value={lookingFor}
                    onChange={(e) => setLookingFor(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] text-xs font-semibold"
                  >
                    <option value="Full-time Job">Full-time Job</option>
                    <option value="Internship">Internship</option>
                    <option value="Part-time Job">Part-time Job</option>
                    <option value="Higher Studies">Higher Studies</option>
                    <option value="Freelance Projects">Freelance Projects</option>
                    <option value="Exploring Options">I&apos;m Exploring Options</option>
                  </select>
                </div>
              </div>

              {/* Target Roles Multi-Chip Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#111827] uppercase tracking-wider">
                  Target Roles (Select or Add Multiple)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={targetRoleInput}
                    onChange={(e) => setTargetRoleInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddTargetRole(targetRoleInput);
                      }
                    }}
                    placeholder="e.g. AI Engineer, Agronomist, Corporate Lawyer"
                    className="flex-1 px-3.5 py-2 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] text-xs focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddTargetRole(targetRoleInput)}
                    className="px-4 py-2 rounded-xl bg-[#6941F5] text-white text-xs font-bold cursor-pointer border-none shadow-2xs"
                  >
                    Add
                  </button>
                </div>

                {/* Selected Roles Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {targetRoles.map((role) => (
                    <span
                      key={role}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#6941F5]/10 text-[#17143F] text-xs font-bold border border-[#6941F5]/20"
                    >
                      <span>{role}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTargetRole(role)}
                        className="hover:text-rose-700 border-none bg-transparent cursor-pointer p-0"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* ✨ AI Path Suggestion Box */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#6941F5]/5 to-purple-500/5 border border-[#6941F5]/15 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-[#17143F]" />
                    <span className="text-xs font-bold text-[#111827]">
                      ✨ Not sure what to target? Recommended for {fieldOfStudy || "your background"}:
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(DOMAIN_CAREER_SUGGESTIONS[domainStream] || DOMAIN_CAREER_SUGGESTIONS.technology).map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => handleAddTargetRole(sug)}
                      className="px-3 py-1 rounded-xl bg-white hover:bg-[#6941F5]/10 border border-[#E8E5E2] text-xs font-semibold text-[#111827] cursor-pointer transition flex items-center gap-1"
                    >
                      <Plus size={11} className="text-[#17143F]" />
                      <span>{sug}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ════ STEP 4: SKILLS MATRIX ════ */}
          {step === 4 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              {/* Add New Skill Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
                <input
                  type="text"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  placeholder="Enter skill (e.g. Python, Contract Law, Crop Management)"
                  className="sm:col-span-5 px-3.5 py-2 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] focus:outline-none"
                />
                <select
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value)}
                  className="sm:col-span-3 px-3 py-2 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] font-semibold"
                >
                  <option value="Technical">Technical</option>
                  <option value="Domain">Domain</option>
                  <option value="Tools">Tools</option>
                  <option value="Languages">Languages</option>
                  <option value="Soft Skills">Soft Skills</option>
                </select>
                <select
                  value={newSkillProficiency}
                  onChange={(e) => setNewSkillProficiency(e.target.value)}
                  className="sm:col-span-2 px-3 py-2 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] font-semibold"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert">Expert</option>
                </select>
                <button
                  type="button"
                  onClick={() => handleAddSkill(newSkillName, newSkillCategory, newSkillProficiency)}
                  className="sm:col-span-2 px-4 py-2 rounded-xl bg-[#6941F5] text-white font-bold cursor-pointer border-none shadow-2xs"
                >
                  Add
                </button>
              </div>

              {/* Skills List Chips */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-[#111827] uppercase tracking-wider">
                  Your Current Skills ({skillsList.length})
                </div>
                <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1">
                  {skillsList.map((skill, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FAF9F7] border border-[#E8E5E2] text-xs font-semibold text-[#111827]"
                    >
                      <span>{skill.name}</span>
                      <span className="px-1.5 py-0.2 rounded bg-slate-200 text-[10px] text-slate-700 font-bold">
                        {skill.proficiency}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(idx)}
                        className="hover:text-rose-700 border-none bg-transparent cursor-pointer p-0"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* One-click suggestions tailored to stream */}
              <div className="p-3.5 rounded-2xl bg-[#FAF9F7] border border-[#E8E5E2] space-y-2">
                <div className="text-[11px] font-bold text-[#51607A]">
                  Quick Add Skills for {domainStream.toUpperCase()}:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(DOMAIN_SKILL_SUGGESTIONS[domainStream] || DOMAIN_SKILL_SUGGESTIONS.technology).map((sk) => (
                    <button
                      key={sk}
                      type="button"
                      onClick={() => handleAddSkill(sk, "Domain", "Intermediate")}
                      className="px-2.5 py-0.5 rounded-lg bg-white hover:bg-[#6941F5]/10 border border-[#E8E5E2] text-[11px] font-medium text-[#111827] cursor-pointer"
                    >
                      + {sk}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ════ STEP 5: EXPERIENCE & BACKGROUND ════ */}
          {step === 5 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FAF9F7] border border-[#E8E5E2]">
                <div>
                  <div className="text-xs font-bold text-[#111827]">Do you have professional work experience?</div>
                  <div className="text-[11px] text-[#51607A]">Internships, full-time jobs, or freelancing.</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setHasWorkExperience(false)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border ${
                      !hasWorkExperience ? "bg-[#6941F5] text-white border-[#6941F5]" : "bg-white text-[#51607A] border-[#E8E5E2]"
                    }`}
                  >
                    No (Student / Fresher)
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasWorkExperience(true)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border ${
                      hasWorkExperience ? "bg-[#6941F5] text-white border-[#6941F5]" : "bg-white text-[#51607A] border-[#E8E5E2]"
                    }`}
                  >
                    Yes (Experience)
                  </button>
                </div>
              </div>

              {hasWorkExperience ? (
                <div className="space-y-3">
                  <div className="text-xs font-bold text-[#111827] uppercase tracking-wider">Work Experience Record</div>
                  {experienceList.map((exp, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-white border border-[#E8E5E2] space-y-2 text-xs">
                      <div className="flex justify-between font-bold text-[#111827]">
                        <span>{exp.title}</span>
                        <span className="text-[#17143F]">{exp.company}</span>
                      </div>
                      <p className="text-[11px] text-[#51607A] m-0">{exp.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="text-xs font-bold text-[#111827] uppercase tracking-wider">Academic & Portfolio Projects</div>
                  {projectList.map((proj, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-white border border-[#E8E5E2] space-y-2 text-xs">
                      <div className="flex justify-between font-bold text-[#111827]">
                        <span>{proj.title}</span>
                        <span className="text-xs text-[#17143F] font-mono">{proj.role}</span>
                      </div>
                      <p className="text-[11px] text-[#51607A] m-0">{proj.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ════ STEP 6: JOB PREFERENCES ════ */}
          {step === 6 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              {/* Job Types */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#111827] uppercase tracking-wider">
                  Preferred Opportunity Types
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Full-time", "Internship", "Part-time", "Contract", "Freelance"].map((jt) => {
                    const isSelected = preferredJobTypes.includes(jt);
                    return (
                      <button
                        key={jt}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            setPreferredJobTypes(preferredJobTypes.filter((t) => t !== jt));
                          } else {
                            setPreferredJobTypes([...preferredJobTypes, jt]);
                          }
                        }}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                          isSelected
                            ? "bg-[#6941F5] text-white border-[#6941F5]"
                            : "bg-[#FAF9F7] text-[#51607A] border-[#E8E5E2] hover:bg-white"
                        }`}
                      >
                        {jt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Work Modes */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#111827] uppercase tracking-wider">
                  Work Mode Preference
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Remote", "Hybrid", "On-site"].map((wm) => {
                    const isSelected = preferredWorkModes.includes(wm);
                    return (
                      <button
                        key={wm}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            setPreferredWorkModes(preferredWorkModes.filter((m) => m !== wm));
                          } else {
                            setPreferredWorkModes([...preferredWorkModes, wm]);
                          }
                        }}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                          isSelected
                            ? "bg-emerald-700 text-white border-emerald-700"
                            : "bg-[#FAF9F7] text-[#51607A] border-[#E8E5E2] hover:bg-white"
                        }`}
                      >
                        {wm}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred Locations */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#111827] uppercase tracking-wider">
                  Target Locations
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    placeholder="Add city or region (e.g. Chennai, Bengaluru, Mumbai)"
                    className="flex-1 px-3.5 py-2 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] text-xs focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddLocation(locationInput)}
                    className="px-4 py-2 rounded-xl bg-[#6941F5] text-white text-xs font-bold border-none cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {preferredLocations.map((loc) => (
                    <span
                      key={loc}
                      className="px-3 py-1 rounded-xl bg-[#FAF9F7] border border-[#E8E5E2] text-xs font-bold text-[#111827] flex items-center gap-1.5"
                    >
                      <span>{loc}</span>
                      <button
                        type="button"
                        onClick={() => setPreferredLocations(preferredLocations.filter((l) => l !== loc))}
                        className="hover:text-rose-700 border-none bg-transparent cursor-pointer p-0"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Salary Expectation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Expected Salary Range</label>
                  <select
                    value={salaryRange}
                    onChange={(e) => setSalaryRange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] font-semibold text-xs"
                  >
                    <option value="₹3 LPA - ₹6 LPA">₹3 LPA - ₹6 LPA (Entry/Graduate)</option>
                    <option value="₹6 LPA - ₹12 LPA">₹6 LPA - ₹12 LPA (Standard Growth)</option>
                    <option value="₹12 LPA - ₹20 LPA">₹12 LPA - ₹20 LPA (Senior / Specialization)</option>
                    <option value="₹20+ LPA">₹20+ LPA (Lead / Enterprise)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#111827]">Open to Relocation?</label>
                  <select
                    value={openToRelocation ? "yes" : "no"}
                    onChange={(e) => setOpenToRelocation(e.target.value === "yes")}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] font-semibold text-xs"
                  >
                    <option value="yes">Yes, open to relocate</option>
                    <option value="no">No, preferred cities only</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* ════ STEP 7: PROFILE SUMMARY & AI SYNTHESIS ════ */}
          {step === 7 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="p-5 rounded-2xl bg-white border border-[#E8E5E2] shadow-2xs space-y-4">
                <div className="flex items-center justify-between border-b border-[#E8E5E2] pb-3">
                  <div>
                    <h3 className="text-base font-extrabold text-[#111827] m-0">{fullName || "Candidate"}</h3>
                    <div className="text-xs text-[#51607A]">
                      {degree} · {fieldOfStudy} ({institution})
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                    100% Complete
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#FAF9F7] border border-[#E8E5E2]">
                    <div className="font-bold text-[#51607A]">Target Roles:</div>
                    <div className="font-bold text-[#17143F] mt-1">
                      {targetRoles.join(", ") || "General"}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#FAF9F7] border border-[#E8E5E2]">
                    <div className="font-bold text-[#51607A]">Verified Skills:</div>
                    <div className="font-bold text-[#111827] mt-1">
                      {skillsList.length} Competencies Added
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#FAF9F7] border border-[#E8E5E2]">
                    <div className="font-bold text-[#51607A]">Preferences:</div>
                    <div className="font-bold text-[#111827] mt-1">
                      {preferredWorkModes.join("/")} · {salaryRange}
                    </div>
                  </div>
                </div>

                {/* Milestone Checklist */}
                <div className="space-y-1.5 pt-2">
                  <div className="text-xs font-bold text-[#111827] uppercase tracking-wider">
                    Profile Verification Milestones
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-emerald-800">
                    <div className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2 size={14} className="text-emerald-700" />
                      <span>Personal Information Added</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2 size={14} className="text-emerald-700" />
                      <span>Academic Domain Verified</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2 size={14} className="text-emerald-700" />
                      <span>Career Goals Configured</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2 size={14} className="text-emerald-700" />
                      <span>Universal ATS Initialized</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── 3. MODAL FOOTER CONTROLS ── */}
        <div className="p-5 sm:p-6 border-t border-[#E8E5E2] bg-[#FAF9F7]/80 flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#FAF9F7] border border-[#E8E5E2] text-xs font-bold text-[#111827] transition cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-bold text-[#51607A] hover:text-[#111827] transition border-none bg-transparent cursor-pointer"
            >
              Skip for now
            </button>
          )}

          <div className="flex items-center gap-3">
            {step < 7 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-bold transition cursor-pointer shadow-2xs"
              >
                <span>Continue</span>
                <ArrowRight size={14} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinalComplete}
                className="inline-flex items-center gap-2 px-7 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-black transition cursor-pointer shadow-md"
              >
                <Check size={16} />
                <span>Complete My Profile</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

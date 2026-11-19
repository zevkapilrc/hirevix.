import { ResumeData, SectionId } from "@/src/modules/templates/types/template-types";

export type QualitySeverity = "critical" | "warning" | "suggestion";

export interface QualityIssue {
  id: string;
  category: "contact" | "summary" | "experience" | "dates" | "skills" | "formatting" | "readability" | "links";
  severity: QualitySeverity;
  title: string;
  explanation: string;
  suggestedCorrection: string;
  actionText: string;
  targetSection: SectionId;
}

export interface QualityReport {
  score: number; // 0 to 100
  criticalCount: number;
  warningCount: number;
  suggestionCount: number;
  issues: QualityIssue[];
  passedChecks: string[];
}

const WEAK_ACTION_WORDS = [
  "responsible for",
  "worked on",
  "assisted with",
  "helped to",
  "handled",
  "duties included",
  "participated in",
  "tasked with",
];

const FIRST_PERSON_PRONOUNS = [
  "\\bi\\b",
  "\\bme\\b",
  "\\bmy\\b",
  "\\bmyself\\b",
  "\\bwe\\b",
  "\\bour\\b",
  "\\bhelped\\b",
];

/**
 * Deterministic Resume Quality Analysis Engine
 * Completely separated from the 28-point ATS scanner.
 * Evaluates document completeness, clarity, dates, repetitions, and professional formatting.
 */
export function evaluateResumeQuality(data: ResumeData): QualityReport {
  const issues: QualityIssue[] = [];
  const passedChecks: string[] = [];

  // ── 1. CONTACT INFORMATION ─────────────────────────────────────────
  const p = data.personalInfo || {};

  if (!p.fullName?.trim()) {
    issues.push({
      id: "contact_missing_name",
      category: "contact",
      severity: "critical",
      title: "Missing Full Name",
      explanation: "A professional resume must clearly present your legal full name at the top.",
      suggestedCorrection: "Add your full name (e.g. Alex Rivera).",
      actionText: "Edit Personal Info",
      targetSection: "personalInfo",
    });
  } else {
    passedChecks.push("Candidate name is clearly defined");
  }

  if (!p.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim())) {
    issues.push({
      id: "contact_invalid_email",
      category: "contact",
      severity: "critical",
      title: "Missing or Invalid Email",
      explanation: "Recruiters and automated systems require a valid direct email address to initiate contact.",
      suggestedCorrection: "Enter a professional email address (e.g. name@example.com).",
      actionText: "Edit Email",
      targetSection: "personalInfo",
    });
  } else {
    passedChecks.push("Valid contact email format");
  }

  if (!p.phone?.trim()) {
    issues.push({
      id: "contact_missing_phone",
      category: "contact",
      severity: "warning",
      title: "Missing Phone Number",
      explanation: "Providing a direct mobile phone number with country code improves recruiter outreach efficiency.",
      suggestedCorrection: "Add your phone number (e.g. +1 555-0199 or +91 9876543210).",
      actionText: "Add Phone",
      targetSection: "personalInfo",
    });
  } else {
    passedChecks.push("Phone number provided");
  }

  if (!p.location?.trim()) {
    issues.push({
      id: "contact_missing_location",
      category: "contact",
      severity: "warning",
      title: "Missing Location / City",
      explanation: "Companies evaluate geographic proximity or remote status based on city and state/country.",
      suggestedCorrection: "Add your city and country/state (e.g. San Francisco, CA or Bengaluru, India).",
      actionText: "Add Location",
      targetSection: "personalInfo",
    });
  } else {
    passedChecks.push("Geographic location provided");
  }

  if (!p.linkedin?.trim()) {
    issues.push({
      id: "contact_missing_linkedin",
      category: "links",
      severity: "suggestion",
      title: "No LinkedIn Profile Link",
      explanation: "Over 87% of hiring teams cross-reference LinkedIn profiles during candidate screening.",
      suggestedCorrection: "Add your customized LinkedIn public profile link.",
      actionText: "Add LinkedIn",
      targetSection: "personalInfo",
    });
  } else {
    passedChecks.push("LinkedIn profile linked");
  }

  // ── 2. PROFESSIONAL SUMMARY ───────────────────────────────────────
  const summary = data.summary?.trim() || "";
  if (!summary) {
    issues.push({
      id: "summary_missing",
      category: "summary",
      severity: "warning",
      title: "Missing Professional Summary",
      explanation: "A 3-4 sentence elevator pitch primes recruiters on your core technical strengths and career direction.",
      suggestedCorrection: "Write a concise summary highlighting your domain focus and key strengths.",
      actionText: "Generate Summary",
      targetSection: "summary",
    });
  } else {
    if (summary.length < 80) {
      issues.push({
        id: "summary_too_short",
        category: "summary",
        severity: "warning",
        title: "Summary is Very Brief",
        explanation: "Summaries under 80 characters rarely provide enough context on your career level and core competencies.",
        suggestedCorrection: "Expand your summary to 2-4 sentences describing your domain, impact, and target focus.",
        actionText: "Expand Summary",
        targetSection: "summary",
      });
    } else if (summary.length > 500) {
      issues.push({
        id: "summary_too_long",
        category: "summary",
        severity: "suggestion",
        title: "Summary is Longer than Recommended",
        explanation: "Executive summaries over 500 characters take up valuable page space that could showcase quantified work experience.",
        suggestedCorrection: "Trim unnecessary adjectives and keep to 3 concise, punchy statements.",
        actionText: "Condense Summary",
        targetSection: "summary",
      });
    } else {
      passedChecks.push("Professional summary length is optimal (80-500 chars)");
    }

    // Check first person pronouns
    const hasPronouns = FIRST_PERSON_PRONOUNS.some((rgx) => new RegExp(rgx, "i").test(summary));
    if (hasPronouns) {
      issues.push({
        id: "summary_first_person",
        category: "formatting",
        severity: "suggestion",
        title: "Contains First-Person Pronouns",
        explanation: "Modern executive resumes use an implied first-person voice, omitting 'I', 'me', and 'my'.",
        suggestedCorrection: "Rephrase sentences without 'I' or 'my' (e.g. 'Experienced Systems Engineer...' instead of 'I am an engineer...').",
        actionText: "Refine Voice",
        targetSection: "summary",
      });
    } else {
      passedChecks.push("Summary uses modern implied first-person voice");
    }
  }

  // ── 3. WORK EXPERIENCE & BULLET POINTS ───────────────────────────
  const exps = data.experience || [];
  if (exps.length === 0) {
    issues.push({
      id: "exp_none",
      category: "experience",
      severity: "critical",
      title: "No Work Experience Entries",
      explanation: "Work history or relevant project leadership is essential for standard professional evaluations.",
      suggestedCorrection: "Add your current or past employment, contracting, or internships.",
      actionText: "Add Work Experience",
      targetSection: "experience",
    });
  } else {
    passedChecks.push(`${exps.length} work experience role(s) documented`);

    let totalBullets = 0;
    let quantifiedBullets = 0;
    let weakBullets = 0;
    const actionVerbsUsed: string[] = [];

    exps.forEach((exp, eIdx) => {
      // Check title and company
      if (!exp.company?.trim() || !exp.position?.trim()) {
        issues.push({
          id: `exp_missing_meta_${eIdx}`,
          category: "experience",
          severity: "critical",
          title: `Incomplete Role Title/Company in Experience #${eIdx + 1}`,
          explanation: "Every role entry must specify both the job position and company name.",
          suggestedCorrection: "Fill in both position and company fields.",
          actionText: "Edit Role",
          targetSection: "experience",
        });
      }

      // Check dates
      if (!exp.startDate?.trim()) {
        issues.push({
          id: `exp_missing_dates_${eIdx}`,
          category: "dates",
          severity: "warning",
          title: `Missing Start Date in ${exp.company || `Role #${eIdx + 1}`}`,
          explanation: "Clear start dates establish your timeline and career seniority.",
          suggestedCorrection: "Add month and year (e.g. Jan 2022).",
          actionText: "Add Dates",
          targetSection: "experience",
        });
      }

      // Check achievements / bullets
      const achs = exp.achievements || [];
      if (achs.length === 0) {
        issues.push({
          id: `exp_no_bullets_${eIdx}`,
          category: "experience",
          severity: "warning",
          title: `No Achievements in ${exp.company || `Role #${eIdx + 1}`}`,
          explanation: "Roles without bullet points fail to convey your concrete contributions.",
          suggestedCorrection: "Add 2-5 bullet points highlighting key deliverables and outcomes.",
          actionText: "Add Bullets",
          targetSection: "experience",
        });
      }

      achs.forEach((bullet) => {
        const b = bullet.trim();
        if (!b) return;
        totalBullets++;

        // Check for quantified metric (digits or % or $ or x)
        if (/\d+[%kKmMbBxX]?|\$\d+|\bzero\b|\bdouble\b|\btriple\b/.test(b)) {
          quantifiedBullets++;
        }

        // Check for weak starter phrases
        const lower = b.toLowerCase();
        if (WEAK_ACTION_WORDS.some((w) => lower.startsWith(w))) {
          weakBullets++;
        }

        // Track first word as action verb
        const firstWord = b.split(/\s+/)[0]?.replace(/[^a-zA-Z]/g, "");
        if (firstWord && firstWord.length > 3) {
          actionVerbsUsed.push(firstWord.toLowerCase());
        }
      });
    });

    if (totalBullets > 0) {
      const quantRatio = quantifiedBullets / totalBullets;
      if (quantRatio < 0.3) {
        issues.push({
          id: "exp_low_metrics",
          category: "experience",
          severity: "warning",
          title: "Low Quantifiable Metric Density",
          explanation: `Only ${quantifiedBullets} of ${totalBullets} bullets contain numbers, percentages, or measurable outcomes.`,
          suggestedCorrection: "Incorporate concrete scope metrics (e.g. 'processed 10k+ requests', 'reduced latency by 35%').",
          actionText: "Add Evidence",
          targetSection: "experience",
        });
      } else {
        passedChecks.push(`Strong metric quantification (${Math.round(quantRatio * 100)}% of bullets quantified)`);
      }

      if (weakBullets > 0) {
        issues.push({
          id: "exp_weak_phrasing",
          category: "experience",
          severity: "suggestion",
          title: `${weakBullets} Bullet(s) Use Passive Phrasing`,
          explanation: "Phrases like 'responsible for' or 'helped with' dilute your personal ownership.",
          suggestedCorrection: "Begin each bullet with active past-tense verbs like 'Architected', 'Spearheaded', 'Optimized'.",
          actionText: "Polish Bullets",
          targetSection: "experience",
        });
      } else {
        passedChecks.push("All bullet points lead with active ownership verbs");
      }

      // Check repetitive action verbs (used > 3 times)
      const verbFreq: Record<string, number> = {};
      actionVerbsUsed.forEach((v) => {
        verbFreq[v] = (verbFreq[v] || 0) + 1;
      });
      const repeated = Object.entries(verbFreq).filter(([_, count]) => count >= 3);
      if (repeated.length > 0) {
        issues.push({
          id: "exp_repeated_verbs",
          category: "experience",
          severity: "suggestion",
          title: `Action Verb Repetition: "${repeated.map(([v]) => v).join('", "')}"`,
          explanation: "Using the same starting verb multiple times makes your experience section read as monotonous.",
          suggestedCorrection: "Vary your verb vocabulary using terms like 'Engineered', 'Mobilized', 'Consolidated', 'Pioneered'.",
          actionText: "Explore Action Verbs",
          targetSection: "experience",
        });
      } else {
        passedChecks.push("Varied action verb vocabulary across bullet points");
      }
    }
  }

  // ── 4. EDUCATION ─────────────────────────────────────────────────
  const edus = data.education || [];
  if (edus.length === 0) {
    issues.push({
      id: "edu_none",
      category: "contact",
      severity: "warning",
      title: "No Education Entries",
      explanation: "Most hiring teams look for your academic foundation or highest completed degree.",
      suggestedCorrection: "Add your university, college, or degree program.",
      actionText: "Add Education",
      targetSection: "education",
    });
  } else {
    passedChecks.push(`${edus.length} education credential(s) listed`);
  }

  // ── 5. SKILLS ────────────────────────────────────────────────────
  let totalSkills = 0;
  if (data.skills && typeof data.skills === "object") {
    totalSkills = Object.values(data.skills).reduce(
      (acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0),
      0
    );
  }

  if (totalSkills === 0) {
    issues.push({
      id: "skills_empty",
      category: "skills",
      severity: "critical",
      title: "No Skills Documented",
      explanation: "Recruiters and search parsers match candidates by core competencies and technical keywords.",
      suggestedCorrection: "Add 6-15 technical tools, languages, frameworks, or leadership proficiencies.",
      actionText: "Add Skills",
      targetSection: "skills",
    });
  } else if (totalSkills < 5) {
    issues.push({
      id: "skills_sparse",
      category: "skills",
      severity: "warning",
      title: "Sparse Skills Inventory",
      explanation: "Listing fewer than 5 skills may limit keyword discoverability.",
      suggestedCorrection: "Categorize additional frameworks, databases, and methodologies you have practiced.",
      actionText: "Add More Skills",
      targetSection: "skills",
    });
  } else {
    passedChecks.push(`Comprehensive skill portfolio (${totalSkills} verified proficiencies)`);
  }

  // ── 6. PROJECTS ──────────────────────────────────────────────────
  const projects = data.projects || [];
  if (projects.length > 0) {
    passedChecks.push(`${projects.length} showcase project(s) included`);
  }

  // ── CALCULATE DETERMINISTIC SCORE (0 to 100) ──────────────────────
  let penalty = 0;
  issues.forEach((iss) => {
    if (iss.severity === "critical") penalty += 20;
    else if (iss.severity === "warning") penalty += 8;
    else if (iss.severity === "suggestion") penalty += 3;
  });

  const finalScore = Math.max(25, Math.min(100, 100 - penalty));

  return {
    score: finalScore,
    criticalCount: issues.filter((i) => i.severity === "critical").length,
    warningCount: issues.filter((i) => i.severity === "warning").length,
    suggestionCount: issues.filter((i) => i.severity === "suggestion").length,
    issues,
    passedChecks,
  };
}

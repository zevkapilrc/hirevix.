import { ResumeData } from "@/src/modules/templates/types/template-types";
import { ATSMetricsBreakdown, ATSCheckItem } from "./types";

export function evaluateResumeATS(data: ResumeData): ATSMetricsBreakdown {
  const checks: ATSCheckItem[] = [];

  // ── 1. Contact Information Evaluation ──
  const fullName = data.personalInfo?.fullName?.trim() || "";
  const email = data.personalInfo?.email?.trim() || "";
  const phone = data.personalInfo?.phone?.trim() || "";
  const location = data.personalInfo?.location?.trim() || "";
  const linkedin = data.personalInfo?.linkedin?.trim() || "";

  let contactScore = 0;
  if (fullName && fullName.toLowerCase() !== "alex mercer") contactScore += 30;
  if (email && email.includes("@")) contactScore += 30;
  if (phone.length >= 7) contactScore += 20;
  if (location) contactScore += 10;
  if (linkedin) contactScore += 10;

  checks.push({
    id: "chk-contact",
    label: "Contact Information Completeness",
    pass: contactScore >= 80,
    scoreContribution: Math.round(contactScore * 0.15),
    category: "contact",
    detail: contactScore >= 80
      ? "Full name, verified email, phone, and professional links present."
      : "Ensure full legal name, email, phone, and location are fully entered.",
    actionField: "personal",
    suggestion: contactScore < 80 ? "Complete missing contact details to pass initial ATS parser filter." : undefined,
  });

  // ── 2. Summary Evaluation ──
  const summaryText = data.summary?.trim() || "";
  const summaryWords = summaryText ? summaryText.split(/\s+/).filter(Boolean).length : 0;
  let summaryScore = 0;

  if (summaryWords >= 30 && summaryWords <= 100) {
    summaryScore = 100;
  } else if (summaryWords > 100 && summaryWords <= 150) {
    summaryScore = 80;
  } else if (summaryWords > 0 && summaryWords < 30) {
    summaryScore = 55;
  } else {
    summaryScore = 0;
  }

  checks.push({
    id: "chk-summary",
    label: "Executive Summary Calibration",
    pass: summaryScore >= 75,
    scoreContribution: Math.round(summaryScore * 0.15),
    category: "summary",
    detail: summaryWords === 0
      ? "No professional summary found."
      : `${summaryWords} words (ideal ATS range: 35–90 words).`,
    actionField: "summary",
    suggestion: summaryWords < 30
      ? "Expand summary with your top 2 core achievements and tech domain focus."
      : summaryWords > 120
      ? "Condense summary to 3-4 impactful sentences for recruiter scannability."
      : undefined,
  });

  // ── 3. Work Experience Depth ──
  const experiences = data.experience || [];
  let expScore = 0;
  if (experiences.length >= 3) {
    expScore = 100;
  } else if (experiences.length === 2) {
    expScore = 85;
  } else if (experiences.length === 1) {
    expScore = 60;
  } else {
    expScore = 15;
  }

  checks.push({
    id: "chk-experience",
    label: "Work Experience Trajectory",
    pass: expScore >= 75,
    scoreContribution: Math.round(expScore * 0.25),
    category: "experience",
    detail: `${experiences.length} career positions documented.`,
    actionField: "experience",
    suggestion: experiences.length < 2
      ? "Add previous internships, contract roles, or freelance work to show career progression."
      : undefined,
  });

  // ── 4. Quantifiable Metrics & XYZ Bullet Formula (Impact) ──
  let totalBullets = 0;
  let quantifiedBullets = 0;
  let actionVerbBullets = 0;

  const actionVerbRegex = /^(Engineered|Architected|Spearheaded|Delivered|Orchestrated|Automated|Optimized|Scaled|Accelerated|Reduced|Launched|Designed|Developed|Implemented|Trained|Refactored|Secured|Streamlined|Boosted|Cut|Constructed|Pioneered)\b/i;
  const metricRegex = /(\d+[%kKmMbB]?|\$\d+|\d+\+|\b\d{2,}\b|\b\d+x\b|\b\d+ms\b)/;

  experiences.forEach((exp) => {
    (exp.achievements || []).forEach((bullet) => {
      const trimmed = bullet.trim();
      if (!trimmed) return;
      totalBullets++;
      if (metricRegex.test(trimmed)) {
        quantifiedBullets++;
      }
      if (actionVerbRegex.test(trimmed)) {
        actionVerbBullets++;
      }
    });
  });

  const quantRatio = totalBullets > 0 ? quantifiedBullets / totalBullets : 0;
  const actionVerbRatio = totalBullets > 0 ? actionVerbBullets / totalBullets : 0;

  let impactScore = Math.round(quantRatio * 60 + actionVerbRatio * 40);
  impactScore = Math.min(Math.max(impactScore, totalBullets === 0 ? 0 : 25), 100);

  checks.push({
    id: "chk-impact",
    label: "Measurable Impact & Action Verbs",
    pass: quantRatio >= 0.4,
    scoreContribution: Math.round(impactScore * 0.2),
    category: "experience",
    detail: `${quantifiedBullets} of ${totalBullets} bullet points contain quantified metrics (percentages, numbers, dollars).`,
    actionField: "experience",
    suggestion: quantRatio < 0.4
      ? "Use the Google XYZ formula: 'Accomplished [X] as measured by [Y], by doing [Z]'."
      : undefined,
  });

  // ── 5. Skills Coverage & Keyword Density ──
  let skillCount = 0;
  if (Array.isArray(data.skills)) {
    skillCount = (data.skills as any[]).length;
  } else if (data.skills && typeof data.skills === "object") {
    skillCount = Object.values(data.skills).reduce((acc: number, curr: any) => {
      return acc + (Array.isArray(curr) ? curr.length : 0);
    }, 0);
  }

  let skillsScore = 0;
  if (skillCount >= 12) {
    skillsScore = 100;
  } else if (skillCount >= 8) {
    skillsScore = 85;
  } else if (skillCount >= 4) {
    skillsScore = 60;
  } else {
    skillsScore = 25;
  }

  checks.push({
    id: "chk-skills",
    label: "Keyword Density & Skills Index",
    pass: skillCount >= 8,
    scoreContribution: Math.round(skillsScore * 0.15),
    category: "skills",
    detail: `${skillCount} skills indexed across categories.`,
    actionField: "skills",
    suggestion: skillCount < 8
      ? "Add tools, languages, and frameworks mentioned in your work experience to reach at least 8 skills."
      : undefined,
  });

  // ── 6. Education & Certifications ──
  const educations = data.education || [];
  const certs = data.certifications || [];
  let educationScore = 0;
  if (educations.length >= 1) educationScore += 70;
  if (certs.length >= 1) educationScore += 30;

  checks.push({
    id: "chk-education",
    label: "Education & Credentials",
    pass: educations.length >= 1,
    scoreContribution: Math.round(educationScore * 0.1),
    category: "education",
    detail: `${educations.length} degree program(s), ${certs.length} certification(s) logged.`,
    actionField: "education",
  });

  // ── 5 Granular Metrics for Section 31 ──
  const compatibility = Math.min(100, Math.round(contactScore * 0.5 + skillsScore * 0.3 + (educations.length > 0 ? 20 : 0)));
  const contentQuality = Math.min(100, Math.round(summaryScore * 0.35 + expScore * 0.45 + (data.projects?.length ? 20 : 0)));
  const keywordMatch = Math.min(100, Math.round(skillsScore * 0.65 + (actionVerbBullets > 0 ? 35 : 15)));
  const impact = impactScore;
  
  // Readability calculation
  let avgWordsPerBullet = 0;
  if (totalBullets > 0) {
    let wordSum = 0;
    experiences.forEach((exp) => {
      (exp.achievements || []).forEach((ach) => {
        wordSum += ach.split(/\s+/).filter(Boolean).length;
      });
    });
    avgWordsPerBullet = Math.round(wordSum / totalBullets);
  }
  const readability = totalBullets === 0
    ? 50
    : avgWordsPerBullet >= 10 && avgWordsPerBullet <= 26
    ? 94
    : avgWordsPerBullet > 26
    ? 76
    : 68;

  // Weighted Overall ATS Score (0 - 100)
  const overallScore = Math.min(
    100,
    Math.round(
      compatibility * 0.25 +
      contentQuality * 0.25 +
      keywordMatch * 0.2 +
      impact * 0.2 +
      readability * 0.1
    )
  );

  const keyRecommendations = checks
    .filter((c) => !c.pass && c.suggestion)
    .map((c) => c.suggestion as string);

  return {
    overallScore,
    compatibility,
    contentQuality,
    keywordMatch,
    impact,
    readability,
    categories: {
      compatibility,
      contentQuality,
      keywordMatch,
      impact,
      readability,
    },
    checks,
    totalBullets,
    quantifiedBullets,
    keyRecommendations,
  };
}

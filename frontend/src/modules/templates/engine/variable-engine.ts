export interface VariableContext {
  candidate: {
    name: string;
    email: string;
    phone: string;
    location: string;
    role: string;
    skills: string;
    primarySkill: string;
    degree: string;
    college: string;
    experienceYears: string;
    topProject: string;
    portfolioUrl: string;
    linkedinUrl: string;
  };
  target: {
    company: string;
    role: string;
    recruiterName: string;
    recruiterTitle: string;
    jobLocation: string;
    referralContactName?: string;
  };
}

export const DEFAULT_VARIABLE_CONTEXT: VariableContext = {
  candidate: {
    name: "Alex Mercer",
    email: "alex.mercer@hirevix.io",
    phone: "+1 (555) 389-4412",
    location: "San Francisco, CA",
    role: "Senior Software Engineer",
    skills: "React, TypeScript, Python, Node.js, AWS, Kubernetes, Distributed Systems",
    primarySkill: "Distributed Systems & Full Stack Architecture",
    degree: "B.S. in Computer Science",
    college: "Stanford University",
    experienceYears: "6+ years",
    topProject: "Real-Time Event Streaming Gateway (45k ops/sec)",
    portfolioUrl: "alexmercer.dev",
    linkedinUrl: "linkedin.com/in/alex-mercer",
  },
  target: {
    company: "Stripe",
    role: "Staff Software Engineer",
    recruiterName: "Hiring Team",
    recruiterTitle: "Head of Engineering Talent",
    jobLocation: "San Francisco, CA · Remote",
    referralContactName: "Sarah Connor",
  },
};

export const SMART_VARIABLES_LIST = [
  { key: "{{candidate.name}}", label: "Candidate Name", category: "Candidate" },
  { key: "{{candidate.role}}", label: "Professional Title", category: "Candidate" },
  { key: "{{candidate.email}}", label: "Email Address", category: "Candidate" },
  { key: "{{candidate.phone}}", label: "Phone Number", category: "Candidate" },
  { key: "{{candidate.location}}", label: "Location", category: "Candidate" },
  { key: "{{candidate.skills}}", label: "All Skills", category: "Candidate" },
  { key: "{{candidate.primarySkill}}", label: "Primary Core Skill", category: "Candidate" },
  { key: "{{candidate.degree}}", label: "Degree", category: "Candidate" },
  { key: "{{candidate.college}}", label: "College / University", category: "Candidate" },
  { key: "{{candidate.experienceYears}}", label: "Years of Experience", category: "Candidate" },
  { key: "{{candidate.topProject}}", label: "Top Project / Achievement", category: "Candidate" },
  { key: "{{target.company}}", label: "Target Company", category: "Target" },
  { key: "{{target.role}}", label: "Target Role", category: "Target" },
  { key: "{{recruiter.name}}", label: "Recruiter / Hiring Manager", category: "Target" },
  { key: "{{recruiter.title}}", label: "Recruiter Title", category: "Target" },
  { key: "{{target.jobLocation}}", label: "Job Location", category: "Target" },
  { key: "{{target.referralContactName}}", label: "Referral Name", category: "Target" },
];

/**
 * Interpolates all `{{...}}` tokens in a template string using the context
 */
export function interpolateSmartVariables(templateText: string, context: VariableContext): string {
  if (!templateText) return "";

  let result = templateText;

  // Candidate replacements
  result = result.replace(/\{\{candidate\.name\}\}/g, context.candidate.name || "[Your Name]");
  result = result.replace(/\{\{candidate\.role\}\}/g, context.candidate.role || "[Your Role]");
  result = result.replace(/\{\{candidate\.email\}\}/g, context.candidate.email || "[Your Email]");
  result = result.replace(/\{\{candidate\.phone\}\}/g, context.candidate.phone || "[Your Phone]");
  result = result.replace(/\{\{candidate\.location\}\}/g, context.candidate.location || "[Your Location]");
  result = result.replace(/\{\{candidate\.skills\}\}/g, context.candidate.skills || "[Skills]");
  result = result.replace(/\{\{candidate\.primarySkill\}\}/g, context.candidate.primarySkill || "[Primary Skill]");
  result = result.replace(/\{\{candidate\.degree\}\}/g, context.candidate.degree || "[Degree]");
  result = result.replace(/\{\{candidate\.college\}\}/g, context.candidate.college || "[University]");
  result = result.replace(/\{\{candidate\.experienceYears\}\}/g, context.candidate.experienceYears || "[Years of Exp]");
  result = result.replace(/\{\{candidate\.topProject\}\}/g, context.candidate.topProject || "[Key Project]");
  result = result.replace(/\{\{candidate\.portfolioUrl\}\}/g, context.candidate.portfolioUrl || "[Portfolio]");
  result = result.replace(/\{\{candidate\.linkedinUrl\}\}/g, context.candidate.linkedinUrl || "[LinkedIn]");

  // Target replacements
  result = result.replace(/\{\{target\.company\}\}/g, context.target.company || "[Company]");
  result = result.replace(/\{\{target\.role\}\}/g, context.target.role || "[Role]");
  result = result.replace(/\{\{recruiter\.name\}\}/g, context.target.recruiterName || "[Hiring Manager]");
  result = result.replace(/\{\{recruiter\.title\}\}/g, context.target.recruiterTitle || "[Recruiter Title]");
  result = result.replace(/\{\{target\.jobLocation\}\}/g, context.target.jobLocation || "[Location]");
  result = result.replace(/\{\{target\.referralContactName\}\}/g, context.target.referralContactName || "[Colleague Name]");

  return result;
}

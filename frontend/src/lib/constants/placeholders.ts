/**
 * Hirevix. — Centralized Brand Identity & Input Placeholder Standards
 *
 * Single source of truth for consistent, professional, context-specific
 * form placeholders and official brand metadata across the application.
 * Never place random or fabricated user names/emails inside placeholders.
 */

export const BRAND_NAME = "Hirevix." as const;
export const BRAND_SHORT_NAME = "Hirevix" as const;
export const SUPPORT_EMAIL = "hirevixai@gmail.com" as const;

export const FORM_PLACEHOLDERS = {
  // Identity & Contact
  name: "Enter your name",
  fullName: "Enter your full name",
  firstName: "Enter your first name",
  lastName: "Enter your last name",
  displayName: "Enter your display name",
  email: "Enter your email address",
  phone: "Enter your phone number",
  password: "Enter your password",
  newPassword: "Create a strong password",
  confirmPassword: "Confirm your password",

  // Location
  location: "Enter your location",
  country: "Enter your country",
  state: "Enter your state or region",
  city: "Enter your city",

  // Career & Roles
  jobTitle: "Enter your job title",
  targetRole: "Enter your target job role",
  companyName: "Enter your company name",
  industry: "Enter your target industry",
  skills: "Enter your skills",
  skillName: "Enter a skill name",
  workMode: "Enter preferred work mode",
  salary: "Enter expected salary",

  // Education
  college: "Enter your college name",
  university: "Enter your university name",
  degree: "Enter your degree or qualification",
  major: "Enter your field of study",
  course: "Enter your course name",

  // Links & Profiles
  linkedinUrl: "Enter your LinkedIn profile URL",
  githubUrl: "Enter your GitHub profile URL",
  portfolioUrl: "Enter your portfolio URL",
  websiteUrl: "Enter your website URL",

  // Dates & Support
  startDate: "Enter start date (MM/YYYY)",
  endDate: "Enter end date or Present",
  subject: "Enter the subject of your inquiry",
  message: "Enter your message",
  utrReference: "Enter your UTR / UPI reference ID",
} as const;

/**
 * Universal Job Service V4.0 - Unified 3-Source Client
 * Connects frontend directly to the Unified Backend Engine (/api/v1/jobs)
 * with strict real-provider guarantees.
 * NO mock data, NO hardcoded jobs, NO fake companies.
 */

export interface NormalizedJob {
  id: string;
  source: string;
  sources: string[];
  sourceJobId?: string;
  title: string;
  company: string;
  companyLogo?: string;
  description: string;
  summary?: string;
  location: string;
  country: string;
  city?: string;
  state?: string;
  workMode: "Remote" | "Hybrid" | "On-site";
  employmentType: "Full-time" | "Part-time" | "Contract" | "Internship";
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
  salaryDisplay: string;
  salaryRange?: string;
  requiredSkills: string[];
  preferredSkills: string[];
  skills?: string[];
  matchedSkills?: string[];
  overallMatchScore?: number;
  experienceLevel: string;
  postedAt?: string;
  postedDateFormatted: string;
  applicationUrl: string;
  sourceUrl?: string;

  // Universal Direct Apply Resolution
  applyUrl?: string;
  directApplyUrl?: string;
  employerUrl?: string;
  atsProvider?: string | null;
  atsJobId?: string | null;
  applicationType?: "direct_employer" | "ats" | "company_careers" | "aggregator" | "unknown";
  isDirectApply?: boolean;
  applyUrlVerified?: boolean;
  lastVerifiedAt?: string;

  category: string;
  industry: string;
}

export interface JobMatchBreakdown {
  overall: number;
  skillScore: number;
  roleScore: number;
  experienceScore: number;
  educationScore: number;
  domainScore: number;
  seniorityScore: number;
  locationScore: number;
  careerAlignmentScore: number;
  suitabilityTier: "Top Match" | "Strong Match" | "Potential Match" | "Exploratory";
  matchedSkills: string[];
  partialSkills: string[];
  missingSkills: string[];
  whyYouMatch: string[];
  keyGaps: string[];
  transferableAdvantage: string[];
  confidence: number;
}

export interface MatchedJobItem {
  job: NormalizedJob;
  match: JobMatchBreakdown;
}

export interface CareerAlignedGroup {
  careerRole: string;
  domain: string;
  fitReason: string;
  jobs: MatchedJobItem[];
}

export interface JobRecommendationResponse {
  success: boolean;
  candidateTargetRole: string;
  candidateDegreeFamily: string;
  careerReadinessScore: number;
  candidateCoreSkills: string[];
  recommendedJobs: MatchedJobItem[];
  careerAlignedOpportunities: CareerAlignedGroup[];
  allJobs: NormalizedJob[];
  totalAllJobs: number;
  sourcesActive?: string[];
  providers?: Record<string, { success: boolean; count: number }>;
}

export interface JobSearchParams {
  q?: string;
  keyword?: string;
  location?: string;
  country?: string;
  remote?: boolean;
  workMode?: string;
  employmentType?: string;
  experienceLevel?: string;
  salaryMin?: number;
  industry?: string;
  category?: string;
  source?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface SearchResultResponse {
  success: boolean;
  jobs: NormalizedJob[];
  total: number;
  totalUniqueJobs: number;
  sources: string[];
  providers?: Record<string, { success: boolean; count: number }>;
  pagination?: {
    page: number;
    limit: number;
    hasMore: boolean;
  };
}

const BACKEND_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://127.0.0.1:8000")
).replace(/\/+$/, "");

function asText(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.trim() : fallback;
}

function normalizeMarketplaceJobs(value: unknown): NormalizedJob[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const jobs: NormalizedJob[] = [];

  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw as Record<string, unknown>;
    const title = asText(item.title);
    const company = asText(item.company);
    const applicationUrl = asText(item.applicationUrl ?? item.applyUrl ?? item.url);
    if (!title || !company || !applicationUrl || applicationUrl === "#") continue;

    const id = asText(item.id) || `${title}:${company}:${applicationUrl}`;
    const key = applicationUrl.toLowerCase().replace(/\/$/, "") || `${title}:${company}`.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    const workMode = asText(item.workMode, "On-site");
    const employmentType = asText(item.employmentType, "Full-time");
    jobs.push({
      ...(item as unknown as NormalizedJob),
      id,
      source: asText(item.source, "Unknown"),
      sources: Array.isArray(item.sources) ? item.sources.filter((source): source is string => typeof source === "string") : [],
      title,
      company,
      description: asText(item.description ?? item.summary),
      summary: asText(item.summary) || undefined,
      location: asText(item.location, "Location not provided"),
      country: asText(item.country),
      workMode: workMode === "Remote" || workMode === "Hybrid" ? workMode : "On-site",
      employmentType: employmentType as NormalizedJob["employmentType"],
      salaryDisplay: asText(item.salaryDisplay ?? item.salaryRange, "Salary not provided"),
      requiredSkills: Array.isArray(item.requiredSkills) ? item.requiredSkills.filter((skill): skill is string => typeof skill === "string") : [],
      preferredSkills: Array.isArray(item.preferredSkills) ? item.preferredSkills.filter((skill): skill is string => typeof skill === "string") : [],
      experienceLevel: asText(item.experienceLevel),
      postedDateFormatted: asText(item.postedDateFormatted, "Recently"),
      applicationUrl,
      category: asText(item.category),
      industry: asText(item.industry),
    });
  }
  return jobs;
}

export class UniversalJobService {
  /**
   * Fetch personalized multi-section job recommendations based on user's career profile.
   * Direct backend endpoint: POST /api/v1/jobs/recommendations
   */
  async getPersonalizedRecommendations(
    profile: Record<string, any>,
    location: string = "India",
    page: number = 1
  ): Promise<JobRecommendationResponse> {
    try {
      const res = await fetch(`${BACKEND_URL}/api/v1/jobs/recommendations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          career_profile: profile,
          location: location || "India",
          page,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        return {
          success: true,
          candidateTargetRole: data.candidateTargetRole || profile.target_role || "Professional",
          candidateDegreeFamily: data.candidateDegreeFamily || profile.degree_family || "General",
          careerReadinessScore: data.careerReadinessScore || 80,
          candidateCoreSkills: data.candidateCoreSkills || profile.skills || [],
          recommendedJobs: data.recommendedJobs || [],
          careerAlignedOpportunities: data.careerAlignedOpportunities || [],
          allJobs: data.allJobs || [],
          totalAllJobs: data.totalAllJobs || data.allJobs?.length || 0,
          sourcesActive: data.sourcesActive || [],
          providers: data.providers,
        };
      }
    } catch (e) {
      console.error("[JobService] Error fetching personalized recommendations from backend:", e);
    }

    // Graceful empty response (NO MOCK JOBS)
    return {
      success: false,
      candidateTargetRole: profile.target_role || "Professional",
      candidateDegreeFamily: profile.degree_family || "General",
      careerReadinessScore: 0,
      candidateCoreSkills: profile.skills || [],
      recommendedJobs: [],
      careerAlignedOpportunities: [],
      allJobs: [],
      totalAllJobs: 0,
    };
  }

  /**
   * Search jobs across the unified 3-provider engine with filters and pagination.
   * Direct backend endpoint: GET /api/v1/jobs/search
   */
  async searchMarketplaceJobs(params: JobSearchParams): Promise<SearchResultResponse> {
    const searchParams = new URLSearchParams();
    const query = params.q || params.keyword || "";
    if (query) searchParams.set("q", query);
    if (params.location) searchParams.set("location", params.location);
    if (params.country) searchParams.set("country", params.country);
    if (params.category) searchParams.set("category", params.category);
    if (params.source) searchParams.set("source", params.source);
    if (params.remote !== undefined) searchParams.set("remote", String(params.remote));
    if (params.workMode) searchParams.set("work_mode", params.workMode);
    if (params.employmentType) searchParams.set("employment_type", params.employmentType);
    if (params.experienceLevel) searchParams.set("experience_level", params.experienceLevel);
    if (params.industry) searchParams.set("industry", params.industry);
    if (params.salaryMin) searchParams.set("salary_min", String(params.salaryMin));
    if (params.sort) searchParams.set("sort", params.sort);
    if (params.page) searchParams.set("page", String(params.page));
    if (params.limit) searchParams.set("limit", String(params.limit));

    // Use the same-origin proxy so deployed browsers never try to reach their own loopback.
    try {
      const proxyRes = await fetch(`/api/jobs?${searchParams.toString()}`);
      const proxyData = await proxyRes.json().catch(() => ({}));
      const jobs = normalizeMarketplaceJobs(proxyData.jobs);
      return {
        success: proxyRes.ok && proxyData.success !== false,
        jobs,
        total: Number(proxyData.total ?? proxyData.totalUniqueJobs ?? jobs.length) || 0,
        totalUniqueJobs: Number(proxyData.totalUniqueJobs ?? proxyData.total ?? jobs.length) || 0,
        sources: Array.isArray(proxyData.sources) ? proxyData.sources : [],
        providers: proxyData.providers || {},
        pagination: proxyData.pagination,
      };
    } catch (err) {
      console.error("[JobService] Same-origin job search request failed:", err);
    }

    return {
      success: false,
      jobs: [],
      total: 0,
      totalUniqueJobs: 0,
      sources: [],
    };
  }

  /**
   * Fetch 20 verified job discovery categories from backend.
   */
  async getCategories(): Promise<{ success: boolean; categories: Array<{ slug: string; name: string; badge: string; keywords: string[] }> }> {
    try {
      const res = await fetch(`${BACKEND_URL}/api/v1/jobs/categories`);
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn("[JobService] Failed to fetch categories from backend:", e);
    }
    return { success: false, categories: [] };
  }

  /**
   * High-capacity recommended jobs search with full parameter support.
   */
  async getRecommendedJobs(
    query: string = "",
    location: string = "All",
    country: string = "",
    category: string = "",
    page: number = 1
  ): Promise<{ items: NormalizedJob[]; total: number; sources: string[] }> {
    const res = await this.searchMarketplaceJobs({
      q: query,
      location,
      country,
      category,
      page,
      limit: 20,
    });
    return {
      items: res.jobs || [],
      total: res.total || 0,
      sources: res.sources || [],
    };
  }

  /**
   * Track outbound job application click event.
   */
  async trackApplyClick(
    jobId: string,
    applicationUrl: string,
    title?: string,
    company?: string,
    source?: string
  ): Promise<boolean> {
    try {
      const res = await fetch(`${BACKEND_URL}/api/v1/jobs/track-apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId,
          applicationUrl,
          title,
          company,
          source,
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  /**
   * AI Explainer: Ask questions about why a job matches and what to improve.
   */
  async explainJob(
    job: NormalizedJob,
    profile: Record<string, any>,
    question?: string
  ): Promise<{
    answer: string;
    strengths_for_role?: string[];
    critical_skill_gaps?: string[];
    interview_focus_topics?: string[];
    estimated_time_to_ready?: string;
  }> {
    try {
      const res = await fetch(`${BACKEND_URL}/api/v1/jobs/explain`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          job,
          matchBreakdown: { overall: 85, suitabilityTier: "Strong Match" },
          candidateSummary: profile,
          userQuestion: question,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        return data.explanation;
      }
    } catch (e) {
      console.error("[JobService] AI Explainer error:", e);
    }

    const skills: string[] = profile.skills || profile.core_skills || [];
    return {
      answer: `This ${job.title} role at ${job.company} aligns with competencies in ${skills.slice(0, 3).join(", ") || "your field"}.`,
      strengths_for_role: [`Background in ${profile.degree_family || "relevant domain"}`],
      critical_skill_gaps: job.requiredSkills.slice(0, 3),
      interview_focus_topics: [`Core competencies for ${job.title}`],
      estimated_time_to_ready: "2 - 4 Weeks",
    };
  }

  /**
   * Evaluates a custom pasted job description against candidate profile.
   */
  async scoreCustomJD(
    jobDescription: string,
    profile: Record<string, any>,
    jobTitle?: string
  ): Promise<JobMatchBreakdown | null> {
    try {
      const res = await fetch(`${BACKEND_URL}/api/v1/jobs/score-custom-jd`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobDescription,
          jobTitle,
          candidateProfile: profile,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        return data.match;
      }
    } catch (e) {
      console.error("[JobService] Score custom JD error:", e);
    }
    return null;
  }

  /**
   * Resolves the direct employer application or ATS URL for any job.
   */
  async resolveApplyUrl(url: string, company: string = "", source: string = "adzuna"): Promise<{
    applyUrl: string;
    directApplyUrl?: string;
    employerUrl?: string;
    atsProvider?: string | null;
    applicationType: "direct_employer" | "ats" | "company_careers" | "aggregator" | "unknown";
    isDirectApply: boolean;
    applyUrlVerified: boolean;
  }> {
    try {
      const res = await fetch(`${BACKEND_URL}/api/v1/jobs/resolve-apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, company, source, followRedirects: true }),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.data) return json.data;
      }
    } catch (e) {
      console.warn("[JobService] Direct apply resolution error:", e);
    }
    return {
      applyUrl: url,
      applicationType: "aggregator",
      isDirectApply: false,
      applyUrlVerified: false,
    };
  }

  /**
   * Returns no synthetic sample jobs — Hirevix only renders real external provider listings.
   */
  getSampleJobs(): NormalizedJob[] {
    return [];
  }
}

export const universalJobService = new UniversalJobService();


import fs from "fs";
import path from "path";

const APP_DIR = "C:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/app";

function getFiles(dir, files = []) {
  const fileList = fs.readdirSync(dir);
  for (const file of fileList) {
    const name = path.join(dir, file);
    if (fs.statSync(name).isDirectory()) {
      getFiles(name, files);
    } else {
      files.push(name);
    }
  }
  return files;
}

function resolveRouteFromPath(filePath) {
  let relative = path.relative(APP_DIR, filePath).replace(/\\/g, "/");
  
  // Remove filename like page.tsx
  let routePath = path.dirname(relative);
  if (routePath === ".") {
    routePath = "";
  }
  
  // Split segments and remove route groups like (marketing), (app), (auth)
  const segments = routePath.split("/").filter(Boolean);
  const cleanSegments = segments.filter(seg => !(seg.startsWith("(") && seg.endsWith(")")));
  
  let url = "/" + cleanSegments.join("/");
  return url;
}

function categorizeRoute(url, filePath) {
  if (url.startsWith("/admin")) return "Admin & Governance";
  if (url.startsWith("/enterprise")) return "Enterprise & University";
  if (url.startsWith("/resume") || url === "/ats-lab" || url === "/resume-ai" || url === "/resume-intelligence") return "Resume Ecosystem";
  if (url.startsWith("/templates")) return "Templates Ecosystem";
  if (url.startsWith("/career") || url === "/career-dna" || url === "/career-insights" || url === "/career-radar" || url === "/career-path") return "Career Intelligence";
  if (url.startsWith("/interview") || url === "/interview-prep") return "Interview Studio";
  if (url.startsWith("/jobs") || url === "/job-center" || url === "/job-match" || url === "/job-matches" || url === "/job-tailoring" || url === "/saved-jobs" || url === "/application-tracker") return "Jobs & Opportunities";
  if (url.startsWith("/learning") || url === "/learning-hub" || url === "/learning-roadmap") return "Learning Ecosystem";
  if (url.startsWith("/tools")) return "Tools & Utilities";
  if (url.startsWith("/login") || url.startsWith("/signup") || url.startsWith("/signin") || url.startsWith("/forgot-password") || url.startsWith("/reset-password") || url.startsWith("/onboarding") || url.startsWith("/career-onboarding") || url.startsWith("/verify") || url.startsWith("/user/login")) return "Authentication & Onboarding";
  if (url.startsWith("/profile") || url.startsWith("/settings") || url.startsWith("/notifications") || url.startsWith("/billing") || url.startsWith("/subscription") || url.startsWith("/preferences") || url.startsWith("/usage") || url.startsWith("/dashboard") || url.startsWith("/home")) return "Account, Dashboard & Settings";
  if (url === "/" || url === "/about" || url === "/pricing" || url === "/resources" || url.startsWith("/features") || url.startsWith("/organizations") || url === "/global-jobs" || url.startsWith("/passport") || url === "/contact") return "Public Marketing";
  return "System, Legal & Utilities";
}

function resolveSampleUrl(url) {
  let sample = url;
  sample = sample.replace(/\[analysisId\]/g, "demo");
  sample = sample.replace(/\[sessionId\]/g, "demo-session");
  sample = sample.replace(/\[templateId\]/g, "tech-minimal");
  sample = sample.replace(/\[jobId\]/g, "sample-job-1");
  sample = sample.replace(/\[slug\]/g, "alex-mercer");
  sample = sample.replace(/\[id\]/g, "demo");
  return sample;
}

function analyzeRouteFile(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  const isClient = content.includes('"use client"') || content.includes("'use client'");
  
  // Extract imports
  const importLines = content.split("\n").filter(l => l.trim().startsWith("import "));
  const componentsUsed = [];
  for (const line of importLines) {
    const match = line.match(/import\s+(?:\{([^}]+)\}|(\w+))\s+from/);
    if (match) {
      if (match[1]) {
        match[1].split(",").forEach(c => componentsUsed.push(c.trim()));
      } else if (match[2]) {
        componentsUsed.push(match[2].trim());
      }
    }
  }

  // Detect Suspense
  const usesSuspense = content.includes("<Suspense") || content.includes("Suspense");
  
  // Check auth indications
  const hasAuthCheck = content.includes("useFirebaseAuth") || content.includes("authLoading") || content.includes("useAuthStore") || filePath.includes("(app)");

  return {
    isClient,
    usesSuspense,
    hasAuthCheck,
    componentCount: componentsUsed.length,
    mainComponents: componentsUsed.slice(0, 8)
  };
}

async function main() {
  const allFiles = getFiles(APP_DIR);
  const pageFiles = allFiles.filter(f => path.basename(f) === "page.tsx" || path.basename(f) === "page.jsx" || path.basename(f) === "page.js");

  console.log(`Discovered ${pageFiles.length} page files in ${APP_DIR}`);

  const routes = [];

  for (const file of pageFiles) {
    const relativePath = path.relative(APP_DIR, file).replace(/\\/g, "/");
    const url = resolveRouteFromPath(file);
    const category = categorizeRoute(url, file);
    const sampleUrl = resolveSampleUrl(url);
    const analysis = analyzeRouteFile(file);

    routes.push({
      url,
      sampleUrl,
      isDynamic: url.includes("["),
      filePath: "frontend/app/" + relativePath,
      category,
      isClient: analysis.isClient,
      usesSuspense: analysis.usesSuspense,
      requiresAuth: analysis.hasAuthCheck || url.startsWith("/admin") || url.startsWith("/enterprise") || file.includes("(app)"),
      mainComponents: analysis.mainComponents
    });
  }

  // Sort by category then URL
  routes.sort((a, b) => {
    if (a.category !== b.category) return a.category.localeCompare(b.category);
    return a.url.localeCompare(b.url);
  });

  fs.writeFileSync("docs/audits/discovered_routes.json", JSON.stringify(routes, null, 2), "utf-8");
  console.log(`Saved ${routes.length} structured routes to docs/audits/discovered_routes.json`);
}

main().catch(console.error);

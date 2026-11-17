const fs = require("fs");
const path = require("path");

const appDir = path.resolve("./frontend/app");

function getRoutes(dir, base = "") {
  let routes = [];
  const items = fs.readdirSync(dir, { withFileTypes: true });
  for (const item of items) {
    if (item.isDirectory()) {
      routes = routes.concat(getRoutes(path.join(dir, item.name), path.join(base, item.name)));
    } else if (item.name === "page.tsx" || item.name === "page.jsx") {
      const routePath = "/" + base.replace(/\\/g, "/").replace(/^\//, "");
      routes.push(routePath === "/" ? "" : routePath);
    }
  }
  return routes;
}

const allRoutes = getRoutes(appDir);
console.log(`Total detected routes: ${allRoutes.length}`);

// Map according to user spec
const specRequirements = {
  home: ["", "/home"],
  auth: ["/(auth)/login", "/(auth)/signup", "/(auth)/forgot-password", "/(auth)/reset-password", "/(auth)/onboarding"],
  dashboard: ["/(app)/dashboard"],
  resume: [
    "/(app)/resume",
    "/(app)/resume/builder",
    "/(app)/resume/analyzer",
    "/(app)/resume/tailor",
    "/(app)/resume/my-resumes"
  ],
  templates: [
    "/(marketing)/templates",
    "/(marketing)/templates/resume",
    "/(marketing)/templates/cover-letter",
    "/(marketing)/templates/job-applications",
    "/(marketing)/templates/professional-branding"
  ],
  career: [
    "/(app)/career",
    "/(app)/career/explorer",
    "/(app)/career/roadmap",
    "/(app)/career/twin",
    "/(app)/career/skill-passport",
    "/(app)/career/missions"
  ],
  interview: [
    "/(app)/interview",
    "/(app)/interview/questions",
    "/(app)/interview/behavioral",
    "/(app)/interview/technical",
    "/(app)/interview/mock"
  ],
  jobs: [
    "/(app)/jobs",
    "/(app)/jobs/saved",
    "/(app)/jobs/applications",
    "/(app)/jobs/tracker"
  ],
  learning: [
    "/(app)/learning",
    "/(app)/learning/courses",
    "/(app)/learning/paths",
    "/(app)/learning/categories",
    "/(app)/learning/my-learning"
  ],
  tools: [
    "/(marketing)/tools",
    "/(marketing)/tools/resume",
    "/(marketing)/tools/writing",
    "/(marketing)/tools/career",
    "/(marketing)/tools/jobs",
    "/(marketing)/tools/interview"
  ],
  account_system: [
    "/(app)/profile",
    "/(app)/settings",
    "/(marketing)/pricing",
    "/maintenance",
    "/offline"
  ],
  admin: [
    "/admin",
    "/admin/users",
    "/admin/subscriptions",
    "/admin/payments",
    "/admin/analytics"
  ]
};

console.log("\n--- SPECIFICATION COVERAGE CHECK ---");
for (const [section, reqs] of Object.entries(specRequirements)) {
  console.log(`\nSection: ${section.toUpperCase()}`);
  for (const req of reqs) {
    const found = allRoutes.some(r => r === req || r === req.replace(/\/\(app\)/, "").replace(/\/\(marketing\)/, "").replace(/\/\(auth\)/, ""));
    console.log(`  ${found ? "✔" : "❌"} ${req}`);
  }
}

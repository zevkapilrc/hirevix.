import fs from 'node:fs';

const scan = JSON.parse(fs.readFileSync('frontend/scripts/audit_scan_results.json', 'utf8'));

const groups = {
  marketing: [],
  app_resume: [],
  app_career: [],
  app_interview: [],
  app_jobs: [],
  app_dashboard_settings: [],
  admin: [],
  enterprise: [],
  other: []
};

for (const r of scan.routes) {
  const p = r.route;
  if (p.startsWith('/(marketing)')) groups.marketing.push(p);
  else if (p.includes('resume') || p.includes('ats-lab') || p.includes('document-studio')) groups.app_resume.push(p);
  else if (p.includes('career') || p.includes('skill-gap')) groups.app_career.push(p);
  else if (p.includes('interview')) groups.app_interview.push(p);
  else if (p.includes('job') || p.includes('application-tracker')) groups.app_jobs.push(p);
  else if (p.startsWith('/admin')) groups.admin.push(p);
  else if (p.startsWith('/enterprise')) groups.enterprise.push(p);
  else if (p.includes('dashboard') || p.includes('profile') || p.includes('settings') || p.includes('institution') || p.includes('helix')) groups.app_dashboard_settings.push(p);
  else groups.other.push(p);
}

console.log('Route Breakdown:');
for (const [k, v] of Object.entries(groups)) {
  console.log(`- ${k}: ${v.length} routes`);
}

fs.writeFileSync('frontend/scripts/routes_breakdown.json', JSON.stringify(groups, null, 2));


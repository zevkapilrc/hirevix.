const fs = require('fs');
const path = require('path');

function extractIds(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const regex = /id:\s*["']([^"']+)["']/g;
  const ids = [];
  let m;
  while ((m = regex.exec(content)) !== null) {
    const val = m[1];
    if (!['name', 'email', 'phone', 'location', 'summary', 'experience', 'education', 'skills', 'burgundy', 'slate', 'emerald', 'sapphire', 'monochrome', 'navy', 'amber', 'rose', 'corporate', 'charcoal', 'forest', 'indigo', 'all', 'executive', 'tech', 'startup', 'creative', 'academic', 'ats'].includes(val)) {
      ids.push(val);
    }
  }
  return ids;
}

const resumes = extractIds(path.join(__dirname, '../src/modules/templates/registry/template-registry.ts'));
const coverLetters = extractIds(path.join(__dirname, '../src/modules/templates/registry/cover-letter-registry.ts'));
const jobApps = extractIds(path.join(__dirname, '../src/modules/templates/registry/job-applications-registry.ts'));
const branding = extractIds(path.join(__dirname, '../src/modules/templates/registry/personal-branding-registry.ts'));

console.log('RESUMES (' + resumes.length + '):', resumes);
console.log('COVER LETTERS (' + coverLetters.length + '):', coverLetters);
console.log('JOB APPS (' + jobApps.length + '):', jobApps);
console.log('PERSONAL BRANDING / SUMMARIES (' + branding.length + '):', branding);

const all = [...resumes, ...coverLetters, ...jobApps, ...branding];
console.log('\nTOTAL REGISTRY ITEMS:', all.length);

const previewDir = path.join(__dirname, '../public/templates/previews');
const missing = [];
for (const id of all) {
  const p = path.join(previewDir, `${id}.svg`);
  if (!fs.existsSync(p)) {
    missing.push(id);
  }
}
console.log('\nMISSING SVG PREVIEWS (' + missing.length + '):', missing);

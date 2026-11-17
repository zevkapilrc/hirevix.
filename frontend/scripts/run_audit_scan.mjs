import fs from 'node:fs';
import path from 'node:path';

const FRONTEND_DIR = path.resolve('frontend');
const APP_DIR = path.join(FRONTEND_DIR, 'app');
const COMPONENTS_DIR = path.join(FRONTEND_DIR, 'components');
const SRC_DIR = path.join(FRONTEND_DIR, 'src');

// 1. Gather all routes
function getFiles(dir, filter = (f) => true, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.next', '.git'].includes(entry.name)) continue;
      getFiles(full, filter, acc);
    } else if (filter(full)) {
      acc.push(full);
    }
  }
  return acc;
}

const pageFiles = getFiles(APP_DIR, (f) => f.endsWith('page.tsx'));
const routeList = pageFiles.map((p) => {
  let rel = path.relative(APP_DIR, p).replace(/\\/g, '/');
  let route = '/' + rel.replace(/\/page\.tsx$/, '').replace(/page\.tsx$/, '');
  return { file: rel, route };
});

// 2. Gather components
const compFiles = [
  ...getFiles(COMPONENTS_DIR, (f) => /\.(tsx|jsx)$/.test(f)),
  ...getFiles(path.join(SRC_DIR, 'components'), (f) => /\.(tsx|jsx)$/.test(f)),
];

// 3. Scan for unverifiable claims
const claimPatterns = [
  { id: 'ats_pass_rate', regex: /98%|pass\s*rate/i, desc: '98% ATS pass rate or unverified pass rate' },
  { id: 'soc2', regex: /soc\s*2|soc-2|soc2/i, desc: 'SOC2 certification claim' },
  { id: 'isolated_private', regex: /100%\s*private|100%\s*isolated|isolated\s*vault/i, desc: '100% private / isolated claim' },
  { id: 'response_rate', regex: /\+\d+%\s*response|response\s*rate/i, desc: 'Response-rate benchmark claims' },
  { id: 'unsourced_salary', regex: /\$\d{2,3},\d{3}|\b\d{2,3}\s*LPA\b|salary\s*boost/i, desc: 'Unsourced salary ranges / boost claims' },
  { id: 'live_status', regex: /live\s*status|status:\s*live|active\s*now/i, desc: 'Live status chips without real API' },
  { id: 'fake_logos_stats', regex: /trusted\s*by\s*50[0-9]|100,000\+|500\+|google.*meta.*amazon/i, desc: 'Unverified scale or client logos' },
  { id: 'lorem_ipsum', regex: /lorem\s*ipsum/i, desc: 'Lorem ipsum placeholder text' }
];

const claimMatches = [];
const allTsxFiles = [
  ...pageFiles,
  ...compFiles,
  ...getFiles(path.join(SRC_DIR, 'modules'), (f) => /\.(tsx|ts)$/.test(f)),
];

for (const file of allTsxFiles) {
  const content = fs.readFileSync(file, 'utf8');
  for (const pat of claimPatterns) {
    const lines = content.split('\n');
    lines.forEach((line, idx) => {
      if (pat.regex.test(line)) {
        claimMatches.push({
          file: path.relative(FRONTEND_DIR, file).replace(/\\/g, '/'),
          lineNum: idx + 1,
          rule: pat.desc,
          snippet: line.trim().slice(0, 120),
        });
      }
    });
  }
}

// 4. Scan for hard-coded hex colors
const hexRegex = /#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g;
const hexCounts = {};
const hexOccurrences = [];

for (const file of allTsxFiles) {
  const rel = path.relative(FRONTEND_DIR, file).replace(/\\/g, '/');
  // Skip tokens files from counting as violations
  if (rel.includes('tokens.ts') || rel.includes('tokens.css')) continue;

  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    // ignore comments
    if (line.trim().startsWith('//') || line.trim().startsWith('*')) return;
    const matches = line.match(hexRegex);
    if (matches) {
      matches.forEach((hex) => {
        const upper = hex.toUpperCase();
        hexCounts[upper] = (hexCounts[upper] || 0) + 1;
        if (hexOccurrences.length < 500) {
          hexOccurrences.push({ file: rel, lineNum: idx + 1, hex: upper, snippet: line.trim().slice(0, 100) });
        }
      });
    }
  });
}

const auditData = {
  routesCount: routeList.length,
  routes: routeList,
  componentsCount: compFiles.length,
  claimMatchesCount: claimMatches.length,
  claimMatches: claimMatches.slice(0, 100),
  totalHexOccurrences: Object.values(hexCounts).reduce((a, b) => a + b, 0),
  hexCounts,
  sampleHexOccurrences: hexOccurrences.slice(0, 40)
};

fs.writeFileSync(path.join(FRONTEND_DIR, 'scripts', 'audit_scan_results.json'), JSON.stringify(auditData, null, 2));
console.log(`Scan complete: ${routeList.length} routes, ${compFiles.length} components, ${claimMatches.length} claim matches, ${auditData.totalHexOccurrences} hardcoded hex usages.`);


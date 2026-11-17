import fs from 'node:fs';
import path from 'node:path';

const audit = JSON.parse(fs.readFileSync('frontend/scripts/audit_scan_results.json', 'utf8'));

console.log('Top 20 hardcoded hex colors:');
const sortedHex = Object.entries(audit.hexCounts).sort((a, b) => b[1] - a[1]).slice(0, 25);
for (const [hex, count] of sortedHex) {
  console.log(`  ${hex}: ${count}`);
}

console.log('\nClaims summary by rule:');
const claimSummary = {};
for (const m of audit.claimMatches) {
  claimSummary[m.rule] = (claimSummary[m.rule] || 0) + 1;
}
console.log(claimSummary);

console.log('\nSample claims to replace:');
for (const m of audit.claimMatches.slice(0, 15)) {
  console.log(`[${m.rule}] ${m.file}:${m.lineNum} -> ${m.snippet}`);
}


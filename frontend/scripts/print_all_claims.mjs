import fs from 'node:fs';

const scanData = JSON.parse(fs.readFileSync('frontend/scripts/audit_scan_results.json', 'utf8'));

// Filter and print all claim occurrences with their exact file and text
for (const m of scanData.claimMatches) {
  console.log(`${m.file}:${m.lineNum} [${m.rule}] => ${m.snippet}`);
}


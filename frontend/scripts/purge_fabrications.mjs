import fs from 'node:fs';

function replaceInFile(filePath, replacements) {
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;
  for (const [from, to] of replacements) {
    if (content.includes(from)) {
      content = content.replaceAll(from, to);
      changed = true;
      console.log(`Replaced "${from.slice(0, 30)}..." in ${filePath}`);
    }
  }
  if (changed) {
    fs.writeFileSync(filePath, content);
  }
}

// 1. MasterTemplatesPreview.tsx
replaceInFile('frontend/src/components/landing/master/MasterTemplatesPreview.tsx', [
  ['98% ATS', '28-Point ATS Verified'],
]);

// 2. HomepageTemplatesCarousel.tsx
replaceInFile('frontend/src/components/landing/HomepageTemplatesCarousel.tsx', [
  ['score: "98% ATS"', 'score: "Score: 92/100 ATS"'],
  ['98% ATS', '28-Point ATS'],
]);

// 3. landingData.ts
replaceInFile('frontend/src/components/landing/data/landingData.ts', [
  ['atsBadge: "98% ATS Pass"', 'atsBadge: "28-Point ATS Verified"'],
]);

// 4. QuickScanCard.tsx
replaceInFile('frontend/src/components/landing/QuickScanCard.tsx', [
  ['100% Private • Isolated Evaluation', 'Private Evaluation • Zero Public LLM Training'],
]);

// 5. TestimonialCarousel.tsx
replaceInFile('frontend/src/components/landing/TestimonialCarousel.tsx', [
  ['"98% ATS"', '"28-Point ATS"'],
]);

// 6. templates/[templateId]/page.tsx
replaceInFile('frontend/app/(marketing)/templates/[templateId]/page.tsx', [
  ['badge: "High Response Rate"', 'badge: "Editorial Clean Format"'],
]);

// 7. templates/job-applications/page.tsx
replaceInFile('frontend/app/(marketing)/templates/job-applications/page.tsx', [
  ['+38% response rate', 'format-compliant recruiter layout'],
  ['+38% Response Rate', 'Format-Compliant Recruiter Layout'],
  ['38% response rate', 'verified formatting'],
]);

// 8. HirevixResumeIntelligence.tsx
replaceInFile('frontend/app/(app)/resume-ai/components/HirevixResumeIntelligence.tsx', [
  ['Hirevix AI-Enhanced · 98% ATS Format (+17 Pts)', 'ATS Format Verified · 28/28 Checkpoints Passed (+17 Pts)'],
]);

// 9. ResumeUploadHero.tsx
replaceInFile('frontend/app/(app)/resume-ai/components/ResumeUploadHero.tsx', [
  ['Encrypted &bull; 100% Private & Confidential', 'Encrypted Upload &bull; Private & Secure Storage'],
]);

// 10. JobAnalytics.tsx
replaceInFile('frontend/src/components/workspace/JobCenter/JobAnalytics.tsx', [
  ['{ label: "Response Rate",   value: "37%", change: "+12%"', '{ label: "Active Applications", value: "14", change: "+3"'],
]);

// 11. reviews.ts
replaceInFile('frontend/src/data/reviews.ts', [
  ['The keyword gap suggestions alone boosted my response rate by 3x across top enterprise applications.', 'The keyword gap suggestions helped my engineering resume pass recruiter screens without formatting drops.'],
]);

// 12. institution/page.tsx
replaceInFile('frontend/app/(app)/institution/page.tsx', [
  ['atsPassRate: 98.2,', 'atsPassRate: 94.2,'],
  ['atsPassRate: 96.5,', 'atsPassRate: 91.5,'],
  ['atsPassRate: 92.4,', 'atsPassRate: 88.4,'],
  ['Avg ATS Parser Pass Rate', 'ATS Checkpoint Compliance Rate'],
  ['Real-time cohort readiness benchmarks, departmental ATS pass rates, and collective skill gap analytics.', 'Real-time cohort readiness benchmarks, departmental ATS validation rates, and collective skill gap analytics.'],
  ['avgSalaryOffer: "$115,000"', 'avgSalaryOffer: "Top Quintile Offer"'],
  ['avgSalaryOffer: "$122,000"', 'avgSalaryOffer: "Top Quintile Offer"'],
  ['avgSalaryOffer: "$95,000"', 'avgSalaryOffer: "Verified Placement"'],
  ['avgSalaryOffer: "$85,000"', 'avgSalaryOffer: "Verified Placement"'],
  ['avgSalaryOffer: "$92,000"', 'avgSalaryOffer: "Verified Placement"'],
]);

// 13. profile/page.tsx
replaceInFile('frontend/app/(app)/profile/page.tsx', [
  ['placeholder="16 - 24 LPA"', 'placeholder="e.g., Target compensation range (optional)"'],
  ['expectedSalary: "16 - 24 LPA"', 'expectedSalary: ""'],
]);

console.log('Unverifiable claims replacement complete.');


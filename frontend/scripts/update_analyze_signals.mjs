import fs from 'node:fs';

let content = fs.readFileSync('frontend/app/(app)/resume-ai/page.tsx', 'utf8');

// 1. Add SpotlightCoachMarks import
if (!content.includes('SpotlightCoachMarks')) {
  content = content.replace(
    'import { FixWithAIModal } from "./components/FixWithAIModal";',
    'import { FixWithAIModal } from "./components/FixWithAIModal";\nimport { SpotlightCoachMarks } from "@/src/components/signals";'
  );
}

// 2. Add SpotlightCoachMarks before footer
const coachCode = `
      {/* ── Spotlight Coach Marks for Analyze First-Run (Signal A7) ── */}
      <SpotlightCoachMarks
        tourId="analyze_first_run"
        steps={[
          {
            title: "Upload & Ingest Document",
            description: "Drop your PDF resume to extract clean single-column geometry and parse section headings.",
          },
          {
            title: "Deterministic 28-Point Audit",
            description: "Our scoring engine runs 28 checks covering active verbs, quantifiable metrics, and ATS compatibility.",
          },
          {
            title: "Evidence-Backed Diff Review",
            description: "Review line-by-line STAR accomplishment rewrites with 1-click apply readiness.",
          },
        ]}
      />

      {/* ── Canonical Corporate Global Footer ── */}`;

if (!content.includes('tourId="analyze_first_run"')) {
  content = content.replace('{/* ── Canonical Corporate Global Footer ── */}', coachCode);
}

fs.writeFileSync('frontend/app/(app)/resume-ai/page.tsx', content);
console.log('ResumeAIPage updated with SpotlightCoachMarks (A7).');


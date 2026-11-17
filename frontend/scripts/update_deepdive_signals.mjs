import fs from 'node:fs';

let content = fs.readFileSync('frontend/src/components/landing/master/MasterResumeDeepDive.tsx', 'utf8');

// 1. Add LeaderCallout import
if (!content.includes('LeaderCallout')) {
  content = content.replace(
    'import { EvidenceChip } from "@/src/components/ui/EvidenceChip";',
    'import { EvidenceChip } from "@/src/components/ui/EvidenceChip";\nimport { LeaderCallout } from "@/src/components/signals";'
  );
}

// 2. Add LeaderCallout above the inspector card
if (!content.includes('label="Deterministic Audit"') && content.includes('{/* Right Column: Live Interactive Resume Manuscript Inspector */}')) {
  content = content.replace(
    '{/* Right Column: Live Interactive Resume Manuscript Inspector */}',
    `{/* Right Column: Live Interactive Resume Manuscript Inspector */}
          <div className="lg:col-span-6 text-left relative">
            <div className="hidden sm:block absolute -top-8 right-6 z-20">
              <LeaderCallout
                label="Deterministic Audit"
                sublabel="Line-by-Line STAR Evidence"
                featureAccent="ats"
                direction="left-down"
              />
            </div>`
  );
  content = content.replace(
    '          <div className="lg:col-span-6 text-left relative">\n            <div className="relative z-10',
    '            <div className="relative z-10'
  );
}

// 3. Update tokens
content = content.replaceAll('#0B1535', '#0E1B2C');
content = content.replaceAll('#4A5578', '#51607A');
content = content.replaceAll('#DCE3F5', '#DDE4EE');
content = content.replaceAll('#2F5BFF', '#1F6FEB');
content = content.replaceAll('#5B84FF', '#1558C0');
content = content.replaceAll('#F5F7FC', '#F4F7FB');
content = content.replaceAll('#E8EEFF', '#EAF2FF');

fs.writeFileSync('frontend/src/components/landing/master/MasterResumeDeepDive.tsx', content);
console.log('MasterResumeDeepDive updated with LeaderCallout (A2) and tokens.');


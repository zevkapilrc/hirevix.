import fs from 'node:fs';

let content = fs.readFileSync('frontend/src/components/dashboard/HirevixMasterDashboard.tsx', 'utf8');

// 1. Add imports
if (!content.includes('SpotlightCoachMarks')) {
  content = content.replace(
    'import { BrainCircuit,',
    'import { BrainCircuit, Image as ImageIcon,'
  );
  content = content.replace(
    'import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";',
    'import Image from "next/image";\nimport { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";\nimport { SpotlightCoachMarks, HotspotPin } from "@/src/components/signals";'
  );
}

// 2. Add SpotlightCoachMarks component at bottom of render
const coachMarksCode = `
      {/* ── First-Run Spotlight Tour (Signal A7) ── */}
      <SpotlightCoachMarks
        tourId="dashboard_first_run"
        steps={[
          {
            title: "Welcome to Hirevix Career OS",
            description: "Your personalized intelligence workspace designed to answer 'What should I do next in my career?'",
          },
          {
            title: "Next Best Action Cockpit",
            description: "Calculated dynamically from your verified resume evidence, target role, and active market skill gaps.",
          },
          {
            title: "28-Point ATS Diagnostic",
            description: "Deterministic validation against enterprise applicant tracking systems without keyword guessing.",
          },
          {
            title: "Helix AI Co-pilot",
            description: "Your intelligent co-pilot is ready to refine your accomplishments or conduct practice interview rounds.",
          },
        ]}
      />
    </HirevixAppShell>
`;

if (!content.includes('tourId="dashboard_first_run"')) {
  content = content.replace('</HirevixAppShell>', coachMarksCode);
}

// 3. Enhance empty state with empty-resumes.webp and HotspotPin (A1)
if (!content.includes('empty-resumes.webp') && content.includes('// First-Run Empty State (Section 7)')) {
  content = content.replace(
    '// First-Run Empty State (Section 7)\n              <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F7FC] border border-[#DCE3F5] text-left space-y-4">',
    `// First-Run Empty State (Section 7)
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F4F7FB] border border-[#DDE4EE] text-left space-y-4 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white border border-[#DDE4EE] flex items-center justify-center p-1 shadow-2xs">
                      <Image
                        src="/images/empty-resumes.webp"
                        alt="Drafting Canvas"
                        width={40}
                        height={40}
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="font-sans text-sm font-bold text-[#0E1B2C]">No Resumes Uploaded Yet</h4>
                      <p className="font-sans text-xs text-[#51607A]">Drop your PDF to run your first 28-point diagnostic.</p>
                    </div>
                  </div>
                  <HotspotPin
                    id="empty-resume-pin"
                    number={1}
                    title="Upload First Resume"
                    description="Our 28-point engine analyzes active verbs, single-column formatting, and contact geometry."
                    linkText="Start Upload"
                    linkHref="/resume/analyze"
                    position="bottom-left"
                  />
                </div>`
  );
}

// 4. Update hex tokens
content = content.replaceAll('#071540', '#102844');
content = content.replaceAll('#0B1535', '#0E1B2C');
content = content.replaceAll('#4A5578', '#51607A');
content = content.replaceAll('#DCE3F5', '#DDE4EE');
content = content.replaceAll('#F5F7FC', '#F4F7FB');
content = content.replaceAll('#E8EEFF', '#EAF2FF');
content = content.replaceAll('#2F5BFF', '#1F6FEB');

fs.writeFileSync('frontend/src/components/dashboard/HirevixMasterDashboard.tsx', content);
console.log('HirevixMasterDashboard updated with SpotlightCoachMarks (A7), HotspotPin (A1) and empty state illustration.');


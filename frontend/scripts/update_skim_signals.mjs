import fs from 'node:fs';

let content = fs.readFileSync('frontend/src/components/landing/master/MasterRecruiterSkimDemo.tsx', 'utf8');

// 1. Add ScanDetectOverlay import
if (!content.includes('ScanDetectOverlay')) {
  content = content.replace(
    'import { ReadinessRing } from "@/src/components/ui/ReadinessRing";',
    'import { ReadinessRing } from "@/src/components/ui/ReadinessRing";\nimport { ScanDetectOverlay } from "@/src/components/signals";'
  );
}

// 2. Add ScanDetectOverlay when viewMode === 'ats'
if (!content.includes('<ScanDetectOverlay') && content.includes('{/* Left Column: Simulated Resume Sheet')) {
  content = content.replace(
    '{/* Left Column: Simulated Resume Sheet with Dynamic Heatmap Overlays (7 cols) */}',
    `{/* Left Column: Simulated Resume Sheet with Dynamic Heatmap Overlays (7 cols) */}
          <div className="lg:col-span-7">
            {viewMode === "ats" ? (
              <ScanDetectOverlay
                findings={[
                  {
                    id: "ats-1",
                    lineText: "Architected distributed transaction microservices handling 14M daily API requests with 99.99% uptime.",
                    tag: "STAR: Verified",
                    status: "success",
                  },
                  {
                    id: "ats-2",
                    lineText: "Assisted senior engineers with frontend ticket resolution in React codebase.",
                    tag: "Impact: Weak",
                    status: "danger",
                    fixSuggestion: "Quantify tickets and user-facing latency reduction.",
                  },
                  {
                    id: "ats-3",
                    lineText: "Collaborated with cross-functional product and backend development teams.",
                    tag: "Metric Missing",
                    status: "warning",
                    fixSuggestion: "Specify engineering squad size and sprint cycle duration.",
                  },
                ]}
                isSample={true}
              />
            ) : (`
  );

  // Close the ternary
  content = content.replace(
    '            </div>\n          </div>\n\n          {/* Right Column: Recruiter Verdict',
    '            </div>\n            )}\n          </div>\n\n          {/* Right Column: Recruiter Verdict'
  );
}

// 3. Update hex tokens
content = content.replaceAll('#0B1535', '#0E1B2C');
content = content.replaceAll('#4A5578', '#51607A');
content = content.replaceAll('#DCE3F5', '#DDE4EE');
content = content.replaceAll('#2F5BFF', '#1F6FEB');
content = content.replaceAll('#5B84FF', '#1558C0');
content = content.replaceAll('#F5F7FC', '#F4F7FB');
content = content.replaceAll('#E8EEFF', '#EAF2FF');
content = content.replaceAll('#071540', '#102844');

fs.writeFileSync('frontend/src/components/landing/master/MasterRecruiterSkimDemo.tsx', content);
console.log('MasterRecruiterSkimDemo updated with ScanDetectOverlay (A4) and tokens.');


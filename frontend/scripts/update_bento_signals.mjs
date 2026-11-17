import fs from 'node:fs';

let content = fs.readFileSync('frontend/src/components/landing/master/MasterCareerJobsBento.tsx', 'utf8');

// 1. Add imports
if (!content.includes('LeaderCallout')) {
  content = content.replace(
    'import { ReadinessRing } from "@/src/components/ui/ReadinessRing";',
    'import { ReadinessRing } from "@/src/components/ui/ReadinessRing";\nimport { LeaderCallout, DataFlowBeam } from "@/src/components/signals";'
  );
}

// 2. Add LeaderCallout (A2) to Career Radar card header
if (!content.includes('featureAccent="career"') && content.includes('92% Alignment')) {
  content = content.replace(
    `<span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#7C5CFF]/10 text-[#7C5CFF] border border-[#7C5CFF]/20">\n                  92% Alignment\n                </span>`,
    `<div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#7C5CFF]/10 text-[#7C5CFF] border border-[#7C5CFF]/20">
                    92% Alignment
                  </span>
                  <div className="hidden sm:block">
                    <LeaderCallout
                      label="Evidence Grounded"
                      sublabel="Requisition Aligned"
                      featureAccent="career"
                      direction="right-down"
                    />
                  </div>
                </div>`
  );
}

// 3. Add DataFlowBeam (A3) between Bento tiles
if (!content.includes('<DataFlowBeam') && content.includes('{/* Bento Grid: 2 Uneven Rows */}')) {
  content = content.replace(
    '{/* Bento Grid: 2 Uneven Rows */}',
    `{/* Data-Flow Beam Connector (Signal A3) */}
        <div className="hidden lg:block max-w-xl mx-auto mb-6">
          <DataFlowBeam orientation="horizontal" />
        </div>

        {/* Bento Grid: 2 Uneven Rows */}`
  );
}

// 4. Update hexes to canonical tokens
content = content.replaceAll('#0B1535', '#0E1B2C');
content = content.replaceAll('#4A5578', '#51607A');
content = content.replaceAll('#DCE3F5', '#DDE4EE');
content = content.replaceAll('#2F5BFF', '#1F6FEB');
content = content.replaceAll('#F5F7FC', '#F4F7FB');
content = content.replaceAll('#E8EEFF', '#EAF2FF');

fs.writeFileSync('frontend/src/components/landing/master/MasterCareerJobsBento.tsx', content);
console.log('MasterCareerJobsBento updated with Signals (A3 + A2) and Brand Navy tokens.');


import fs from 'node:fs';

let content = fs.readFileSync('frontend/src/components/landing/NextBestActionAndPipelineSection.tsx', 'utf8');

// 1. Add HotspotPin import
if (!content.includes('HotspotPin')) {
  content = content.replace(
    'import { Badge } from "@/src/components/ui/Badge";',
    'import { Badge } from "@/src/components/ui/Badge";\nimport { HotspotPin, DataFlowBeam } from "@/src/components/signals";'
  );
}

// 2. Add HotspotPin on the Next Best Action card
if (!content.includes('id="nba-pin"') && content.includes('Next Best Action Recommendation')) {
  content = content.replace(
    '<span className="font-ui text-sm font-semibold text-white">\n                      Next Best Action Recommendation\n                    </span>',
    `<div className="flex items-center gap-2">
                      <span className="font-ui text-sm font-semibold text-white">
                        Next Best Action Recommendation
                      </span>
                      <HotspotPin
                        id="nba-pin"
                        number={1}
                        title="Dynamic Priority Calculation"
                        description="Calculated from real resume evidence and target role requirements."
                        linkText="Open Cockpit"
                        linkHref="/dashboard"
                        position="top-right"
                      />
                    </div>`
  );
}

// 3. Update legacy colors
content = content.replaceAll('#252326', '#102844');
content = content.replaceAll('#B39A72', '#FFC857');
content = content.replaceAll('#E5DED3', '#AFC0D9');
content = content.replaceAll('#E4E9DF', '#EAF2FF');
content = content.replaceAll('#53634D', '#1F6FEB');
content = content.replaceAll('#A8B39D', '#DDE4EE');
content = content.replaceAll('#625B60', '#51607A');
content = content.replaceAll('#FFFCF7', '#FFFFFF');

fs.writeFileSync('frontend/src/components/landing/NextBestActionAndPipelineSection.tsx', content);
console.log('NextBestActionAndPipelineSection updated with HotspotPin (A1) and Brand Navy tokens.');


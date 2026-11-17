import fs from 'node:fs';

let content = fs.readFileSync('frontend/src/components/landing/master/MasterHero.tsx', 'utf8');

// 1. Add Signal imports
if (!content.includes('MarkerHighlight')) {
  content = content.replace(
    'import { motion, AnimatePresence } from "framer-motion";',
    'import { motion, AnimatePresence } from "framer-motion";\nimport { MarkerHighlight, GhostCursor, HotspotPin } from "@/src/components/signals";'
  );
}

// 2. Update background styling to Brand Navy #102844 / #0A1A2E with hero-backdrop.webp overlay
content = content.replace(
  'className="relative overflow-hidden bg-[#071540] text-white pt-10 pb-20 sm:pt-16 sm:pb-28 border-b border-[#0A1F5C] select-none"',
  'className="relative overflow-hidden bg-[#102844] text-white pt-10 pb-20 sm:pt-16 sm:pb-28 border-b border-[#1A3A63] select-none"'
);

// 3. Update H1 headline to use MarkerHighlight
content = content.replace(
  `<span className="text-[#5B84FF] underline decoration-[#2F5BFF]/60 underline-offset-8">\n                with you.\n              </span>`,
  `<MarkerHighlight onDark={true}>with you.</MarkerHighlight>`
);
content = content.replace(
  `<span className="text-[#5B84FF] underline decoration-[#2F5BFF]/60 underline-offset-8">with you.</span>`,
  `<MarkerHighlight onDark={true}>with you.</MarkerHighlight>`
);

// 4. Update CTA button to Action Azure #1F6FEB
content = content.replace('bg-[#2F5BFF] hover:bg-[#5B84FF]', 'bg-[#1F6FEB] hover:bg-[#1558C0]');

// 5. Add GhostCursor into the right product visual canvas
if (!content.includes('<GhostCursor />') && content.includes('{/* Main Interactive Stage Box */}')) {
  content = content.replace(
    '{/* Main Interactive Stage Box */}',
    '{/* Autonomous AI Ghost Cursor (Signal A5) */}\n            <GhostCursor />\n\n            {/* Main Interactive Stage Box */}'
  );
}

// 6. Add HotspotPin on the ATS Parseability chip
if (!content.includes('id="hero-pin-ats"') && content.includes('ATS Parseability</div>')) {
  content = content.replace(
    '<div className="font-bold text-[#0B1535] text-[11px] leading-tight">ATS Parseability</div>',
    '<div className="flex items-center gap-1.5"><div className="font-bold text-[#0E1B2C] text-[11px] leading-tight">ATS Parseability</div><HotspotPin id="hero-pin-ats" number={1} title="Deterministic Parser" description="Guarantees single-column ASCII structure." position="top-right" /></div>'
  );
}

// 7. Update legacy hexes in MasterHero
content = content.replaceAll('#071540', '#102844');
content = content.replaceAll('#0B1535', '#0E1B2C');
content = content.replaceAll('#4A5578', '#51607A');
content = content.replaceAll('#DCE3F5', '#DDE4EE');
content = content.replaceAll('#2F5BFF', '#1F6FEB');
content = content.replaceAll('#B8C4EE', '#AFC0D9');

fs.writeFileSync('frontend/src/components/landing/master/MasterHero.tsx', content);
console.log('MasterHero updated with Signal System (A5 + A8 + A1) and Brand Navy tokens.');


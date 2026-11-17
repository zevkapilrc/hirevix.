import fs from 'node:fs';

let content = fs.readFileSync('frontend/src/components/landing/master/MasterFinalCta.tsx', 'utf8');

// 1. Add MarkerHighlight import
if (!content.includes('MarkerHighlight')) {
  content = content.replace(
    'import { ArrowRight, ShieldCheck, UploadCloud, CheckCircle2, Sparkles, Compass } from "lucide-react";',
    'import { ArrowRight, ShieldCheck, UploadCloud, CheckCircle2, Sparkles, Compass } from "lucide-react";\nimport { MarkerHighlight } from "@/src/components/signals";'
  );
}

// 2. Add MarkerHighlight in heading
content = content.replace(
  `<span className="text-[#5B84FF] underline decoration-[#2F5BFF]/60 underline-offset-8">\n              right\n            </span>{" "}\n            things?`,
  `<MarkerHighlight onDark={true}>right things?</MarkerHighlight>`
);
content = content.replace(
  `<span className="text-[#5B84FF] underline decoration-[#2F5BFF]/60 underline-offset-8">right</span> things?`,
  `<MarkerHighlight onDark={true}>right things?</MarkerHighlight>`
);

// 3. Update tokens
content = content.replaceAll('#071540', '#102844');
content = content.replaceAll('#0A1F5C', '#1A3A63');
content = content.replaceAll('#19395F', '#264F82');
content = content.replaceAll('#2F5BFF', '#1F6FEB');
content = content.replaceAll('#5B84FF', '#4C93FF');
content = content.replaceAll('#B8C4EE', '#AFC0D9');

fs.writeFileSync('frontend/src/components/landing/master/MasterFinalCta.tsx', content);
console.log('MasterFinalCta updated with MarkerHighlight (A8) and Brand Navy tokens.');


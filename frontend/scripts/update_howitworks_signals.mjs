import fs from 'node:fs';

let content = fs.readFileSync('frontend/src/components/landing/master/MasterHowItWorks.tsx', 'utf8');

// 1. Add imports
if (!content.includes('ScrollProgressRail')) {
  content = content.replace(
    'import { UploadCloud, ShieldCheck, FileEdit, Send, ArrowRight, CheckCircle2 } from "lucide-react";',
    'import { UploadCloud, ShieldCheck, FileEdit, Send, ArrowRight, CheckCircle2 } from "lucide-react";\nimport Image from "next/image";\nimport { ScrollProgressRail, DataFlowBeam } from "@/src/components/signals";'
  );
}

// Add spot images mapping
content = content.replace(
  'badge: "Under 10 Seconds",',
  'badge: "Under 10 Seconds",\n    image: "/images/how-it-thinks-1-extract.webp",'
);
content = content.replace(
  'badge: "28 Checks",',
  'badge: "28 Checks",\n    image: "/images/how-it-thinks-2-verify.webp",'
);
content = content.replace(
  'badge: "Zero Hallucination",',
  'badge: "Zero Hallucination",\n    image: "/images/how-it-thinks-3-score.webp",'
);
content = content.replace(
  'badge: "Targeted Match",',
  'badge: "Targeted Match",\n    image: "/images/how-it-thinks-4-advise.webp",'
);

// 2. Add Data-Flow Beam between steps
if (!content.includes('<DataFlowBeam') && content.includes('{/* 4 Connected Sequential Steps */}')) {
  content = content.replace(
    '{/* 4 Connected Sequential Steps */}',
    `{/* Data-Flow Beams between Sequential Steps (Signal A3) */}
        <div className="hidden lg:block max-w-4xl mx-auto mb-8">
          <DataFlowBeam orientation="horizontal" />
        </div>

        {/* 4 Connected Sequential Steps */}`
  );
}

// 3. Render spot illustration inside each card
if (!content.includes('alt={step.title}') && content.includes('<p className="font-sans text-xs sm:text-sm text-[#4A5578] leading-relaxed mt-2.5">')) {
  content = content.replace(
    '<p className="font-sans text-xs sm:text-sm text-[#4A5578] leading-relaxed mt-2.5">\n                    {step.description}\n                  </p>',
    `<p className="font-sans text-xs sm:text-sm text-[#51607A] leading-relaxed mt-2.5">
                    {step.description}
                  </p>

                  {step.image && (
                    <div className="my-4 w-full h-32 rounded-xl bg-[#F4F7FB] border border-[#DDE4EE] flex items-center justify-center p-2 relative overflow-hidden">
                      <Image
                        src={step.image}
                        alt={step.title}
                        width={140}
                        height={120}
                        className="object-contain"
                        loading="lazy"
                      />
                    </div>
                  )}`
  );
}

// 4. Update hex tokens
content = content.replaceAll('#0B1535', '#0E1B2C');
content = content.replaceAll('#4A5578', '#51607A');
content = content.replaceAll('#DCE3F5', '#DDE4EE');
content = content.replaceAll('#2F5BFF', '#1F6FEB');
content = content.replaceAll('#5B84FF', '#1558C0');
content = content.replaceAll('#F5F7FC', '#F4F7FB');
content = content.replaceAll('#E8EEFF', '#EAF2FF');

fs.writeFileSync('frontend/src/components/landing/master/MasterHowItWorks.tsx', content);
console.log('MasterHowItWorks updated with ScrollProgressRail (A6), DataFlowBeam (A3) and spot imagery.');


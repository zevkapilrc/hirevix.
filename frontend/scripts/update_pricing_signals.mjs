import fs from 'node:fs';

let content = fs.readFileSync('frontend/src/components/landing/master/MasterPricingTeaser.tsx', 'utf8');

// 1. Add LeaderCallout import
if (!content.includes('LeaderCallout')) {
  content = content.replace(
    'import { PricingCard } from "@/src/components/ui/PricingCard";',
    'import { PricingCard } from "@/src/components/ui/PricingCard";\nimport { LeaderCallout } from "@/src/components/signals";'
  );
}

// 2. Wrap Pro Candidate with relative container and LeaderCallout (A2)
if (!content.includes('label="Most Popular"') && content.includes('{/* Card 2: Pro Candidate */}')) {
  content = content.replace(
    '{/* Card 2: Pro Candidate */}',
    `{/* Card 2: Pro Candidate with Signal A2 Leader-Line Callout */}
          <div className="relative">
            <div className="hidden sm:block absolute -top-8 right-4 z-20">
              <LeaderCallout
                label="Most Popular"
                sublabel="Unlimited 28-Point Audits"
                featureAccent="resume"
                direction="left-down"
              />
            </div>`
  );
  content = content.replace(
    '            ctaHref="/pricing"\n          />\n\n        </div>',
    '            ctaHref="/pricing"\n          />\n          </div>\n\n        </div>'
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

fs.writeFileSync('frontend/src/components/landing/master/MasterPricingTeaser.tsx', content);
console.log('MasterPricingTeaser updated with LeaderCallout (A2) and tokens.');


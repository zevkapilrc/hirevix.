const fs = require('fs');
const path = require('path');

const ids = [
  // Resumes
  'classic-ats', 'minimal-ats', 'corporate-ats', 'modern-pro', 'nova-grid',
  'momentum-accent', 'executive-gold', 'prestige-board', 'tech-stack',
  'ai-specialist', 'creative-portfolio', 'startup-vanguard',
  // Cover Letters
  'cl-modern-impact', 'cl-executive-brief', 'cl-tech-builder', 'cl-startup-pitch',
  'cl-fresher-launch', 'cl-career-pivot', 'cl-academic-fellow', 'cl-consulting-case',
  // Job Applications
  'app-fresher-grad', 'app-experienced-pro', 'app-intern-aiml', 'app-intern-general',
  'app-entry-level', 'app-career-switch', 'app-internal-transfer', 'app-remote-global',
  'app-startup-unsolicited', 'app-contractor-freelance', 'app-followup-status',
  // Personal Branding
  'bio-linkedin-pro', 'bio-tech-speaker', 'bio-founder-vision',
  'about-developer-portfolio', 'about-designer-creative', 'about-founder-entrepreneur',
  // Professional Summaries
  'sum-exec-tech-leader', 'sum-fresher-campus-hire', 'sum-career-switcher', 'sum-specialist-deep-domain'
];

console.log('Total IDs to check:', ids.length);
const dir = path.join(__dirname, '../public/templates/previews');

for (const id of ids) {
  const filePath = path.join(dir, id + '.svg');
  if (!fs.existsSync(filePath)) {
    console.log('MISSING:', id);
  } else {
    const content = fs.readFileSync(filePath, 'utf8');
    const widthMatch = content.match(/width="([^"]+)"/);
    const heightMatch = content.match(/height="([^"]+)"/);
    const viewBoxMatch = content.match(/viewBox="([^"]+)"/);
    const rectCount = (content.match(/<rect/g) || []).length;
    const textCount = (content.match(/<text/g) || []).length;
    const pathCount = (content.match(/<path/g) || []).length;
    console.log(`${id.padEnd(28)} | size: ${String(content.length).padStart(5)} | viewBox: ${viewBoxMatch ? viewBoxMatch[1] : 'NONE'} | rects: ${rectCount} | texts: ${textCount}`);
  }
}

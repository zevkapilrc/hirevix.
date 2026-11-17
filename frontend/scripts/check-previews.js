const fs = require('fs');
const path = require('path');

const previewDir = path.join(__dirname, '../public/templates/previews');
const previewFiles = new Set(fs.existsSync(previewDir) ? fs.readdirSync(previewDir) : []);

// Let's load the registries directly or parse them
const registryFiles = [
  path.join(__dirname, '../src/modules/templates/registry/template-registry.ts'),
  path.join(__dirname, '../src/modules/templates/registry/cover-letter-registry.ts'),
  path.join(__dirname, '../src/modules/templates/registry/job-applications-registry.ts'),
  path.join(__dirname, '../src/modules/templates/registry/personal-branding-registry.ts')
];

let items = [];

for (const regFile of registryFiles) {
  const content = fs.readFileSync(regFile, 'utf8');
  const regex = /id:\s*["']([^"']+)["']/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const id = match[1];
    // Filter out common non-template IDs like field names or theme names
    if (['name', 'email', 'phone', 'location', 'summary', 'experience', 'education', 'skills', 'burgundy', 'slate', 'emerald', 'sapphire', 'monochrome', 'navy', 'amber', 'rose'].includes(id)) {
      continue;
    }
    items.push({ file: path.basename(regFile), id });
  }
}

console.log(`Found ${items.length} IDs in registries.`);

const missingSvgs = [];
const missingWebps = [];
const existingSvgs = [];

for (const item of items) {
  const svgName = `${item.id}.svg`;
  const webpName = `${item.id}.webp`;
  
  if (!previewFiles.has(svgName)) {
    missingSvgs.push(item);
  } else {
    // Check file size of SVG
    const stat = fs.statSync(path.join(previewDir, svgName));
    existingSvgs.push({ id: item.id, size: stat.size });
  }
  
  if (!previewFiles.has(webpName)) {
    missingWebps.push(item);
  }
}

console.log(`\n=== MISSING SVGS (${missingSvgs.length}) ===`);
missingSvgs.forEach(m => console.log(`- ${m.id} (${m.file})`));

console.log(`\n=== EXISTING SVGS (${existingSvgs.length}) ===`);
existingSvgs.forEach(e => {
  if (e.size < 500) {
    console.log(`WARNING: Small SVG ${e.id}.svg is only ${e.size} bytes`);
  }
});

console.log(`\nCheck completed.`);

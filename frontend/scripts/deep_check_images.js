const fs = require('fs');
const path = require('path');

// Let's read all 4 registries
function extractRegistryItems(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  // Match id and previewImage if any
  const idMatches = [...content.matchAll(/id:\s*["']([^"']+)["']/g)].map(m => m[1]);
  return idMatches;
}

const previewDir = path.join(process.cwd(), 'frontend', 'public', 'templates', 'previews');
const existingFiles = fs.readdirSync(previewDir);

console.log('Total files in preview folder:', existingFiles.length);

const registries = [
  { name: 'template-registry.ts', path: 'frontend/src/modules/templates/registry/template-registry.ts' },
  { name: 'cover-letter-registry.ts', path: 'frontend/src/modules/templates/registry/cover-letter-registry.ts' },
  { name: 'job-applications-registry.ts', path: 'frontend/src/modules/templates/registry/job-applications-registry.ts' },
  { name: 'personal-branding-registry.ts', path: 'frontend/src/modules/templates/registry/personal-branding-registry.ts' },
];

let totalTemplates = 0;
let missingPreviews = [];

for (const reg of registries) {
  const ids = extractRegistryItems(reg.path);
  console.log(`\nRegistry: ${reg.name} (${ids.length} items)`);
  for (const id of ids) {
    totalTemplates++;
    const svgExists = existingFiles.includes(`${id}.svg`);
    const webpExists = existingFiles.includes(`${id}.webp`);
    if (!svgExists) {
      console.log(`  ❌ Missing SVG: ${id}`);
      missingPreviews.push(id);
    } else {
      console.log(`  ✓ OK: ${id}`);
    }
  }
}

console.log(`\nSummary: ${totalTemplates} items checked, ${missingPreviews.length} missing.`);

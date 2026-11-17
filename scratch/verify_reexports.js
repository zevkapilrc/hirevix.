const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'frontend', 'components', 'ui');
const files = fs.readdirSync(dir);
let reExportCount = 0;
let total = 0;
const details = [];

for (const file of files) {
  const full = path.join(dir, file);
  const stat = fs.statSync(full);
  if (stat.isDirectory()) continue;
  total++;
  const content = fs.readFileSync(full, 'utf8').trim();
  const isReExport = content.includes('@/src/components/ui');
  if (isReExport) {
    reExportCount++;
  } else {
    details.push({ file, content });
  }
}

console.log('Total files in frontend/components/ui:', total);
console.log('Clean re-export count from @/src/components/ui:', reExportCount);
if (details.length > 0) {
  console.log('Non-reexport files:', details);
} else {
  console.log('SUCCESS: 100% of files in frontend/components/ui re-export from frontend/src/components/ui!');
}


const fs = require('fs');
const path = require('path');

const dir = 'frontend/components/ui';
const files = fs.readdirSync(dir);
for (const f of files) {
  if (f.endsWith('.ts') || f.endsWith('.tsx')) {
    const content = fs.readFileSync(path.join(dir, f), 'utf8').trim();
    const isReExport = content.includes('@/src/components/ui');
    console.log(f.padEnd(25), isReExport ? 'RE-EXPORT' : 'STANDALONE (' + content.length + ' chars)');
  }
}


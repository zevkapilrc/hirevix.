import fs from 'fs';
import path from 'path';

const ALLOWED_TOKENS = new Set([
  // Violet / Brand Purple
  '#7355ea', '#5b3fd9', '#4a31b8', '#3a2692', '#6941f5', '#5427d9', '#431db5', '#2e1065', '#3b0764',
  '#7c3aed', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe', '#f0ecff', '#f8f7ff',
  // Ink
  '#120d2b', '#1b1535', '#3b3558', '#6b6585', '#b7b2cc', '#17143f', '#172b45', '#0f172a', '#1e293b',
  '#334155', '#475569', '#51607a', '#758196', '#536174', '#44444e', '#6e6e78', '#2a283e',
  // Lavender / Surfaces / Neutral
  '#faf8ff', '#f3efff', '#e9e2ff', '#d9ceff', '#e7e3f5', '#f1ecff', '#ffffff', '#000000', '#f4f6f9',
  '#cfd7e2', '#e5eaf1', '#fffcf7', '#eee9e0', '#e7e3e3', '#fdfbf7', '#fdf8f6', '#f6f4fc',
  // Status & Feature Accents
  '#16a34a', '#10b981', '#15803d', '#18794e', '#22c55e', '#ecfdf5',
  '#f59e0b', '#d97706', '#b45309', '#fef3c7', '#78350f',
  '#dc2626', '#b42318', '#ef4444', '#fef2f2', '#991b1b',
  '#2563eb', '#0ea5e9', '#3d66a8', '#38bdf8', '#0284c7',
  '#4f46e5', '#e5457b', '#0d9488', '#ffb88a', '#b39a72', '#ec4899', '#f43f5e'
]);

function scanDir(dir) {
  let files = [];
  const items = fs.readdirSync(dir, { withFileTypes: true });
  for (const item of items) {
    if (item.name === 'node_modules' || item.name === '.next' || item.name === 'tests') continue;
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      files = files.concat(scanDir(full));
    } else if (/\.(tsx|ts|css)$/.test(item.name)) {
      files.push(full);
    }
  }
  return files;
}

const files = [...scanDir('frontend/src'), ...scanDir('frontend/app')];
let totalHexCount = 0;
let rogueHex = new Map();

for (const f of files) {
  const content = fs.readFileSync(f, 'utf8');
  const matches = content.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  for (const hex of matches) {
    totalHexCount++;
    const lower = hex.toLowerCase();
    if (!ALLOWED_TOKENS.has(lower) && !ALLOWED_TOKENS.has(lower.slice(0, 7))) {
      const list = rogueHex.get(lower) || [];
      list.push(f);
      rogueHex.set(lower, list);
    }
  }
}

console.log(`Total Hex Colors Scanned: ${totalHexCount}`);
console.log(`Unique Rogue Hex Colors: ${rogueHex.size}`);
for (const [color, occ] of rogueHex.entries()) {
  console.log(`Rogue: ${color} (${occ.length} occurrences) e.g. ${occ[0]}`);
}


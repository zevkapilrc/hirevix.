import fs from 'fs';
import path from 'path';

const REPLACEMENT_MAP_2 = {
  // Slate / Gray text -> #51607A or #6B6585
  '#64748b': '#51607A',
  '#766b72': '#6B6585',
  '#53634d': '#6B6585',
  '#473d44': '#6B6585',
  '#57534e': '#6B6585',
  '#78716c': '#51607A',
  '#8c888b': '#6B6585',
  '#8c8784': '#6B6585',
  '#625d61': '#6B6585',
  '#3f3f46': '#51607A',
  '#777777': '#51607A',
  '#9c9590': '#6B6585',

  // Dark background shades -> #120D2B or #1B1535
  '#16101a': '#120D2B',
  '#171417': '#120D2B',
  '#1b1416': '#120D2B',
  '#09090e': '#120D2B',
  '#06060a': '#120D2B',
  '#12121a': '#120D2B',
  '#111111': '#120D2B',
  '#1e1b4b': '#120D2B',
  '#1a030a': '#120D2B',
  '#332b2e': '#1B1535',

  // Blues / purples -> #6941F5 or #5B3FD9
  '#2457f5': '#6941F5',
  '#4b5bd6': '#6941F5',
  '#4e32b8': '#5B3FD9',
  '#2e2a9b': '#5B3FD9',
  '#4b2a94': '#5B3FD9',
  '#7c4ddb': '#6941F5',
  '#5b35e0': '#5B3FD9',
  '#1b44c8': '#5B3FD9',
  '#365e80': '#3D66A8',
  '#204672': '#3D66A8',
  '#3d6688': '#3D66A8',

  // Soft backgrounds & surfaces -> #FAF8FF or #FFFFFF
  '#eef2f6': '#FAF8FF',
  '#f9f9fb': '#FAF8FF',
  '#fafafa': '#FAF8FF',
  '#f5f2f1': '#FAF8FF',
  '#f5f3f0': '#FAF8FF',
  '#f4f1ef': '#FAF8FF',
  '#f6f4f1': '#FAF8FF',
  '#f0eae5': '#FAF8FF',
  '#fdfcfb': '#FAF8FF',
  '#fffbfb': '#FFFFFF',
  '#fcf7f9': '#FAF8FF',
  '#fff8f8': '#FAF8FF',
  '#fff5f6': '#FAF8FF',
  '#eef4ff': '#FAF8FF',
  '#eef0ff': '#FAF8FF',
  '#e8f0f7': '#FAF8FF',
  '#e3f6ec': '#FAF8FF',
  '#fff5db': '#FAF8FF',
  '#ffebe3': '#FAF8FF',
  '#ece7e4': '#FAF8FF',
  '#fef0ee': '#FAF8FF',
  '#f5e9ed': '#FAF8FF',
  '#f0eaeb': '#FAF8FF',
  '#efe9eb': '#FAF8FF',
  '#ece2e4': '#FAF8FF',
  '#eae6df': '#FAF8FF',
  '#e2ddd5': '#E7E3F5',
  '#e8e5df': '#E7E3F5',
  '#fff9f2': '#FAF8FF',
  '#fee4c3': '#FAF8FF',

  // Hairlines & dividers -> #E7E3F5 or #E9E2FF
  '#d9d1cd': '#E7E3F5',
  '#a8b39d': '#E7E3F5',
  '#c8bfb2': '#E7E3F5',
  '#eae0cf': '#E7E3F5',
  '#d6cec9': '#E7E3F5',
  '#ccd5e0': '#E7E3F5',
  '#d5d9fb': '#E9E2FF',
  '#e9e3e5': '#E7E3F5',
  '#e7e3df': '#E7E3F5',
  '#ede9fe': '#DDD6FE',
  '#f3d9e2': '#E7E3F5',
  '#f8ccd2': '#E7E3F5',
  '#f3c4cb': '#E7E3F5',

  // Status Colors: Greens, Reds, Ambers
  '#0b6b43': '#16A34A',
  '#16803c': '#16A34A',
  '#117a6f': '#10B981',
  '#27c93f': '#10B981',
  '#a7f3d0': '#ECFDF5',
  '#b9e9e4': '#ECFDF5',
  '#d2eede': '#ECFDF5',
  '#0a5c59': '#0D9488',
  '#0e8f8a': '#0D9488',

  '#8a5a00': '#D97706',
  '#e8a317': '#F59E0B',
  '#ffbd2e': '#F59E0B',
  '#ffe8a3': '#FEF3C7',
  '#7a3e00': '#D97706',
  '#c96400': '#D97706',
  '#5c2e00': '#D97706',

  '#d92d20': '#DC2626',
  '#7a1230': '#B42318',
  '#7a1735': '#B42318',
  '#b4233d': '#B42318',
  '#912018': '#B42318',
  '#a6193c': '#B42318',
  '#53101b': '#B42318',
  '#ff5f56': '#DC2626',
  '#9a3414': '#DC2626',
  '#f0643c': '#DC2626',
  '#f9d2d4': '#FEF2F2',
};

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
let replacedTotal = 0;
let modifiedFiles = 0;

for (const f of files) {
  let content = fs.readFileSync(f, 'utf8');
  let original = content;

  for (const [rogue, token] of Object.entries(REPLACEMENT_MAP_2)) {
    const regex = new RegExp(rogue, 'gi');
    const matches = content.match(regex);
    if (matches) {
      replacedTotal += matches.length;
      content = content.replace(regex, token);
    }
  }

  if (content !== original) {
    fs.writeFileSync(f, content, 'utf8');
    modifiedFiles++;
  }
}

console.log(`Round 2: Purged ${replacedTotal} rogue color instances across ${modifiedFiles} files.`);


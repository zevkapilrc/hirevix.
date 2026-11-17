import fs from 'fs';
import path from 'path';

// Exact canonical token replacements
const REPLACEMENT_MAP = {
  // Deep dark backgrounds -> ink-950 #120D2B or ink-900 #1B1535
  '#0a1a2e': '#120D2B',
  '#071540': '#120D2B',
  '#0c0c12': '#120D2B',
  '#0e0c0d': '#120D2B',
  '#19395f': '#1B1535',
  '#0b1528': '#120D2B',
  '#1a0005': '#120D2B',
  '#252326': '#1B1535',
  '#2a265f': '#1B1535',
  '#0b0819': '#120D2B',
  '#1e1e24': '#1B1535',
  '#2a2a33': '#1B1535',
  '#33333e': '#1B1535',
  '#2e2e2e': '#1B1535',
  '#181214': '#120D2B',
  '#35252a': '#1B1535',
  '#35252f': '#1B1535',
  '#463440': '#1B1535',
  '#35000b': '#120D2B',

  // Brand purple / violet
  '#7047eb': '#6941F5',
  '#4285f4': '#6941F5',
  '#0057ff': '#6941F5',
  '#2a1a6e': '#5B3FD9',
  '#0856cc': '#5B3FD9',
  '#4d8eff': '#8B5CF6',
  '#c7d2fe': '#DDD6FE',
  '#bfdbfe': '#DDD6FE',

  // Light surfaces -> lav-50 #FAF8FF or lav-100 #F0ECFF
  '#fff8f9': '#FAF8FF',
  '#fff5f7': '#FAF8FF',
  '#f8f8fa': '#FAF8FF',
  '#f8f4f0': '#FAF8FF',
  '#f6e3e6': '#FAF8FF',
  '#ffe3d3': '#FAF8FF',
  '#f1eafd': '#F0ECFF',
  '#e4f6f5': '#FAF8FF',
  '#f8e8e6': '#FAF8FF',
  '#f7eedc': '#FAF8FF',
  '#e6f1e8': '#FAF8FF',
  '#e4e9df': '#FAF8FF',
  '#fcfaf8': '#FAF8FF',
  '#f8eef0': '#FAF8FF',
  '#f6e7eb': '#FAF8FF',
  '#f5f7fa': '#FAF8FF',
  '#edf4fc': '#FAF8FF',
  '#ebf7f2': '#FAF8FF',
  '#fffbeb': '#FAF8FF',
  '#fffffa': '#FFFFFF',

  // Hairlines and borders -> border-light #E7E3F5 or lav-200 #E9E2FF
  '#e2e8f0': '#E7E3F5',
  '#cbd5e1': '#E7E3F5',
  '#dce3f5': '#E9E2FF',
  '#f1f5f9': '#E7E3F5',
  '#e7dfdb': '#E7E3F5',
  '#ebc4cb': '#E7E3F5',
  '#ded7cc': '#E7E3F5',
  '#e8dde0': '#E7E3F5',
  '#bba6b8': '#E7E3F5',
  '#d5d0c8': '#E7E3F5',
  '#e0e0e6': '#E7E3F5',
  '#d8d8e0': '#E7E3F5',
  '#eee8e3': '#E7E3F5',
  '#eaf5ef': '#E7E3F5',

  // Muted text -> ink-500 #6B6585 or #51607A
  '#9a9094': '#6B6585',
  '#6b6266': '#6B6585',
  '#776b70': '#6B6585',
  '#a49d98': '#6B6585',
  '#a0aec0': '#6B6585',
  '#817981': '#6B6585',
  '#625b60': '#6B6585',
  '#8a8a99': '#6B6585',
  '#c0c0d0': '#B7B2CC',
  '#606070': '#6B6585',
  '#444455': '#6B6585',
  '#9e9e9e': '#6B6585',
  '#b0b0b5': '#6B6585',

  // Success greens -> #10B981 or #16A34A
  '#16a068': '#10B981',
  '#1fae6b': '#10B981',
  '#059669': '#10B981',
  '#237a57': '#16A34A',
  '#286548': '#16A34A',
  '#25805a': '#16A34A',
  '#14a800': '#16A34A',
  '#166b3c': '#16A34A',
  '#2aaf5c': '#10B981',
  '#34a853': '#10B981',
  '#99f6e4': '#ECFDF5',

  // Warning ambers / golds -> #F59E0B or #D97706
  '#b69a68': '#F59E0B',
  '#c49a53': '#F59E0B',
  '#875b19': '#D97706',
  '#92400e': '#D97706',
  '#fbbc05': '#F59E0B',
  '#eaaa08': '#F59E0B',
  '#a36200': '#D97706',
  '#e08f00': '#F59E0B',

  // Danger reds -> #DC2626 or #B42318
  '#e11d48': '#DC2626',
  '#fb7185': '#DC2626',
  '#be123c': '#DC2626',
  '#9e1c44': '#B42318',
  '#ea4335': '#DC2626',
  '#a13c3c': '#DC2626',
  '#82001b': '#B42318',
  '#651a33': '#B42318',
  '#65182f': '#B42318',
  '#fecdd3': '#FEF2F2',
  '#e8b4c2': '#DDD6FE',
  '#b01b26': '#B42318',
  '#e53e4a': '#DC2626',
  '#ea4c89': '#E5457B',
  '#e1306c': '#E5457B',
  '#b66b85': '#E5457B',
  '#0a66c2': '#2563EB',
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

  for (const [rogue, token] of Object.entries(REPLACEMENT_MAP)) {
    // Regex for rogue color case-insensitive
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

console.log(`Purged ${replacedTotal} rogue color instances across ${modifiedFiles} files.`);


const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const p = path.join(dir, file);
    const stat = fs.statSync(p);
    if (stat && stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.next') {
        results = results.concat(walk(p));
      }
    } else if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.jsx') || file.endsWith('.js')) {
      results.push(p);
    }
  });
  return results;
}

const appFiles = walk('frontend/app');
const srcFiles = walk('frontend/src');
const allSourceFiles = [...appFiles, ...srcFiles];

console.log('Total App Files:', appFiles.length);
console.log('Total Src Files:', srcFiles.length);

// 1. Gather all actual app routes
const existingAppRoutes = new Map();
appFiles.forEach(f => {
  let rel = path.relative('frontend/app', f).replace(/\\/g, '/');
  if (rel.endsWith('/page.tsx') || rel.endsWith('/page.ts') || rel === 'page.tsx') {
    let r = '/' + rel.replace(/\/page\.(tsx|ts)/, '').replace(/^page\.(tsx|ts)/, '');
    let clean = r.replace(/\/\([^)]+\)/g, '');
    if (clean === '') clean = '/';
    existingAppRoutes.set(clean, rel);
  }
});

console.log('Discovered', existingAppRoutes.size, 'unique client routes.');

// 2. Scan for internal links
const foundLinks = new Map(); // link -> array of files
const linkRegex = /href=[\"']([^\"'#?]+)[\"']/g;
allSourceFiles.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  let match;
  while ((match = linkRegex.exec(content)) !== null) {
    const href = match[1];
    if (href.startsWith('/') && !href.startsWith('/_next') && !href.startsWith('/images') && !href.startsWith('/api') && !href.startsWith('/favicon')) {
      if (!foundLinks.has(href)) foundLinks.set(href, []);
      foundLinks.get(href).push(path.relative('frontend', f).replace(/\\/g, '/'));
    }
  }
});

// Check dead links
const deadLinks = [];
foundLinks.forEach((files, href) => {
  if (href === '/' || href.startsWith('/#')) return;
  let matches = false;
  for (const [route] of existingAppRoutes) {
    if (route === href) {
      matches = true;
      break;
    }
    // Dynamic matching like /jobs/[jobId] or /templates/[templateId]
    if (route.includes('[')) {
      const prefix = route.split('[')[0];
      if (href.startsWith(prefix) && href.length > prefix.length) {
        matches = true;
        break;
      }
    }
  }
  if (!matches) {
    deadLinks.push({ href, count: files.length, sampleFile: files[0] });
  }
});

console.log('\n--- DEAD / UNMAPPED INTERNAL LINKS (' + deadLinks.length + ') ---');
deadLinks.sort((a,b) => b.count - a.count).forEach(d => {
  console.log(`${d.href} (used ${d.count} times, e.g. ${d.sampleFile})`);
});

// 3. Scan for Modals, Toasts, Skeletons, Forms
const modals = [];
const toasts = [];
const skeletons = [];
const forms = [];
allSourceFiles.forEach(f => {
  const rel = path.relative('frontend', f).replace(/\\/g, '/');
  const content = fs.readFileSync(f, 'utf8');
  if (content.includes('Dialog') || content.includes('Modal') || f.includes('Modal')) {
    modals.push(rel);
  }
  if (content.includes('toast') || content.includes('Toast') || content.includes('notification')) {
    toasts.push(rel);
  }
  if (content.includes('Skeleton') || content.includes('skeleton')) {
    skeletons.push(rel);
  }
  if (content.includes('<form') || content.includes('onSubmit')) {
    forms.push(rel);
  }
});

console.log('\n--- UI Pattern Inventory ---');
console.log('Files with Modals/Dialogs:', modals.length);
console.log('Files with Toasts/Notifications:', toasts.length);
console.log('Files with Skeletons:', skeletons.length);
console.log('Files with Forms:', forms.length);

// 4. Scan for Email Templates
const emailTemplates = [];
walk('frontend').forEach(f => {
  const rel = path.relative('frontend', f).replace(/\\/g, '/');
  if (rel.toLowerCase().includes('email') || rel.toLowerCase().includes('mail')) {
    emailTemplates.push(rel);
  }
});
console.log('\n--- Email Templates / Related Files (' + emailTemplates.length + ') ---');
emailTemplates.forEach(e => console.log(e));

// 5. Output summary
const summary = {
  totalRoutes: existingAppRoutes.size,
  deadLinksCount: deadLinks.length,
  deadLinks: deadLinks
};
fs.writeFileSync('scratch/audit_summary.json', JSON.stringify(summary, null, 2));
console.log('\nAudit summary written to scratch/audit_summary.json');

import fs from 'fs';
import path from 'path';

const appDir = fs.existsSync('app') ? path.resolve('app') : path.resolve('frontend/app');

function scanRoutes(dir, baseRoute = '', group = '') {
  let results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (entry.name.startsWith('_') || entry.name === 'api' || entry.name === 'components') continue;

      let nextBase = baseRoute;
      let nextGroup = group;

      if (entry.name.startsWith('(') && entry.name.endsWith(')')) {
        nextGroup = entry.name.slice(1, -1);
      } else {
        nextBase = baseRoute + '/' + entry.name;
      }

      results = results.concat(scanRoutes(path.join(dir, entry.name), nextBase, nextGroup));
    } else if (entry.name === 'page.tsx' || entry.name === 'page.jsx' || entry.name === 'page.js') {
      const routePath = baseRoute === '' ? '/' : baseRoute;
      const filePath = path.join(dir, entry.name).replace(/\\/g, '/');
      results.push({
        path: routePath,
        file: filePath,
        group: group || 'root'
      });
    }
  }
  return results;
}

const allRoutes = scanRoutes(appDir);
console.log(`Discovered ${allRoutes.length} page routes.`);

// Categorize routes
const categorized = {
  public: [],
  authenticated: [],
  admin: [],
  auth: [],
  dynamic: [],
  system: [],
  legacy: []
};

for (const r of allRoutes) {
  if (r.path.includes('[') && r.path.includes(']')) {
    categorized.dynamic.push(r);
  } else if (r.path.startsWith('/admin')) {
    categorized.admin.push(r);
  } else if (r.path.startsWith('/auth') || r.path === '/login' || r.path === '/signup' || r.path === '/user/login' || r.path === '/enterprise/login') {
    categorized.auth.push(r);
  } else if (r.path === '/maintenance' || r.path === '/offline' || r.path === '/error' || r.path === '/supabase-test' || r.path === '/test-navigation-1' || r.path === '/typography-specimen' || r.path === '/design-system' || r.path === '/design/signals') {
    categorized.system.push(r);
  } else if (r.group === 'app' || r.path.startsWith('/dashboard') || r.path.startsWith('/profile') || r.path.startsWith('/settings')) {
    categorized.authenticated.push(r);
  } else if (r.group === 'marketing' || r.path === '/' || r.path === '/pricing' || r.path === '/about' || r.path === '/contact' || r.path === '/privacy' || r.path === '/terms' || r.path === '/refund' || r.path === '/free-ats-checker') {
    categorized.public.push(r);
  } else {
    categorized.legacy.push(r);
  }
}

console.log('Breakdown:');
for (const [k, v] of Object.entries(categorized)) {
  console.log(`- ${k}: ${v.length} routes`);
}

fs.writeFileSync('route_scan_dump.json', JSON.stringify({ total: allRoutes.length, categorized, allRoutes }, null, 2));

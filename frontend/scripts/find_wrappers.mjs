import fs from "fs";

const routes = JSON.parse(fs.readFileSync("docs/audits/discovered_routes.json", "utf-8"));
const wrappers = routes.filter(r => r.sizeBytes < 600);
console.log(`Found ${wrappers.length} small wrapper / redirect routes out of ${routes.length}:`);
wrappers.forEach(w => {
  console.log(`- ${w.url} (${w.filePath}, ${w.sizeBytes}B)`);
});


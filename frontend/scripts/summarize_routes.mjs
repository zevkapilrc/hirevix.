import fs from "fs";

const routes = JSON.parse(fs.readFileSync("docs/audits/discovered_routes.json", "utf-8"));
const counts = {};
routes.forEach(r => { counts[r.category] = (counts[r.category] || 0) + 1; });
console.log("Total routes:", routes.length);
console.log(JSON.stringify(counts, null, 2));


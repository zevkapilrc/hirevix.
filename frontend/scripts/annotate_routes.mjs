import fs from "fs";

const routes = JSON.parse(fs.readFileSync("docs/audits/discovered_routes.json", "utf-8"));

for (const r of routes) {
  try {
    const stats = fs.statSync(r.filePath);
    const content = fs.readFileSync(r.filePath, "utf-8");
    r.sizeBytes = stats.size;
    r.lineCount = content.split("\n").length;
    r.hasRedirect = content.includes("redirect(") || content.includes("router.replace(") || content.includes("router.push(");
  } catch (e) {
    r.sizeBytes = 0;
    r.lineCount = 0;
    r.hasRedirect = false;
  }
}

fs.writeFileSync("docs/audits/discovered_routes.json", JSON.stringify(routes, null, 2), "utf-8");
console.log("Updated discovered_routes.json with sizes and redirect detection.");


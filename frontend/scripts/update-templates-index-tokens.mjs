import fs from "fs";
import path from "path";

const targetFile = path.resolve("app/(marketing)/templates/page.tsx");
let content = fs.readFileSync(targetFile, "utf-8");

content = content
  .replaceAll("#102844", "#2F5BFF")
  .replaceAll("#172B45", "#0B1535")
  .replaceAll("#536174", "#4A5578")
  .replaceAll("#758196", "#4A5578")
  .replaceAll("#E5EAF1", "#DCE3F5")
  .replaceAll("#CFD7E2", "#DCE3F5")
  .replaceAll("#F4F6F9", "#F5F7FC")
  .replaceAll("#18794E", "#1FAE6B")
  .replaceAll("#EBF7F0", "#E8F6EF")
  .replaceAll("rounded-2xl", "rounded-[20px]")
  .replaceAll("shadow-xs", "shadow-soft-sm");

fs.writeFileSync(targetFile, content, "utf-8");
console.log("Updated templates/page.tsx tokens successfully!");


import fs from "fs";
import path from "path";

const targetFile = path.resolve("app/(app)/resume/create/page.tsx");
let content = fs.readFileSync(targetFile, "utf-8");

// Replacements for design tokens
content = content
  .replaceAll("#FCFBF9", "#F5F7FC")
  .replaceAll("#171717", "#0B1535")
  .replaceAll("#626262", "#4A5578")
  .replaceAll("#8A8A8A", "#758196")
  .replaceAll("#E8E3E4", "#DCE3F5")
  .replaceAll("#DDD7D8", "#DCE3F5")
  .replaceAll("#F5F2F0", "#E8EEFF")
  .replaceAll("#2457F5", "#2F5BFF")
  .replaceAll("#1B44C8", "#0A1F5C")
  .replaceAll("#EEF4FF", "#E8EEFF")
  .replaceAll("#16A34A", "#1FAE6B")
  .replaceAll("#EAF3EE", "#E8F6EF")
  .replaceAll("#DCEDE3", "#D2EEDE");

fs.writeFileSync(targetFile, content, "utf-8");
console.log("Updated resume/create/page.tsx tokens successfully!");


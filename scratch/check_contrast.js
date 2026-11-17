/**
 * WCAG 2.1 AA Contrast Verification Script
 * Computes exact relative luminance and contrast ratio for all token pairs.
 */

function hexToRgb(hex) {
  const cleanHex = hex.replace("#", "");
  const num = parseInt(cleanHex, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function getRelativeLuminance({ r, g, b }) {
  const [sR, sG, sB] = [r, g, b].map((val) => {
    const s = val / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * sR + 0.7152 * sG + 0.0722 * sB;
}

function getContrastRatio(hex1, hex2) {
  const lum1 = getRelativeLuminance(hexToRgb(hex1));
  const lum2 = getRelativeLuminance(hexToRgb(hex2));
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
}

const PAIRS = [
  { name: "Primary Headings (Ink 900 on Page White)", fg: "#16101A", bg: "#FFFFFF", minRatio: 4.5 },
  { name: "Body Text (Ink 700 on Page White)", fg: "#473D44", bg: "#FFFFFF", minRatio: 4.5 },
  { name: "Muted Labels (Ink 500 on Page White)", fg: "#766B72", bg: "#FFFFFF", minRatio: 4.5 },
  { name: "Primary Brand Button (White on Wine 900)", fg: "#FFFFFF", bg: "#650015", minRatio: 4.5 },
  { name: "Primary Hover Button (White on Wine 800)", fg: "#FFFFFF", bg: "#7D0A24", minRatio: 4.5 },
  { name: "Brand Text Link (Wine 900 on Page White)", fg: "#650015", bg: "#FFFFFF", minRatio: 4.5 },
  { name: "Active Nav / Focus (Wine 700 on Page White)", fg: "#9A1E3A", bg: "#FFFFFF", minRatio: 4.5 },
  { name: "Dark Section Text (White on Wine 950)", fg: "#FFFFFF", bg: "#2B0009", minRatio: 4.5 },
  { name: "Dark Section Subtitle (Wine 200 on Wine 950)", fg: "#EFC3CE", bg: "#2B0009", minRatio: 4.5 },
  { name: "Semantic Success Badge / Large UI (Success on White)", fg: "#1F8A5B", bg: "#FFFFFF", minRatio: 3.0 },
  { name: "Semantic Success High-Contrast Text (Deep Forest on White)", fg: "#166B46", bg: "#FFFFFF", minRatio: 4.5 },
  { name: "Semantic Danger (Danger on Page White)", fg: "#C2272D", bg: "#FFFFFF", minRatio: 4.5 },
  { name: "Semantic Info (Slate Indigo on Page White)", fg: "#3B4A7A", bg: "#FFFFFF", minRatio: 4.5 },
  { name: "Module Jobs (Deep Teal on Page White)", fg: "#0F4C4A", bg: "#FFFFFF", minRatio: 4.5 },
  { name: "Module Career (Slate Indigo on Page White)", fg: "#3B4A7A", bg: "#FFFFFF", minRatio: 4.5 },
  { name: "Gold Badge Text (Gold on Wine 950)", fg: "#C9A24B", bg: "#2B0009", minRatio: 4.5 },
];

let allPassed = true;
console.log("=================================================================");
console.log(" HIREVIX TOKENS CONTRAST AUDIT (WCAG 2.1 AA Standard)");
console.log("=================================================================\n");

PAIRS.forEach(({ name, fg, bg, minRatio }) => {
  const ratio = getContrastRatio(fg, bg);
  const passed = ratio >= minRatio;
  if (!passed) allPassed = false;
  const status = passed ? "[PASS]" : "[FAIL]";
  console.log(`${status} ${name.padEnd(52)} : ${ratio.toFixed(2)}:1 (Req: ${minRatio}:1)`);
});

console.log("\n-----------------------------------------------------------------");
if (allPassed) {
  console.log("Result: ALL TOKEN PAIRS COMPLY WITH WCAG 2.1 AA REQUIREMENTS.");
  process.exit(0);
} else {
  console.error("Result: ONE OR MORE TOKEN PAIRS VIOLATED WCAG AA MINIMUM RATIO.");
  process.exit(1);
}

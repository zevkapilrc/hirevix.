import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1500);

  const culprits = await page.evaluate(() => {
    const results = [];
    const elements = document.querySelectorAll("*");
    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      if (rect.right > 360 || el.scrollWidth > 360) {
        results.push({
          tag: el.tagName,
          id: el.id,
          className: (el.className || "").toString().slice(0, 100),
          rectRight: rect.right,
          scrollWidth: el.scrollWidth,
          text: (el.textContent || "").trim().slice(0, 40)
        });
      }
    }
    return results;
  });

  console.log(`Found ${culprits.length} elements with width/right > 360:`);
  console.log(JSON.stringify(culprits.slice(0, 15), null, 2));
  await browser.close();
}

main().catch(console.error);


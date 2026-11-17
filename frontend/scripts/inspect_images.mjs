import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1000);

  // Scroll smoothly down the entire page to trigger all lazy loaders
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 400;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  });

  await page.waitForTimeout(1500);

  const imgs = await page.evaluate(() => {
    return Array.from(document.querySelectorAll("img")).map((img) => ({
      src: img.src,
      alt: img.alt,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      complete: img.complete,
    }));
  });

  console.log("Found", imgs.length, "images after full scroll:");
  let broken = 0;
  for (const img of imgs) {
    const isBroken = img.naturalWidth === 0;
    if (isBroken) broken++;
    console.log(`- [${img.naturalWidth}x${img.naturalHeight}] broken:${isBroken} ${img.src.slice(0, 80)}`);
  }
  console.log(`Total broken images after scroll: ${broken} / ${imgs.length}`);
  await browser.close();
}

main().catch(console.error);

import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const OUT_DIR = path.resolve('reference-audit/enhancv-teardown');
if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

const targetPages = [
  { id: 'home', name: 'Home', url: 'https://enhancv.com/' },
  { id: 'resume-templates', name: 'Resume Templates', url: 'https://enhancv.com/resume-templates/' },
  { id: 'resume-examples-swe', name: 'Resume Examples (Software Engineer)', url: 'https://enhancv.com/resume-examples/software-engineer/' },
  { id: 'resume-checker', name: 'Resume Checker', url: 'https://enhancv.com/resources/resume-checker/' },
  { id: 'ai-resume-builder', name: 'AI Resume Builder', url: 'https://enhancv.com/ai-resume-builder/' },
  { id: 'features', name: 'Features', url: 'https://enhancv.com/features/' },
  { id: 'cover-letter-builder', name: 'Cover Letter Builder', url: 'https://enhancv.com/cover-letter-builder/' },
  { id: 'pricing', name: 'Pricing', url: 'https://enhancv.com/pricing/' },
  { id: 'higher-education', name: 'Higher Education / Universities', url: 'https://enhancv.com/higher-education/' },
  { id: 'about', name: 'About / Company', url: 'https://enhancv.com/about-us/' },
  { id: 'blog-index', name: 'Blog Index', url: 'https://enhancv.com/blog/' },
  { id: 'study-post', name: 'Blog Study Post', url: 'https://enhancv.com/blog/resume-statistics/' },
];

async function runTeardown() {
  console.log('Starting Enhancv teardown capture...');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const reportData = [];

  for (const pageInfo of targetPages) {
    console.log(`\n─── Processing ${pageInfo.name} (${pageInfo.url}) ───`);
    const pageData = {
      id: pageInfo.id,
      name: pageInfo.name,
      url: pageInfo.url,
      desktopScreenshot: null,
      mobileScreenshot: null,
      sections: [],
      headings: [],
      typeScale: {},
      components: {},
      imagery: {},
      footer: {},
      wordCount: 0,
      voiceSample: []
    };

    // 1. Desktop View (1440x900)
    try {
      const desktopContext = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
      });
      const page = await desktopContext.newPage();
      
      const res = await page.goto(pageInfo.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(2000); // Allow lazy images & fonts to load

      // If redirected or 404, capture final url
      pageData.actualUrl = page.url();
      pageData.status = res ? res.status() : null;

      // Screenshot Desktop
      const desktopPic = path.join(OUT_DIR, `${pageInfo.id}-desktop-1440px.png`);
      await page.screenshot({ path: desktopPic, fullPage: false });
      pageData.desktopScreenshot = desktopPic;
      console.log(`Saved desktop screenshot: ${desktopPic}`);

      // Extract architectural data
      const analysis = await page.evaluate(() => {
        // Headings
        const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4')).map(h => ({
          tag: h.tagName.toLowerCase(),
          text: h.innerText.trim().replace(/\s+/g, ' '),
          fontSize: window.getComputedStyle(h).fontSize,
          fontWeight: window.getComputedStyle(h).fontWeight,
          lineHeight: window.getComputedStyle(h).lineHeight,
          fontFamily: window.getComputedStyle(h).fontFamily,
          color: window.getComputedStyle(h).color
        })).slice(0, 25);

        // Sections
        const sectionEls = Array.from(document.querySelectorAll('section, main > div, article, header, footer'));
        const sections = sectionEls.map((sec, idx) => {
          const bg = window.getComputedStyle(sec).backgroundColor;
          const h2 = sec.querySelector('h2, h1');
          return {
            index: idx + 1,
            title: h2 ? h2.innerText.trim().slice(0, 60) : `Section ${idx + 1}`,
            bg: bg,
            height: sec.offsetHeight
          };
        }).filter(s => s.height > 60).slice(0, 15);

        // Component Inventory
        const buttons = Array.from(document.querySelectorAll('button, a[class*="btn"], a[class*="button"]')).map(b => ({
          text: b.innerText.trim().slice(0, 30),
          bg: window.getComputedStyle(b).backgroundColor,
          color: window.getComputedStyle(b).color,
          radius: window.getComputedStyle(b).borderRadius
        })).filter(b => b.text.length > 0).slice(0, 8);

        const cards = document.querySelectorAll('[class*="card"], [class*="Card"], [class*="box"], [class*="item"]').length;
        const accordions = document.querySelectorAll('details, [class*="accordion"], [class*="faq"]').length;
        const tabs = document.querySelectorAll('[role="tab"], [class*="tab"]').length;

        // Imagery
        const imgs = Array.from(document.querySelectorAll('img')).map(img => ({
          src: img.src ? img.src.split('?')[0].slice(-50) : '',
          alt: img.alt || '',
          width: img.naturalWidth || img.width,
          height: img.naturalHeight || img.height,
          type: img.src.endsWith('.svg') ? 'svg' : (img.src.endsWith('.webp') ? 'webp' : 'raster')
        })).slice(0, 15);

        const svgs = document.querySelectorAll('svg').length;

        // Footer structure
        const footerEl = document.querySelector('footer');
        let footerCols = 0;
        let footerLinks = 0;
        if (footerEl) {
          footerCols = footerEl.querySelectorAll('ul, [class*="col"], [class*="nav"]').length;
          footerLinks = footerEl.querySelectorAll('a').length;
        }

        // Voice sample
        const paragraphs = Array.from(document.querySelectorAll('p'))
          .map(p => p.innerText.trim())
          .filter(t => t.length > 30)
          .slice(0, 6);

        const bodyText = document.body.innerText || '';
        const wordCount = bodyText.split(/\s+/).filter(Boolean).length;

        return {
          headings,
          sections,
          components: { buttons, cardsCount: cards, accordionsCount: accordions, tabsCount: tabs },
          imagery: { count: imgs.length, sample: imgs, svgsCount: svgs },
          footer: { columns: footerCols, linksCount: footerLinks },
          voiceSample: paragraphs,
          wordCount
        };
      });

      Object.assign(pageData, analysis);
      await desktopContext.close();
    } catch (e) {
      console.error(`Error capturing desktop ${pageInfo.name}:`, e.message);
    }

    // 2. Mobile View (390x844)
    try {
      const mobileContext = await browser.newContext({
        viewport: { width: 390, height: 844 },
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
      });
      const page = await mobileContext.newPage();
      await page.goto(pageData.actualUrl || pageInfo.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(1500);

      const mobilePic = path.join(OUT_DIR, `${pageInfo.id}-mobile-390px.png`);
      await page.screenshot({ path: mobilePic, fullPage: false });
      pageData.mobileScreenshot = mobilePic;
      console.log(`Saved mobile screenshot: ${mobilePic}`);
      await mobileContext.close();
    } catch (e) {
      console.error(`Error capturing mobile ${pageInfo.name}:`, e.message);
    }

    reportData.push(pageData);
  }

  await browser.close();

  const jsonOut = path.join(OUT_DIR, 'teardown-data.json');
  fs.writeFileSync(jsonOut, JSON.stringify(reportData, null, 2));
  console.log(`\nTeardown data saved to: ${jsonOut}`);
}

runTeardown().catch(err => {
  console.error('Fatal teardown error:', err);
  process.exit(1);
});


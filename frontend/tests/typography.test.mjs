import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

function assertFontIncludes(actual, expected, label) {
  assert.ok(
    actual.toLowerCase().includes(expected.toLowerCase()),
    `${label}: expected fontFamily to include "${expected}", got "${actual}"`,
  );
}

test("Typography Verification: Specimen enforces all 3 fonts and 8 official roles", async () => {
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

    const res = await page.goto(`${BASE_URL}/typography-specimen`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    assert.equal(res?.status(), 200, "Typography specimen page should return 200");
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);

    const data = await page.evaluate(() => {
      const pick = (selector) => {
        const el = document.querySelector(selector);
        if (!el) return null;
        const s = window.getComputedStyle(el);
        return { fontFamily: s.fontFamily, fontWeight: s.fontWeight };
      };
      return {
        hero: pick("#specimen-hero"),
        pageHeading: pick("#specimen-page-heading"),
        sectionHeading: pick("#specimen-section"),
        body: pick("#specimen-body"),
        button: pick("#specimen-button"),
        nav: pick("#specimen-nav"),
        dashboardNumber: pick("#specimen-number"),
        techLabel: pick("#specimen-mono"),
      };
    });

    assertFontIncludes(data.hero?.fontFamily || "", "Manrope", "Hero heading");
    assert.equal(data.hero?.fontWeight, "750", "Hero heading weight should be 750");

    assertFontIncludes(data.pageHeading?.fontFamily || "", "Manrope", "Page heading");
    assert.equal(data.pageHeading?.fontWeight, "700", "Page heading weight should be 700");

    assertFontIncludes(data.sectionHeading?.fontFamily || "", "Manrope", "Section heading");
    assert.equal(data.sectionHeading?.fontWeight, "600", "Section heading weight should be 600");

    assertFontIncludes(data.body?.fontFamily || "", "Inter", "Body text");
    assert.equal(data.body?.fontWeight, "400", "Body text weight should be 400");

    assertFontIncludes(data.button?.fontFamily || "", "Inter", "Button");
    assert.equal(data.button?.fontWeight, "600", "Button weight should be 600");

    assertFontIncludes(data.nav?.fontFamily || "", "Inter", "Navigation");
    assert.equal(data.nav?.fontWeight, "500", "Navigation weight should be 500");

    assertFontIncludes(data.dashboardNumber?.fontFamily || "", "Inter", "Dashboard number");
    assert.equal(data.dashboardNumber?.fontWeight, "600", "Dashboard number weight should be 600");

    assertFontIncludes(data.techLabel?.fontFamily || "", "Geist", "Technical label");
    assert.equal(data.techLabel?.fontWeight, "400", "Technical label weight should be 400");
  } finally {
    if (browser) await browser.close();
  }
});

test("Typography Verification: Homepage across desktop, tablet, and mobile + dynamic inheritance", async () => {
  let browser;
  const viewports = [
    { name: "desktop", width: 1440, height: 900 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "mobile", width: 390, height: 844 },
  ];

  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });

    for (const vp of viewports) {
      const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
      const res = await page.goto(`${BASE_URL}/`, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      assert.equal(res?.status(), 200, `Homepage should return 200 on ${vp.name}`);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(500);

      const home = await page.evaluate(() => {
        const pick = (selector) => {
          const el = document.querySelector(selector);
          if (!el) return null;
          const s = window.getComputedStyle(el);
          return { fontFamily: s.fontFamily, fontWeight: s.fontWeight };
        };
        return {
          hero: pick("#hero h1"),
          sectionHeading: pick("#how-it-works h2"),
          body: pick("#hero p"),
          button: pick('[data-testid="hero-primary-cta"]'),
          desktopNav: pick('[data-testid="nav-link-templates"]'),
          mobileNav: pick('nav[aria-label="Mobile Bottom Dock"] a'),
          techLabel: pick("#hero .font-mono"),
        };
      });

      assertFontIncludes(home.hero?.fontFamily || "", "Manrope", `${vp.name} Hero h1`);
      assert.equal(home.hero?.fontWeight, "750", `${vp.name} Hero h1 weight`);

      assertFontIncludes(home.sectionHeading?.fontFamily || "", "Manrope", `${vp.name} Section h2`);
      assert.equal(home.sectionHeading?.fontWeight, "600", `${vp.name} Section h2 weight`);

      assertFontIncludes(home.body?.fontFamily || "", "Inter", `${vp.name} Body p`);
      assert.equal(home.body?.fontWeight, "400", `${vp.name} Body p weight`);

      assertFontIncludes(home.button?.fontFamily || "", "Inter", `${vp.name} Hero CTA`);
      assert.equal(home.button?.fontWeight, "600", `${vp.name} Hero CTA weight`);

      const navSample = vp.width >= 1024 ? home.desktopNav : home.mobileNav;
      assertFontIncludes(navSample?.fontFamily || "", "Inter", `${vp.name} Nav link`);
      assert.equal(navSample?.fontWeight, "500", `${vp.name} Nav link weight`);

      assertFontIncludes(home.techLabel?.fontFamily || "", "Geist", `${vp.name} Tech label`);
      assert.equal(home.techLabel?.fontWeight, "400", `${vp.name} Tech label weight`);

      if (vp.name === "desktop") {
        // Verify newly created components without custom classes automatically inherit global typography
        const inherited = await page.evaluate(() => {
          const host = document.createElement("div");
          host.innerHTML = `
            <h1 id="__dyn_h1">Dynamic Page Heading</h1>
            <h2 id="__dyn_h2">Dynamic Section Heading</h2>
            <p id="__dyn_p">Dynamic body text</p>
            <button id="__dyn_btn" type="button">Dynamic Button</button>
            <nav id="__dyn_nav"><a id="__dyn_nav_a" href="#test">Dynamic Nav</a></nav>
            <span id="__dyn_num" data-numeric="true">128</span>
            <span id="__dyn_tech" class="font-mono">SYS_OK</span>
          `;
          document.body.appendChild(host);
          const pick = (id) => {
            const s = window.getComputedStyle(document.getElementById(id));
            return { fontFamily: s.fontFamily, fontWeight: s.fontWeight };
          };
          const out = {
            h1: pick("__dyn_h1"),
            h2: pick("__dyn_h2"),
            p: pick("__dyn_p"),
            btn: pick("__dyn_btn"),
            nav: pick("__dyn_nav_a"),
            num: pick("__dyn_num"),
            tech: pick("__dyn_tech"),
          };
          host.remove();
          return out;
        });

        assertFontIncludes(inherited.h1.fontFamily, "Manrope", "Dynamic h1");
        assert.equal(inherited.h1.fontWeight, "700", "Dynamic h1 weight");
        assertFontIncludes(inherited.h2.fontFamily, "Manrope", "Dynamic h2");
        assert.equal(inherited.h2.fontWeight, "600", "Dynamic h2 weight");
        assertFontIncludes(inherited.p.fontFamily, "Inter", "Dynamic p");
        assert.equal(inherited.p.fontWeight, "400", "Dynamic p weight");
        assertFontIncludes(inherited.btn.fontFamily, "Inter", "Dynamic button");
        assert.equal(inherited.btn.fontWeight, "600", "Dynamic button weight");
        assertFontIncludes(inherited.nav.fontFamily, "Inter", "Dynamic nav");
        assert.equal(inherited.nav.fontWeight, "500", "Dynamic nav weight");
        assertFontIncludes(inherited.num.fontFamily, "Inter", "Dynamic dashboard number");
        assert.equal(inherited.num.fontWeight, "600", "Dynamic dashboard number weight");
        assertFontIncludes(inherited.tech.fontFamily, "Geist", "Dynamic technical label");
        assert.equal(inherited.tech.fontWeight, "400", "Dynamic technical label weight");
      }

      await page.close();
    }
  } finally {
    if (browser) await browser.close();
  }
});

test("Typography Verification: Pricing, Auth, Analyzer, and Admin routes", async () => {
  let browser;
  const routes = ["/pricing", "/login", "/resume/analyze", "/admin/login"];
  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

    for (const route of routes) {
      const res = await page.goto(`${BASE_URL}${route}`, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      assert.equal(res?.status(), 200, `${route} should return 200`);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(400);

      const check = await page.evaluate(() => {
        const bodyStyle = window.getComputedStyle(document.body);
        const h1 = document.querySelector("h1");
        const h1Style = h1 ? window.getComputedStyle(h1) : null;
        const btn = document.querySelector("button");
        const btnStyle = btn ? window.getComputedStyle(btn) : null;
        return {
          bodyFamily: bodyStyle.fontFamily,
          bodyWeight: bodyStyle.fontWeight,
          h1Family: h1Style?.fontFamily || "",
          h1Weight: h1Style?.fontWeight || "",
          btnFamily: btnStyle?.fontFamily || "",
          btnWeight: btnStyle?.fontWeight || "",
        };
      });

      assertFontIncludes(check.bodyFamily, "Inter", `${route} body`);
      assert.equal(check.bodyWeight, "400", `${route} body weight`);
      if (check.h1Family) {
        assertFontIncludes(check.h1Family, "Manrope", `${route} h1`);
        assert.ok(
          check.h1Weight === "700" || check.h1Weight === "750",
          `${route} h1 weight expected 700 or 750, got ${check.h1Weight}`,
        );
      }
      if (check.btnFamily) {
        assertFontIncludes(check.btnFamily, "Inter", `${route} button`);
        assert.equal(check.btnWeight, "600", `${route} button weight`);
      }
    }
  } finally {
    if (browser) await browser.close();
  }
});

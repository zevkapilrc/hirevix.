import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

const HERO_ROUTES = [
  "/",
  "/pricing",
  "/templates",
  "/resume",
  "/resume/analyze",
  "/about",
  "/faq",
  "/help",
  "/login",
];

test("Grainient Hero Backdrops & StarBorder Main CTAs Render Cleanly Across Routes", async (t) => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  const consoleErrors = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });

  try {
    for (const route of HERO_ROUTES) {
      await t.test(`Route ${route}`, async () => {
        const res = await page.goto(`${BASE_URL}${route}`, {
          waitUntil: "domcontentloaded",
          timeout: 60000,
        });
        assert.equal(res?.status(), 200, `${route} should return 200`);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForSelector(".grainient-container .grainient-canvas", {
          timeout: 15000,
        });

        const metrics = await page.evaluate(() => {
          const canvases = Array.from(
            document.querySelectorAll(".grainient-container .grainient-canvas")
          );
          const starBtns = Array.from(
            document.querySelectorAll(".star-border")
          ).map((el) => {
            const s = window.getComputedStyle(el);
            return {
              text: el.textContent?.trim(),
              fontFamily: s.fontFamily,
              fontWeight: s.fontWeight,
              hasLightCanvas: Boolean(el.querySelector(".star-border__light")),
              width: el.getBoundingClientRect().width,
              height: el.getBoundingClientRect().height,
            };
          });

          const ribbons = Array.from(
            document.querySelectorAll('[data-testid="hero-ribbon-overlay"]')
          ).map((el) => {
            const s = window.getComputedStyle(el);
            const rect = el.getBoundingClientRect();
            return {
              pathCount: el.querySelectorAll("svg path").length,
              zIndex: s.zIndex,
              pointerEvents: s.pointerEvents,
              width: rect.width,
              height: rect.height,
            };
          });

          return {
            grainientCount: canvases.length,
            sizedCanvases: canvases.filter((c) => c.width > 0 && c.height > 0)
              .length,
            ribbons,
            starBtns,
            loginHasStarBorder: Boolean(
              document
                .querySelector('[data-testid="nav-action-login"]')
                ?.classList.contains("star-border")
            ),
          };
        });

        assert.ok(
          metrics.grainientCount >= 1 && metrics.sizedCanvases >= 1,
          `${route}: expected active Grainient canvas in hero backdrop`
        );
        assert.ok(
          metrics.ribbons.length >= 1 &&
            metrics.ribbons.every(
              (r) =>
                r.pathCount >= 2 &&
                r.zIndex === "1" &&
                r.pointerEvents === "none" &&
                r.width > 0 &&
                r.height > 0
            ),
          `${route}: expected organic hero ribbon overlay above Grainient and below text`
        );
        assert.equal(
          metrics.loginHasStarBorder,
          false,
          `${route}: secondary Login button must NOT have StarBorder`
        );
        assert.ok(
          metrics.starBtns.length >= 1,
          `${route}: expected at least 1 StarBorder main action CTA`
        );

        for (const btn of metrics.starBtns) {
          assert.equal(
            btn.hasLightCanvas,
            true,
            `${route}: StarBorder CTA "${btn.text}" missing light canvas`
          );
          assert.ok(
            btn.fontFamily.toLowerCase().includes("inter"),
            `${route}: StarBorder CTA "${btn.text}" must use Inter font, got ${btn.fontFamily}`
          );
          assert.equal(
            btn.fontWeight,
            "600",
            `${route}: StarBorder CTA "${btn.text}" weight must be 600, got ${btn.fontWeight}`
          );
          assert.ok(
            btn.width > 0 && btn.height > 0,
            `${route}: StarBorder CTA "${btn.text}" must have non-zero bounds`
          );
        }
      });
    }

    await t.test("Homepage Hero primary vs secondary CTA", async () => {
      await page.goto(`${BASE_URL}/`, {
        waitUntil: "networkidle",
        timeout: 60000,
      });
      await page.waitForSelector('[data-testid="hero-primary-cta"].star-border .star-border__light', {
        timeout: 15000,
      });
      const homeCtas = await page.evaluate(() => ({
        primary: Boolean(
          document
            .querySelector('[data-testid="hero-primary-cta"]')
            ?.classList.contains("star-border")
        ),
        secondary: Boolean(
          document
            .querySelector('[data-testid="hero-secondary-cta"]')
            ?.classList.contains("star-border")
        ),
      }));
      assert.equal(
        homeCtas.primary,
        true,
        "Homepage hero primary CTA must use StarBorder"
      );
      assert.equal(
        homeCtas.secondary,
        false,
        "Homepage hero secondary CTA must not use StarBorder"
      );

      // Verify GSAP AnimatedContent reveals scroll sections cleanly
      await page.waitForFunction(() => {
        const el = document.querySelector('[data-testid="how-it-works-steps"]');
        return el && window.getComputedStyle(el).visibility === "visible";
      }, { timeout: 15000 });
      await page.evaluate(() => {
        const el = document.querySelector('[data-testid="how-it-works-steps"]');
        el?.scrollIntoView({ behavior: "instant", block: "center" });
      });
      await page.waitForFunction(() => {
        const el = document.querySelector('[data-testid="how-it-works-steps"]');
        return el?.children[0] && window.getComputedStyle(el.children[0]).opacity === "1";
      }, { timeout: 10000 });
      const howItWorksVisible = await page.evaluate(() => {
        const el = document.querySelector('[data-testid="how-it-works-steps"]');
        if (!el) return null;
        const s = window.getComputedStyle(el);
        const firstChildOpacity = el.children[0]
          ? window.getComputedStyle(el.children[0]).opacity
          : null;
        return {
          visibility: s.visibility,
          firstChildOpacity,
        };
      });
      assert.equal(howItWorksVisible?.visibility, "visible");
      assert.equal(howItWorksVisible?.firstChildOpacity, "1");
    });

    const fatalErrors = consoleErrors.filter(
      (err) =>
        !err.includes("favicon") &&
        !err.includes("ERR_CONNECTION_REFUSED") &&
        !err.startsWith("Warning: Extra attributes from the server:")
    );
    assert.equal(
      fatalErrors.length,
      0,
      `Expected zero console errors, saw: ${fatalErrors.join(" | ")}`
    );
  } finally {
    await context.close();
    await browser.close();
  }
});

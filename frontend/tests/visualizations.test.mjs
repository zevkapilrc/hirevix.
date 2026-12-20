import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import {
  HIREVIX_VIZ_PALETTE,
  clampScore,
  toPercentage,
  getScoreTier,
  computeArcGeometry,
  computeDonutSegments,
  computeSeriesMax,
} from "../src/components/visualizations/tokens.ts";

const ROOT = path.resolve(process.cwd());
const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

test("Visualization calculation helpers: score clamping, tiers, arc geometry, and donut math", () => {
  assert.equal(clampScore(145, 100), 100);
  assert.equal(clampScore(-12, 100), 0);
  assert.equal(clampScore(Number.NaN, 100), 0);
  assert.equal(toPercentage(75, 100), 75);
  assert.equal(toPercentage(3, 4), 75);

  assert.equal(getScoreTier(88).tier, "excellent");
  assert.equal(getScoreTier(88).color, HIREVIX_VIZ_PALETTE.primary);
  assert.equal(getScoreTier(68).tier, "good");
  assert.equal(getScoreTier(45).tier, "moderate");
  assert.equal(getScoreTier(25).tier, "critical");

  const fullArc = computeArcGeometry(100, 8, 50, 100, 1);
  assert.equal(fullArc.percentage, 50);
  assert.ok(Math.abs(fullArc.dashOffset - fullArc.arcLength / 2) < 0.001);

  const emptyDonut = computeDonutSegments(
    [
      { label: "Verified", value: 0 },
      { label: "Pending", value: 0 },
    ],
    276.46
  );
  assert.equal(emptyDonut.total, 0);
  assert.equal(emptyDonut.segments[0].percentage, 0);

  const validDonut = computeDonutSegments(
    [
      { label: "Free", value: 75 },
      { label: "Pro", value: 25 },
    ],
    200
  );
  assert.equal(validDonut.total, 100);
  assert.equal(validDonut.segments[0].percentage, 75);
  assert.equal(validDonut.segments[1].percentage, 25);
  assert.equal(validDonut.segments[0].dashLength, 150);
  assert.equal(validDonut.segments[1].dashLength, 50);

  assert.equal(computeSeriesMax([12, 48, 84], 1), 90);
  assert.equal(computeSeriesMax([], 1), 1);
});

test("Unified visualization design system exports and enforces reduced-motion & typography discipline", () => {
  const indexContent = fs.readFileSync(
    path.join(ROOT, "src/components/visualizations/index.ts"),
    "utf8"
  );
  const scoreSrc = fs.readFileSync(
    path.join(ROOT, "src/components/visualizations/ScoreIndicator.tsx"),
    "utf8"
  );
  const progressSrc = fs.readFileSync(
    path.join(ROOT, "src/components/visualizations/ProgressIndicator.tsx"),
    "utf8"
  );
  const cardSrc = fs.readFileSync(
    path.join(ROOT, "src/components/visualizations/VisualizationCard.tsx"),
    "utf8"
  );

  for (const symbol of [
    "VisualizationCard",
    "ChartHeader",
    "ChartLegend",
    "ChartTooltip",
    "EmptyChartState",
    "ChartLoadingState",
    "ScoreIndicator",
    "ProgressIndicator",
    "SegmentedProgress",
    "PremiumBarChart",
    "PremiumLineChart",
    "PremiumDonutChart",
    "PremiumRadarChart",
    "ComparisonVisualization",
    "InsightBreakdown",
  ]) {
    assert.ok(indexContent.includes(symbol), `Missing export in index.ts: ${symbol}`);
  }

  assert.ok(scoreSrc.includes("useReducedMotion"), "ScoreIndicator must respect prefers-reduced-motion");
  assert.ok(progressSrc.includes("useReducedMotion"), "ProgressIndicator must respect prefers-reduced-motion");
  assert.ok(scoreSrc.includes("type-dashboard-number"), "ScoreIndicator must use type-dashboard-number");
  assert.ok(cardSrc.includes("type-section-heading"), "ChartHeader must use type-section-heading");
  assert.ok(cardSrc.includes("type-tech-label"), "ChartHeader must use type-tech-label");
});

test("Migrated analytics & dashboard widgets eliminate fabricated trends and dark-card mismatches", () => {
  for (const relPath of [
    "src/components/workspace/Analytics/AnalyticsDashboard.tsx",
    "src/components/workspace/Analytics/CareerTimeline.tsx",
    "src/components/workspace/Analytics/GoalsTracker.tsx",
    "src/components/workspace/Analytics/AchievementsPanel.tsx",
    "src/components/workspace/JobCenter/JobAnalytics.tsx",
    "src/components/workspace/SalaryIntelligence/SalaryIntelligenceShell.tsx",
  ]) {
    const src = fs.readFileSync(path.join(ROOT, relPath), "utf8");
    assert.ok(!src.includes("#0A0A12"), `${relPath} still contains dark #0A0A12 card background`);
  }

  const analyticsSrc = fs.readFileSync(
    path.join(ROOT, "src/components/workspace/Analytics/AnalyticsDashboard.tsx"),
    "utf8"
  );
  assert.ok(!analyticsSrc.includes("Scan 1"), "AnalyticsDashboard must not fabricate Scan 1/2/3 points");
});

test("Playwright E2E: Platform visualizations render cleanly on Desktop (1440x900) and Mobile (390x844) with zero overflow or runtime errors", async () => {
  const routes = [
    "/",
    "/dashboard",
    "/dashboard/progress",
    "/analytics",
    "/resume/analyze",
    "/resume/builder",
    "/skill-gap",
    "/career",
    "/career/radar",
    "/jobs",
    "/job-match",
    "/interview/analytics",
    "/learning",
    "/salary",
    "/admin",
    "/admin/analytics",
    "/admin/finance/overview",
  ];

  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    for (const vp of [
      { name: "desktop", width: 1440, height: 900 },
      { name: "mobile", width: 390, height: 844 },
    ]) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      const pageErrors = [];
      page.on("pageerror", (err) => pageErrors.push(err.message));

      for (const route of routes) {
        const res = await page.goto(`${BASE_URL}${route}`, {
          waitUntil: "domcontentloaded",
          timeout: 60000,
        });
        assert.ok(
          res && res.status() < 400,
          `${vp.name} route ${route} returned status ${res?.status()}`
        );
        await page.waitForTimeout(300);

        const audit = await page.evaluate(() => {
          const overflow = document.documentElement.scrollWidth - window.innerWidth;
          const bodyFont = window.getComputedStyle(document.body).fontFamily;
          return { overflow, bodyFont };
        });

        assert.ok(
          audit.overflow <= 1,
          `${vp.name} route ${route} overflowed horizontally by ${audit.overflow}px`
        );
        assert.ok(
          audit.bodyFont.toLowerCase().includes("inter") ||
            audit.bodyFont.toLowerCase().includes("manrope"),
          `${vp.name} route ${route} missing Hirevix body typography (got ${audit.bodyFont})`
        );
      }

      assert.deepEqual(pageErrors, [], `${vp.name} had runtime page errors: ${pageErrors.join("; ")}`);
      await context.close();
    }
  } finally {
    await browser.close();
  }
});

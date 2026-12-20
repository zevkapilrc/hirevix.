import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const FRONTEND_DIR = process.cwd();

const EXPECTED_PUBLIC = ["Home", "Resume", "Templates", "Pricing", "About"];
const EXPECTED_AUTH = [
  "Home",
  "Resume",
  "Career",
  "Jobs",
  "Interview",
  "Templates",
  "Learning",
  "About",
];

function assertFontIncludes(actual, expected, label) {
  assert.ok(
    actual.toLowerCase().includes(expected.toLowerCase()),
    `${label}: expected fontFamily to include "${expected}", got "${actual}"`
  );
}

test("Navigation Config Invariants: authoritative public, auth, actions, and shell governance", () => {
  const navConfigPath = path.join(
    FRONTEND_DIR,
    "src/navigation/config/navigation.ts"
  );
  const src = fs.readFileSync(navConfigPath, "utf8");

  // Verify exact expected public and authenticated label arrays exist in authoritative config
  for (const label of EXPECTED_PUBLIC) {
    assert.ok(
      src.includes(`label: "${label}"`),
      `Authoritative config must define "${label}"`
    );
  }
  for (const label of EXPECTED_AUTH) {
    assert.ok(
      src.includes(`label: "${label}"`),
      `Authoritative config must define "${label}"`
    );
  }

  // Verify order inside EXPECTED_PUBLIC_NAV_ORDER and EXPECTED_AUTHENTICATED_NAV_ORDER
  const pubMatch = src.match(
    /EXPECTED_PUBLIC_NAV_ORDER\s*=\s*Object\.freeze\(\[([\s\S]*?)\]\s*as const\)/
  );
  assert.ok(pubMatch, "EXPECTED_PUBLIC_NAV_ORDER must be exported and frozen");
  const parsedPub = [...pubMatch[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(parsedPub, EXPECTED_PUBLIC);

  const authMatch = src.match(
    /EXPECTED_AUTHENTICATED_NAV_ORDER\s*=\s*Object\.freeze\(\[([\s\S]*?)\]\s*as const\)/
  );
  assert.ok(
    authMatch,
    "EXPECTED_AUTHENTICATED_NAV_ORDER must be exported and frozen"
  );
  const parsedAuth = [...authMatch[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(parsedAuth, EXPECTED_AUTH);

  // Verify HirevixAppShell no longer hardcodes isAuthenticated={true}
  const appShellSrc = fs.readFileSync(
    path.join(FRONTEND_DIR, "src/components/layout/HirevixAppShell.tsx"),
    "utf8"
  );
  assert.ok(
    !appShellSrc.includes("isAuthenticated={true}"),
    "HirevixAppShell must NEVER hardcode isAuthenticated={true}"
  );

  // Verify permanent governance text is present in AGENTS.md & HIREVIX_DESIGN_SYSTEM.md
  const agentsMd = fs.readFileSync(
    path.join(FRONTEND_DIR, "../AGENTS.md"),
    "utf8"
  );
  assert.ok(
    agentsMd.includes("HIREVIX NAVIGATION IS A LOCKED PRODUCT ARCHITECTURE."),
    "AGENTS.md must contain the locked navigation architecture policy"
  );

  const designSystemMd = fs.readFileSync(
    path.join(FRONTEND_DIR, "../docs/HIREVIX_DESIGN_SYSTEM.md"),
    "utf8"
  );
  assert.ok(
    designSystemMd.includes("#174C3C") &&
      designSystemMd.includes("Permanent Global Navigation Architecture") &&
      designSystemMd.includes("PUBLIC_NAVIGATION_ITEMS") === false &&
      EXPECTED_AUTH.every((label) => designSystemMd.includes(label)),
    "docs/HIREVIX_DESIGN_SYSTEM.md must document Deep Emerald #174C3C and locked navigation specs"
  );
});

test("Public Navigation (Desktop, Tablet, Mobile) & Auth Transition Regression", async () => {
  let browser;
  const consoleErrors = [];

  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });

    // ── 1. Desktop (1440x900) Public State across Marketing & Guest App Shell Routes ──
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    const publicRoutes = ["/", "/pricing", "/templates", "/resume/analyzer", "/about"];
    for (const route of publicRoutes) {
      const res = await page.goto(`${BASE_URL}${route}`, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      assert.equal(res?.status(), 200, `${route} should return 200`);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForSelector('[data-testid="marketing-navbar"]');

      const pubSnapshot = await page.evaluate(() => {
        const header = document.querySelector('[data-testid="marketing-navbar"]');
        const logo = document.querySelector('[data-testid="navbar-brand-logo"]');
        const desktopNav = document.querySelector('[data-testid="desktop-primary-nav"]');
        const links = Array.from(desktopNav?.querySelectorAll("a[data-testid^='nav-link-']") || []).map(
          (a) => {
            const s = window.getComputedStyle(a);
            const rect = a.getBoundingClientRect();
            return {
              text: a.textContent?.trim(),
              href: a.getAttribute("href"),
              fontFamily: s.fontFamily,
              fontWeight: s.fontWeight,
              height: rect.height,
              width: rect.width,
              right: rect.right,
            };
          }
        );

        const loginBtn = document.querySelector('[data-testid="nav-action-login"]');
        const getStartedBtn = document.querySelector('[data-testid="nav-action-get-started"]');
        const loginStyle = loginBtn ? window.getComputedStyle(loginBtn) : null;
        const startStyle = getStartedBtn ? window.getComputedStyle(getStartedBtn) : null;

        return {
          authState: header?.getAttribute("data-auth-state"),
          logoVisible: Boolean(logo && logo.getBoundingClientRect().width > 0),
          links,
          loginVisible: Boolean(loginBtn && loginBtn.getBoundingClientRect().width > 0),
          loginText: loginBtn?.textContent?.trim(),
          loginFont: loginStyle ? { f: loginStyle.fontFamily, w: loginStyle.fontWeight } : null,
          getStartedVisible: Boolean(getStartedBtn && getStartedBtn.getBoundingClientRect().width > 0),
          getStartedText: getStartedBtn?.textContent?.trim(),
          getStartedFont: startStyle ? { f: startStyle.fontFamily, w: startStyle.fontWeight } : null,
          bellCount: document.querySelectorAll('[data-testid="nav-notification-bell"]').length,
          profileCount: document.querySelectorAll('[data-testid="nav-profile-control"]').length,
          navDropdownTriggers: desktopNav
            ? desktopNav.querySelectorAll('[aria-haspopup="menu"], [role="menu"], svg').length
            : -1,
          viewportWidth: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
        };
      });

      assert.equal(pubSnapshot.authState, "public", `${route} must render public nav`);
      assert.equal(pubSnapshot.navDropdownTriggers, 0, `${route} desktop nav must have zero dropdowns or chevrons`);
      assert.equal(pubSnapshot.logoVisible, true, `${route} must display shared logo`);
      assert.deepEqual(
        pubSnapshot.links.map((l) => l.text),
        EXPECTED_PUBLIC,
        `${route} public nav order mismatch`
      );
      assert.deepEqual(
        pubSnapshot.links.map((l) => l.href),
        ["/", "/resume", "/templates", "/pricing", "/about"],
        `${route} public nav href mismatch`
      );
      assert.equal(pubSnapshot.loginVisible, true, `${route} Login must be visible`);
      assert.equal(pubSnapshot.loginText, "Login");
      assert.equal(pubSnapshot.getStartedVisible, true, `${route} Get Started must be visible`);
      assert.equal(pubSnapshot.getStartedText, "Get Started");
      assert.equal(pubSnapshot.bellCount, 0, `${route} Notifications must be hidden`);
      assert.equal(pubSnapshot.profileCount, 0, `${route} Profile must be hidden`);
      assert.ok(
        pubSnapshot.scrollWidth <= pubSnapshot.viewportWidth,
        `${route} desktop horizontal overflow detected`
      );

      for (const l of pubSnapshot.links) {
        assertFontIncludes(l.fontFamily, "Inter", `Public nav link "${l.text}"`);
        assert.equal(l.fontWeight, "500", `Public nav link "${l.text}" weight must be 500`);
      }
      assertFontIncludes(pubSnapshot.loginFont.f, "Inter", "Login button");
      assert.equal(pubSnapshot.loginFont.w, "600", "Login button weight must be 600");
      assertFontIncludes(pubSnapshot.getStartedFont.f, "Inter", "Get Started button");
      assert.equal(pubSnapshot.getStartedFont.w, "600", "Get Started button weight must be 600");
    }

    // ── 2. Immediate Client-Side Login -> Authenticated Transition (No Page Reload) ──
    await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForFunction(() => Boolean(window.__useAuthStore), { timeout: 15000 });
    await page.evaluate(() => {
      window.__useAuthStore.getState().setAuth(
        {
          id: "nav-test-uid-123",
          email: "alex.mercer@hirevix.dev",
          name: "Alex Mercer",
          role: "user",
          tier: "pro",
        },
        "test-jwt-token"
      );
    });
    await page.waitForSelector('[data-testid="marketing-navbar"][data-auth-state="authenticated"]');

    const authSnapshot = await page.evaluate(() => {
      const desktopNav = document.querySelector('[data-testid="desktop-primary-nav"]');
      const links = Array.from(desktopNav?.querySelectorAll("a[data-testid^='nav-link-']") || []).map(
        (a) => {
          const s = window.getComputedStyle(a);
          const rect = a.getBoundingClientRect();
          return {
            text: a.textContent?.trim(),
            href: a.getAttribute("href"),
            fontFamily: s.fontFamily,
            fontWeight: s.fontWeight,
            top: rect.top,
            height: rect.height,
            right: rect.right,
          };
        }
      );

      return {
        links,
        logoVisible: Boolean(document.querySelector('[data-testid="navbar-brand-logo"]')),
        bellVisible: Boolean(
          document.querySelector('[data-testid="nav-notification-bell"]')?.getBoundingClientRect().width
        ),
        profileVisible: Boolean(
          document.querySelector('[data-testid="nav-profile-control"]')?.getBoundingClientRect().width
        ),
        loginCount: document.querySelectorAll('[data-testid="nav-action-login"]').length,
        getStartedCount: document.querySelectorAll('[data-testid="nav-action-get-started"]').length,
        navDropdownTriggers: desktopNav
          ? desktopNav.querySelectorAll('[aria-haspopup="menu"], [role="menu"], svg').length
          : -1,
      };
    });

    assert.equal(authSnapshot.logoVisible, true);
    assert.equal(authSnapshot.navDropdownTriggers, 0, "Authenticated desktop nav must have zero dropdowns or chevrons");
    assert.deepEqual(
      authSnapshot.links.map((l) => l.text),
      EXPECTED_AUTH,
      "Authenticated nav order must be Home, Resume, Career, Jobs, Interview, Templates, Learning, About"
    );
    assert.deepEqual(
      authSnapshot.links.map((l) => l.href),
      [
        "/dashboard",
        "/resume",
        "/career",
        "/jobs",
        "/interview",
        "/templates",
        "/learning",
        "/about",
      ]
    );
    assert.equal(authSnapshot.bellVisible, true, "Notifications bell must appear after login");
    assert.equal(authSnapshot.profileVisible, true, "Profile control must appear after login");
    assert.equal(authSnapshot.loginCount, 0, "Login must be hidden after login");
    assert.equal(authSnapshot.getStartedCount, 0, "Get Started must be hidden after login");

    // Verify no line wrapping on desktop (all items aligned on same vertical row)
    const tops = authSnapshot.links.map((l) => Math.round(l.top));
    assert.ok(Math.max(...tops) - Math.min(...tops) <= 2, "Desktop nav items must sit on a single row");
    for (const l of authSnapshot.links) {
      assertFontIncludes(l.fontFamily, "Inter", `Auth nav link "${l.text}"`);
      assert.equal(l.fontWeight, "500", `Auth nav link "${l.text}" weight must be 500`);
    }

    // ── 3. Tablet (1024x768) Check: 8 Auth Items Single-Row No Overlap ──
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.waitForTimeout(200);
    const tablet1024 = await page.evaluate(() => {
      const desktopNav = document.querySelector('[data-testid="desktop-primary-nav"]');
      const authControls = document.querySelector('[data-testid="auth-nav-controls"]');
      const logo = document.querySelector('[data-testid="navbar-brand-logo"]');
      const navRect = desktopNav?.getBoundingClientRect();
      const ctrlRect = authControls?.getBoundingClientRect();
      const logoRect = logo?.getBoundingClientRect();
      const links = Array.from(desktopNav?.querySelectorAll("a[data-testid^='nav-link-']") || []);
      const tops = links.map((a) => Math.round(a.getBoundingClientRect().top));
      return {
        overlapLogo: logoRect && navRect ? logoRect.right > navRect.left + 1 : true,
        overlapCtrl: navRect && ctrlRect ? navRect.right > ctrlRect.left + 1 : true,
        maxTopDiff: Math.max(...tops) - Math.min(...tops),
        overflow: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    assert.equal(tablet1024.overlapLogo, false, "1024px tablet logo must not overlap nav");
    assert.equal(tablet1024.overlapCtrl, false, "1024px tablet nav must not overlap right controls");
    assert.ok(tablet1024.maxTopDiff <= 2, "1024px tablet nav must not wrap");
    assert.equal(tablet1024.overflow, false, "1024px tablet must not overflow horizontally");

    // ── 4. Mobile (390x844) Bottom Dock Profile + Top-Right 3-Line Categorized More Sheet ──
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    const dockProfileVisible = await page.locator('[data-testid="mobile-dock-profile-btn"]').isVisible();
    assert.equal(dockProfileVisible, true, "Mobile bottom dock must show Profile button");

    await page.click('[data-testid="mobile-nav-menu-btn"]');
    await page.waitForSelector('[data-testid="mobile-more-sheet"]');

    const mobileAuth = await page.evaluate(() => {
      const list = document.querySelector('[data-testid="mobile-more-nav-list"]');
      const items = Array.from(list?.querySelectorAll("a[data-testid^='mobile-more-link-']") || []).map(
        (a) => a.querySelector("span.type-nav")?.textContent?.trim()
      );
      return {
        items,
        hasProfileCard: Boolean(document.querySelector('[data-testid="mobile-auth-profile-card"]')),
        hasNotificationsBtn: Boolean(
          document.querySelector('[data-testid="mobile-nav-notifications-btn"]')
        ),
        hasPublicActions: Boolean(
          document.querySelector('[data-testid="mobile-public-nav-actions"]')
        ),
      };
    });
    assert.deepEqual(mobileAuth.items, EXPECTED_AUTH, "Mobile auth sheet order mismatch");
    assert.equal(mobileAuth.hasProfileCard, true, "Mobile auth sheet must display profile");
    assert.equal(mobileAuth.hasNotificationsBtn, true, "Mobile auth sheet must display notifications");
    assert.equal(mobileAuth.hasPublicActions, false, "Mobile auth sheet must hide Login/Get Started");

    // Navigate via mobile More sheet & ensure sheet closes automatically
    await page.click('[data-testid="mobile-more-link-templates"]');
    await page.waitForURL("**/templates");
    await page.waitForTimeout(250);
    const sheetAfterNav = await page.locator('[data-testid="mobile-more-sheet"]').count();
    assert.equal(sheetAfterNav, 0, "Mobile More sheet must close after navigation");

    // ── 5. Immediate Logout Transition -> Back to Public State (No Page Reload) ──
    await page.evaluate(() => {
      window.__useAuthStore.getState().clearAuth();
    });
    await page.waitForSelector('[data-testid="marketing-navbar"][data-auth-state="public"]');

    // Check Mobile Public More Sheet Order via Top-Right 3-Line Menu
    await page.click('[data-testid="mobile-nav-menu-btn"]');
    await page.waitForSelector('[data-testid="mobile-more-sheet"]');
    const mobilePublic = await page.evaluate(() => {
      const list = document.querySelector('[data-testid="mobile-more-nav-list"]');
      const items = Array.from(list?.querySelectorAll("a[data-testid^='mobile-more-link-']") || []).map(
        (a) => a.querySelector("span.type-nav")?.textContent?.trim()
      );
      return {
        items,
        hasPublicActions: Boolean(
          document.querySelector('[data-testid="mobile-public-nav-actions"]')
        ),
        hasProfileCard: Boolean(document.querySelector('[data-testid="mobile-auth-profile-card"]')),
      };
    });
    assert.deepEqual(mobilePublic.items, EXPECTED_PUBLIC, "Mobile public sheet order mismatch");
    assert.equal(mobilePublic.hasPublicActions, true, "Mobile public sheet must show Login & Get Started");
    assert.equal(mobilePublic.hasProfileCard, false, "Mobile public sheet must hide profile");

    // Verify no unexpected runtime console errors during navigation checks
    const fatalErrors = consoleErrors.filter(
      (err) =>
        !err.includes("favicon") &&
        !err.includes("ERR_CONNECTION_REFUSED") &&
        !err.startsWith("Warning: Extra attributes from the server:")
    );
    assert.equal(
      fatalErrors.length,
      0,
      `Expected zero fatal console errors, saw: ${fatalErrors.join(" | ")}`
    );

    await context.close();
  } finally {
    if (browser) await browser.close();
  }
});

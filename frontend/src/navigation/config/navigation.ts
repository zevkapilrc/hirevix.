/**
 * HIREVIX LOCKED GLOBAL NAVIGATION CONFIGURATION
 * ---------------------------------------------------------------------------
 * This file is the single source of truth for Hirevix's primary navigation
 * architecture across both public (pre-login) and authenticated (post-login)
 * states.
 *
 * GOVERNANCE POLICY:
 * - Public navigation order:        Home, Resume, Templates, Pricing, About
 * - Public right-side actions:      Login, Get Started
 * - Authenticated navigation order: Home, Resume, Career, Jobs, Interview, Templates, Learning, About
 * - Authenticated right controls:   Notifications, Profile
 *
 * Do NOT change, remove, rename, reorder, or add primary navigation items
 * without explicit user approval.
 */

export type NavigationState = "public" | "authenticated";

export interface LockedNavigationItem {
  readonly id:
    | "home"
    | "resume"
    | "career"
    | "jobs"
    | "interview"
    | "templates"
    | "learning"
    | "pricing"
    | "about";
  readonly label: string;
  readonly href: string;
  readonly activePaths: readonly string[];
  readonly align?: "left" | "center" | "right";
}

export interface LockedNavigationAction {
  readonly id: "login" | "get-started";
  readonly label: string;
  readonly href: string;
  readonly variant: "secondary" | "primary";
}

export interface NavigationVisibilityState {
  readonly state: NavigationState;
  readonly showLogo: true;
  readonly showHome: true;
  readonly showResume: true;
  readonly showTemplates: true;
  readonly showPricing: boolean;
  readonly showAbout: true;
  readonly showCareer: boolean;
  readonly showJobs: boolean;
  readonly showInterview: boolean;
  readonly showLearning: boolean;
  readonly showLogin: boolean;
  readonly showGetStarted: boolean;
  readonly showNotifications: boolean;
  readonly showProfile: boolean;
}

function freezeItem<T extends LockedNavigationItem>(item: T): T {
  Object.freeze(item.activePaths);
  return Object.freeze(item);
}

/**
 * Expected exact label sequences used by both runtime configuration validation
 * and automated regression tests.
 */
export const EXPECTED_PUBLIC_NAV_ORDER = Object.freeze([
  "Home",
  "Resume",
  "Templates",
  "Pricing",
  "About",
] as const);

export const EXPECTED_AUTHENTICATED_NAV_ORDER = Object.freeze([
  "Home",
  "Resume",
  "Career",
  "Jobs",
  "Interview",
  "Templates",
  "Learning",
  "About",
] as const);

/**
 * 1. PUBLIC NAVIGATION — BEFORE LOGIN
 * Order: Home -> Resume -> Templates -> Pricing -> About
 */
export const PUBLIC_NAVIGATION_ITEMS: readonly LockedNavigationItem[] =
  Object.freeze([
    freezeItem({
      id: "home",
      label: "Home",
      href: "/",
      activePaths: ["/", "/home", "/dashboard"],
      align: "left",
    }),
    freezeItem({
      id: "resume",
      label: "Resume",
      href: "/resume",
      activePaths: ["/resume", "/resume-ai"],
      align: "left",
    }),
    freezeItem({
      id: "templates",
      label: "Templates",
      href: "/templates",
      activePaths: ["/templates"],
      align: "center",
    }),
    freezeItem({
      id: "pricing",
      label: "Pricing",
      href: "/pricing",
      activePaths: ["/pricing"],
      align: "center",
    }),
    freezeItem({
      id: "about",
      label: "About",
      href: "/about",
      activePaths: ["/about", "/contact"],
      align: "right",
    }),
  ]);

/**
 * Public right-side actions: Login, Get Started
 */
export const PUBLIC_NAVIGATION_ACTIONS: readonly LockedNavigationAction[] =
  Object.freeze([
    Object.freeze({
      id: "login",
      label: "Login",
      href: "/login",
      variant: "secondary",
    }),
    Object.freeze({
      id: "get-started",
      label: "Get Started",
      href: "/signup",
      variant: "primary",
    }),
  ]);

/**
 * 2. AUTHENTICATED NAVIGATION — AFTER LOGIN
 * Order: Home -> Resume -> Career -> Jobs -> Interview -> Templates -> Learning -> About
 */
export const AUTHENTICATED_NAVIGATION_ITEMS: readonly LockedNavigationItem[] =
  Object.freeze([
    freezeItem({
      id: "home",
      label: "Home",
      href: "/dashboard",
      activePaths: ["/", "/dashboard", "/home"],
      align: "left",
    }),
    freezeItem({
      id: "resume",
      label: "Resume",
      href: "/resume",
      activePaths: ["/resume", "/resume-ai"],
      align: "left",
    }),
    freezeItem({
      id: "career",
      label: "Career",
      href: "/career",
      activePaths: [
        "/career",
        "/career-path",
        "/career-dna",
        "/career-insights",
        "/career-radar",
        "/skill-gap",
        "/portfolio",
      ],
      align: "center",
    }),
    freezeItem({
      id: "jobs",
      label: "Jobs",
      href: "/jobs",
      activePaths: [
        "/jobs",
        "/saved-jobs",
        "/application-tracker",
        "/job-match",
        "/job-tailoring",
      ],
      align: "center",
    }),
    freezeItem({
      id: "interview",
      label: "Interview",
      href: "/interview",
      activePaths: ["/interview"],
      align: "center",
    }),
    freezeItem({
      id: "templates",
      label: "Templates",
      href: "/templates",
      activePaths: ["/templates"],
      align: "center",
    }),
    freezeItem({
      id: "learning",
      label: "Learning",
      href: "/learning",
      activePaths: ["/learning", "/learning-hub", "/learning-roadmap"],
      align: "right",
    }),
    freezeItem({
      id: "about",
      label: "About",
      href: "/about",
      activePaths: ["/about", "/contact"],
      align: "right",
    }),
  ]);

/**
 * Authoritative Navigation Comparison Visibility Matrix
 */
export const NAVIGATION_VISIBILITY_MATRIX: Readonly<
  Record<NavigationState, NavigationVisibilityState>
> = Object.freeze({
  public: Object.freeze({
    state: "public",
    showLogo: true,
    showHome: true,
    showResume: true,
    showTemplates: true,
    showPricing: true,
    showAbout: true,
    showCareer: false,
    showJobs: false,
    showInterview: false,
    showLearning: false,
    showLogin: true,
    showGetStarted: true,
    showNotifications: false,
    showProfile: false,
  }),
  authenticated: Object.freeze({
    state: "authenticated",
    showLogo: true,
    showHome: true,
    showResume: true,
    showTemplates: true,
    showPricing: false,
    showAbout: true,
    showCareer: true,
    showJobs: true,
    showInterview: true,
    showLearning: true,
    showLogin: false,
    showGetStarted: false,
    showNotifications: true,
    showProfile: true,
  }),
});

/**
 * Select the locked primary navigation items for the current auth state.
 */
export function getPrimaryNavigationItems(
  isAuthenticated: boolean
): readonly LockedNavigationItem[] {
  return isAuthenticated
    ? AUTHENTICATED_NAVIGATION_ITEMS
    : PUBLIC_NAVIGATION_ITEMS;
}

/**
 * Select the visibility controls for the current auth state.
 */
export function getNavigationVisibility(
  isAuthenticated: boolean
): NavigationVisibilityState {
  return isAuthenticated
    ? NAVIGATION_VISIBILITY_MATRIX.authenticated
    : NAVIGATION_VISIBILITY_MATRIX.public;
}

/**
 * Determine whether a primary navigation item matches the active route.
 */
export function isNavigationItemActive(
  item: Pick<LockedNavigationItem, "id" | "href" | "activePaths">,
  pathname: string
): boolean {
  const normalized = (pathname || "/").split("?")[0];
  if (item.id === "home") {
    return (
      normalized === "/" ||
      normalized === "/dashboard" ||
      normalized === "/home"
    );
  }
  return item.activePaths.some(
    (prefix) =>
      prefix !== "/" &&
      (normalized === prefix || normalized.startsWith(`${prefix}/`))
  );
}

/**
 * Validates the locked Hirevix navigation configuration invariants.
 * Throws loudly if labels, order, or visibility rules diverge from policy.
 */
export function validateNavigationConfig(): {
  valid: true;
  publicLabels: readonly string[];
  authenticatedLabels: readonly string[];
} {
  const publicLabels = PUBLIC_NAVIGATION_ITEMS.map((item) => item.label);
  const authenticatedLabels = AUTHENTICATED_NAVIGATION_ITEMS.map(
    (item) => item.label
  );

  if (publicLabels.length !== EXPECTED_PUBLIC_NAV_ORDER.length) {
    throw new Error(
      `Invalid public navigation item count: expected ${EXPECTED_PUBLIC_NAV_ORDER.length}, got ${publicLabels.length}`
    );
  }

  for (let i = 0; i < EXPECTED_PUBLIC_NAV_ORDER.length; i++) {
    if (publicLabels[i] !== EXPECTED_PUBLIC_NAV_ORDER[i]) {
      throw new Error(
        `Public navigation order mismatch at index ${i}: expected "${EXPECTED_PUBLIC_NAV_ORDER[i]}", got "${publicLabels[i]}"`
      );
    }
  }

  if (authenticatedLabels.length !== EXPECTED_AUTHENTICATED_NAV_ORDER.length) {
    throw new Error(
      `Invalid authenticated navigation item count: expected ${EXPECTED_AUTHENTICATED_NAV_ORDER.length}, got ${authenticatedLabels.length}`
    );
  }

  for (let i = 0; i < EXPECTED_AUTHENTICATED_NAV_ORDER.length; i++) {
    if (authenticatedLabels[i] !== EXPECTED_AUTHENTICATED_NAV_ORDER[i]) {
      throw new Error(
        `Authenticated navigation order mismatch at index ${i}: expected "${EXPECTED_AUTHENTICATED_NAV_ORDER[i]}", got "${authenticatedLabels[i]}"`
      );
    }
  }

  const forbiddenInPublic = new Set(["Career", "Jobs", "Interview", "Learning"]);
  for (const label of publicLabels) {
    if (forbiddenInPublic.has(label)) {
      throw new Error(`Authenticated-only item "${label}" leaked into public navigation`);
    }
  }

  if (authenticatedLabels.includes("Pricing")) {
    throw new Error(`"Pricing" must be hidden from authenticated primary navigation`);
  }

  const actionLabels = PUBLIC_NAVIGATION_ACTIONS.map((a) => a.label);
  if (actionLabels[0] !== "Login" || actionLabels[1] !== "Get Started") {
    throw new Error(`Public navigation actions must be ["Login", "Get Started"]`);
  }

  const pubVis = NAVIGATION_VISIBILITY_MATRIX.public;
  if (
    !pubVis.showLogo ||
    !pubVis.showPricing ||
    !pubVis.showLogin ||
    !pubVis.showGetStarted ||
    pubVis.showCareer ||
    pubVis.showJobs ||
    pubVis.showInterview ||
    pubVis.showLearning ||
    pubVis.showNotifications ||
    pubVis.showProfile
  ) {
    throw new Error("Public visibility matrix violates locked navigation policy");
  }

  const authVis = NAVIGATION_VISIBILITY_MATRIX.authenticated;
  if (
    !authVis.showLogo ||
    authVis.showPricing ||
    authVis.showLogin ||
    authVis.showGetStarted ||
    !authVis.showCareer ||
    !authVis.showJobs ||
    !authVis.showInterview ||
    !authVis.showLearning ||
    !authVis.showNotifications ||
    !authVis.showProfile
  ) {
    throw new Error(
      "Authenticated visibility matrix violates locked navigation policy"
    );
  }

  return {
    valid: true,
    publicLabels,
    authenticatedLabels,
  };
}

validateNavigationConfig();

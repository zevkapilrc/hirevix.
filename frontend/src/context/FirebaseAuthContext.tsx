"use client";
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  GithubAuthProvider,
  OAuthProvider,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
  AuthError,
} from "firebase/auth";
import { auth } from "@/src/lib/firebase";
import { useRouter } from "next/navigation";
import { getPostLoginRedirect, validateRedirectUrl } from "@/src/lib/auth/redirectHelper";
import { purgeClientSessionData } from "@/src/lib/auth/sessionCleanup";
import { masterProfileClient } from "@/src/lib/profile/masterProfileClient";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import adminService from "@/src/lib/services/adminService";
import { triggerWelcomeToast } from "@/src/components/auth/WelcomeToast";

interface FirebaseAuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithMicrosoft: () => Promise<void>;
  signInWithGithub: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, name?: string) => Promise<void>;
  sendPhoneOTP: (phoneNumber: string, containerId: string) => Promise<ConfirmationResult | null>;
  confirmPhoneOTP: (confirmationResult: ConfirmationResult, code: string) => Promise<void>;
  sendResetEmail: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  logout: () => Promise<void>;
  authError: string;
  clearError: () => void;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextType | null>(null);

const REDIRECT_KEY = "hv_redirect_after_login";
const LAST_ACTIVITY_KEY = "hv_last_activity_at";
const IDLE_HOME_REDIRECT_MS = 4 * 60 * 60 * 1000; // 4 hours inactivity -> return to Home (/)
const INACTIVE_LOGOUT_MS = 7 * 24 * 60 * 60 * 1000; // 7 days inactivity -> full logout

function getFirebaseErrorMessage(error: AuthError): string {
  switch (error.code) {
    case "auth/user-not-found": return "No account found with this email.";
    case "auth/wrong-password": return "Incorrect password. Please try again.";
    case "auth/invalid-email": return "Please enter a valid email address.";
    case "auth/email-already-in-use": return "This email is already registered. Sign in instead.";
    case "auth/weak-password": return "Password must be at least 6 characters.";
    case "auth/popup-closed-by-user": return "Sign-in cancelled.";
    case "auth/unauthorized-domain": return "This domain is not authorized for Firebase sign-in.";
    case "auth/network-request-failed": return "Network error. Check your connection.";
    case "auth/too-many-requests": return "Too many attempts. Please try again later.";
    case "auth/invalid-credential":
      return "Invalid email or password. If your account uses Google Sign-In, click Continue with Google instead.";
    default: return error.message || "Authentication failed. Please try again.";
  }
}

export function FirebaseAuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");
  const previousUidRef = React.useRef<string | null>(null);
  const googleSignInPendingRef = React.useRef(false);
  const redirectHandledRef = React.useRef(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (previousUidRef.current && (!firebaseUser || firebaseUser.uid !== previousUidRef.current)) {
        // Account switched or logged out - purge private client stores & caches
        purgeClientSessionData();
      }
      previousUidRef.current = firebaseUser?.uid || null;
      setUser(firebaseUser);
      setLoading(false);

      // Synchronize edge session cookie for Edge Middleware authorization (BLK-03)
      if (typeof window !== "undefined") {
        if (firebaseUser) {
          try {
            const token = await firebaseUser.getIdToken();
            const isSecure = window.location.protocol === "https:" ? "; Secure" : "";
            document.cookie = `hirevix_session=${token}; path=/; max-age=86400; SameSite=Lax${isSecure}`;
            void useCareerProfileStore.getState().syncFromMasterBackend(token);
          } catch {
            document.cookie = "hirevix_session=1; path=/; max-age=86400; SameSite=Lax";
          }
        } else {
          document.cookie = "hirevix_session=; path=/; max-age=0; SameSite=Lax";
        }
      }
    });
    return () => unsub();
  }, []);

  const redirectAfterLogin = useCallback(async (customDest?: string, isNewSignup: boolean = false) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(LAST_ACTIVITY_KEY, String(Date.now()));
      } catch {
        // Ignore storage errors
      }
      const urlParams = new URLSearchParams(window.location.search);
      const queryRedirect = urlParams.get("redirect") || urlParams.get("from");
      const stored = sessionStorage.getItem(REDIRECT_KEY) || sessionStorage.getItem("hv_auth_redirect");
      sessionStorage.removeItem(REDIRECT_KEY);
      sessionStorage.removeItem("hv_auth_redirect");

      // Server-side admin authorization check (NO hardcoded email allowlist in browser).
      // If the authenticated Firebase user (Google, Email/Password, or Magic Link) belongs to an
      // authorized active admin, backend verifies the RS256 ID token and issues a secure admin session.
      if (!isNewSignup && auth.currentUser) {
        try {
          const idToken = await auth.currentUser.getIdToken();
          if (idToken) {
            const admRes = await adminService.loginWithGoogle(idToken);
            if (admRes?.access_token && admRes?.redirect_url) {
              router.push(admRes.redirect_url);
              return;
            }
          }
        } catch {
          // 401/403 from backend simply means this account is a normal user — continue below.
        }
      }

      // Guard: never allow a normal user login redirect to enter /admin routes
      const safeCustom = validateRedirectUrl(customDest);
      const validatedCustom = safeCustom && !safeCustom.startsWith("/admin") ? safeCustom : null;
      if (validatedCustom) {
        triggerWelcomeToast(auth.currentUser?.displayName || auth.currentUser?.email?.split("@")[0]);
        router.push(validatedCustom);
        return;
      }

      const rawExplicit =
        validateRedirectUrl(queryRedirect) || validateRedirectUrl(stored);
      const validatedExplicit = rawExplicit && !rawExplicit.startsWith("/admin") ? rawExplicit : null;

      try {
        const token = await auth.currentUser?.getIdToken();
        if (token) {
          void useCareerProfileStore.getState().syncFromMasterBackend(token);
          if (isNewSignup) {
            const onboarding = await masterProfileClient.getOnboardingStatus(token);
            if (!onboarding.is_completed) {
              triggerWelcomeToast(auth.currentUser?.displayName || auth.currentUser?.email?.split("@")[0]);
              router.push("/onboarding");
              return;
            }
          }
          // Normal user login always lands on Home (/) unless returning to a valid non-admin route
          triggerWelcomeToast(auth.currentUser?.displayName || auth.currentUser?.email?.split("@")[0]);
          router.push(validatedExplicit || "/");
          return;
        }
      } catch (err) {
        console.warn("[Auth] Profile sync notice on login:", err);
      }

      triggerWelcomeToast(auth.currentUser?.displayName || auth.currentUser?.email?.split("@")[0]);
      router.push(validatedExplicit || "/");
    } else {
      router.push(validateRedirectUrl(customDest) || "/");
    }
  }, [router]);

  useEffect(() => {
    if (redirectHandledRef.current) return;
    redirectHandledRef.current = true;
    getRedirectResult(auth)
      .then(async (result) => {
        if (result?.user) {
          await redirectAfterLogin();
        }
      })
      .catch((err) => {
        const code = (err as AuthError)?.code;
        if (code && code !== "auth/no-auth-event") {
          setAuthError(getFirebaseErrorMessage(err as AuthError));
        }
      });
  }, [redirectAfterLogin]);

  const signInWithGoogle = useCallback(async () => {
    if (googleSignInPendingRef.current) return;
    googleSignInPendingRef.current = true;
    setAuthError("");
    try {
      const provider = new GoogleAuthProvider();
      provider.addScope("email");
      provider.addScope("profile");
      await signInWithPopup(auth, provider);
      await redirectAfterLogin();
    } catch (err) {
      const authErr = err as AuthError;
      if (authErr?.code === "auth/popup-blocked") {
        try {
          const provider = new GoogleAuthProvider();
          provider.addScope("email");
          provider.addScope("profile");
          await signInWithRedirect(auth, provider);
          return;
        } catch (redirectErr) {
          setAuthError(getFirebaseErrorMessage(redirectErr as AuthError));
          return;
        }
      }
      setAuthError(getFirebaseErrorMessage(authErr));
    } finally {
      googleSignInPendingRef.current = false;
    }
  }, [redirectAfterLogin]);

  const signInWithMicrosoft = useCallback(async () => {
    setAuthError("");
    try {
      const provider = new OAuthProvider("microsoft.com");
      provider.addScope("User.Read");
      await signInWithPopup(auth, provider);
      await redirectAfterLogin();
    } catch (err) {
      setAuthError(getFirebaseErrorMessage(err as AuthError));
    }
  }, [redirectAfterLogin]);

  const signInWithGithub = useCallback(async () => {
    setAuthError("");
    try {
      const provider = new GithubAuthProvider();
      provider.addScope("read:user");
      await signInWithPopup(auth, provider);
      await redirectAfterLogin();
    } catch (err) {
      setAuthError(getFirebaseErrorMessage(err as AuthError));
    }
  }, [redirectAfterLogin]);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    setAuthError("");
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      await redirectAfterLogin();
    } catch (err) {
      setAuthError(getFirebaseErrorMessage(err as AuthError));
    }
  }, [redirectAfterLogin]);

  const signUpWithEmail = useCallback(async (email: string, password: string, name?: string) => {
    setAuthError("");
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      if (name && userCred.user) {
        try {
          const { updateProfile } = await import("firebase/auth");
          await updateProfile(userCred.user, { displayName: name });
        } catch (nameErr) {
          console.warn("Could not update displayName:", nameErr);
        }
      }
      // Trigger branded idempotent Resend welcome email in background
      try {
        const token = await userCred.user.getIdToken();
        const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
        void fetch(`${backendUrl}/api/v1/email/auth/welcome`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        }).catch(() => {});
      } catch {
        // Non-blocking
      }
      await redirectAfterLogin(undefined, true);
    } catch (err) {
      const msg = getFirebaseErrorMessage(err as AuthError);
      setAuthError(msg);
      throw new Error(msg);
    }
  }, [redirectAfterLogin]);

  const sendPhoneOTP = useCallback(async (phoneNumber: string, containerId: string) => {
    setAuthError("");
    try {
      const verifier = new RecaptchaVerifier(auth, containerId, {
        size: "invisible",
      });
      const result = await signInWithPhoneNumber(auth, phoneNumber, verifier);
      return result;
    } catch (err) {
      setAuthError(getFirebaseErrorMessage(err as AuthError));
      return null;
    }
  }, []);

  const confirmPhoneOTP = useCallback(async (confirmationResult: ConfirmationResult, code: string) => {
    setAuthError("");
    try {
      await confirmationResult.confirm(code);
      await redirectAfterLogin();
    } catch (err) {
      setAuthError(getFirebaseErrorMessage(err as AuthError));
    }
  }, [redirectAfterLogin]);

  const sendResetEmail = useCallback(async (email: string) => {
    setAuthError("");
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (err) {
      setAuthError(getFirebaseErrorMessage(err as AuthError));
    }
  }, []);

  const signOut = useCallback(async () => {
    try {
      purgeClientSessionData();
    } catch (e) {
      console.warn("[SignOut] Cache purge notice:", e);
    }
    if (typeof window !== "undefined") {
      document.cookie = "hirevix_session=; path=/; max-age=0; SameSite=Lax";
      document.cookie = "hv_admin_jwt=; path=/; max-age=0; SameSite=Lax";
    }
    await firebaseSignOut(auth);
    router.push("/");
  }, [router]);

  // Idle & multi-day inactivity policy:
  // - 4+ hours inactive -> redirect back to Home (/)
  // - 7+ days inactive -> full automatic logout
  useEffect(() => {
    if (typeof window === "undefined" || !user) return;

    let lastRecordedMs = 0;

    const evaluateInactivity = (): boolean => {
      try {
        const now = Date.now();
        const raw = localStorage.getItem(LAST_ACTIVITY_KEY);
        if (!raw) {
          localStorage.setItem(LAST_ACTIVITY_KEY, String(now));
          lastRecordedMs = now;
          return true;
        }
        const lastAt = Number(raw);
        if (!Number.isFinite(lastAt) || lastAt <= 0) {
          localStorage.setItem(LAST_ACTIVITY_KEY, String(now));
          lastRecordedMs = now;
          return true;
        }
        const elapsed = now - lastAt;
        if (elapsed >= INACTIVE_LOGOUT_MS) {
          void signOut();
          return false;
        }
        if (elapsed >= IDLE_HOME_REDIRECT_MS) {
          localStorage.setItem(LAST_ACTIVITY_KEY, String(now));
          lastRecordedMs = now;
          const path = window.location.pathname;
          let hasActivePayment = false;
          try {
            hasActivePayment = Boolean(
              localStorage.getItem("hirevix_active_payment_order") ||
                sessionStorage.getItem("hirevix_active_payment_order")
            );
          } catch {
            hasActivePayment = false;
          }
          if (
            !hasActivePayment &&
            path !== "/" &&
            !path.startsWith("/admin") &&
            path !== "/login" &&
            path !== "/signin" &&
            path !== "/signup"
          ) {
            router.replace("/");
          }
          return true;
        }
      } catch {
        // Ignore storage errors
      }
      return true;
    };

    const recordActivity = () => {
      const now = Date.now();
      if (now - lastRecordedMs < 60_000) return;
      try {
        const raw = localStorage.getItem(LAST_ACTIVITY_KEY);
        if (raw) {
          const elapsed = now - Number(raw);
          if (elapsed >= IDLE_HOME_REDIRECT_MS) {
            evaluateInactivity();
            return;
          }
        }
        localStorage.setItem(LAST_ACTIVITY_KEY, String(now));
        lastRecordedMs = now;
      } catch {
        // Ignore storage errors
      }
    };

    evaluateInactivity();

    const onVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        evaluateInactivity();
      }
    };

    const activityEvents: Array<keyof WindowEventMap> = [
      "pointerdown",
      "keydown",
      "touchstart",
      "scroll",
    ];
    activityEvents.forEach((ev) =>
      window.addEventListener(ev, recordActivity, { passive: true })
    );
    window.addEventListener("focus", onVisibilityOrFocus);
    document.addEventListener("visibilitychange", onVisibilityOrFocus);

    const intervalId = window.setInterval(() => {
      evaluateInactivity();
    }, 5 * 60 * 1000);

    return () => {
      activityEvents.forEach((ev) =>
        window.removeEventListener(ev, recordActivity)
      );
      window.removeEventListener("focus", onVisibilityOrFocus);
      document.removeEventListener("visibilitychange", onVisibilityOrFocus);
      window.clearInterval(intervalId);
    };
  }, [user, router, signOut]);

  const clearError = useCallback(() => setAuthError(""), []);

  return (
    <FirebaseAuthContext.Provider
      value={{
        user,
        loading,
        signInWithGoogle,
        signInWithMicrosoft,
        signInWithGithub,
        signInWithEmail,
        signUpWithEmail,
        sendPhoneOTP,
        confirmPhoneOTP,
        sendResetEmail,
        signOut,
        logout: signOut,
        authError,
        clearError,
      }}
    >
      {children}
    </FirebaseAuthContext.Provider>
  );
}

export function useFirebaseAuth() {
  const ctx = useContext(FirebaseAuthContext);
  if (!ctx) throw new Error("useFirebaseAuth must be used within FirebaseAuthProvider");
  return ctx;
}

export { REDIRECT_KEY };

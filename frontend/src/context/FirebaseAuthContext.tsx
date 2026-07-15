"use client";
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  GithubAuthProvider,
  AuthError,
} from "firebase/auth";
import { auth } from "@/src/lib/firebase";
import { useRouter } from "next/navigation";

interface FirebaseAuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithGithub: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string) => Promise<void>;
  sendResetEmail: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  authError: string;
  clearError: () => void;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextType | null>(null);

const REDIRECT_KEY = "hv_redirect_after_login";

function getFirebaseErrorMessage(error: AuthError): string {
  switch (error.code) {
    case "auth/user-not-found": return "No account found with this email.";
    case "auth/wrong-password": return "Incorrect password. Please try again.";
    case "auth/invalid-email": return "Please enter a valid email address.";
    case "auth/email-already-in-use": return "This email is already registered. Sign in instead.";
    case "auth/weak-password": return "Password must be at least 6 characters.";
    case "auth/popup-closed-by-user": return "Sign-in cancelled.";
    case "auth/network-request-failed": return "Network error. Check your connection.";
    case "auth/too-many-requests": return "Too many attempts. Please try again later.";
    case "auth/invalid-credential": return "Invalid credentials. Please check and retry.";
    default: return error.message || "Authentication failed. Please try again.";
  }
}

export function FirebaseAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const redirectAfterLogin = useCallback(() => {
    const dest = sessionStorage.getItem(REDIRECT_KEY) || "/features";
    sessionStorage.removeItem(REDIRECT_KEY);
    router.push(dest);
  }, [router]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError("");
    try {
      const provider = new GoogleAuthProvider();
      provider.addScope("email");
      provider.addScope("profile");
      await signInWithPopup(auth, provider);
      redirectAfterLogin();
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
      redirectAfterLogin();
    } catch (err) {
      setAuthError(getFirebaseErrorMessage(err as AuthError));
    }
  }, [redirectAfterLogin]);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    setAuthError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      redirectAfterLogin();
    } catch (err) {
      setAuthError(getFirebaseErrorMessage(err as AuthError));
    }
  }, [redirectAfterLogin]);

  const signUpWithEmail = useCallback(async (email: string, password: string) => {
    setAuthError("");
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      redirectAfterLogin();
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
    await firebaseSignOut(auth);
    router.push("/");
  }, [router]);

  const clearError = useCallback(() => setAuthError(""), []);

  return (
    <FirebaseAuthContext.Provider
      value={{ user, loading, signInWithGoogle, signInWithGithub, signInWithEmail, signUpWithEmail, sendResetEmail, signOut, authError, clearError }}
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

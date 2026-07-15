"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User, Session, AuthError } from "@supabase/supabase-js";
import { supabase } from "@/src/lib/supabase";
import { useRouter } from "next/navigation";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, name: string) => Promise<{ error: AuthError | null }>;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@hirevix.com";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!supabase) {
      if (typeof window !== "undefined") {
        const cached = window.localStorage.getItem("mock-supabase-session");
        if (cached) {
          try {
            const u = JSON.parse(cached);
            setUser(u);
            setSession({ user: u } as any);
          } catch (e) {
            console.error("Failed to parse mock session", e);
          }
        }
      }
      setLoading(false);
      return;
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    }).catch(err => {
      console.error("Supabase getSession failed:", err);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, name: string) => {
    if (!supabase) {
      const mockUser = {
        id: "mock-user-id",
        email,
        user_metadata: {
          full_name: name,
          name: name,
        },
      } as any;
      if (typeof window !== "undefined") {
        window.localStorage.setItem("mock-supabase-session", JSON.stringify(mockUser));
        window.localStorage.setItem("ciq-jwt", "mock-admin-token");
      }
      setUser(mockUser);
      setSession({ user: mockUser } as any);
      return { error: null };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
        },
      },
    });
    return { error };
  };

  const signIn = async (email: string, password: string) => {
    if (!supabase) {
      const name = email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
      const mockUser = {
        id: "mock-user-id",
        email,
        user_metadata: {
          full_name: name,
          name: name,
        },
      } as any;
      if (typeof window !== "undefined") {
        window.localStorage.setItem("mock-supabase-session", JSON.stringify(mockUser));
        window.localStorage.setItem("ciq-jwt", "mock-admin-token");
      }
      setUser(mockUser);
      setSession({ user: mockUser } as any);
      return { error: null };
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  };

  const signOut = async () => {
    if (!supabase) {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem("mock-supabase-session");
        window.localStorage.removeItem("ciq-jwt");
      }
      setUser(null);
      setSession(null);
      router.push("/login");
      return;
    }

    await supabase.auth.signOut();
    router.push("/login");
  };

  const resetPassword = async (email: string) => {
    if (!supabase) {
      return { error: null };
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });
    return { error };
  };

  const isAdmin = user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        signUp,
        signIn,
        signOut,
        resetPassword,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

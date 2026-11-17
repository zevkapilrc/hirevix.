import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || process.env.ADMIN_EMAIL_ALLOWLIST?.split(",")[0] || "").trim().toLowerCase();

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),
    ],
    pages: {
        signIn: "/login",
        error: "/login",
    },
    callbacks: {
        async signIn({ user }) {
            // Allow all Google sign-ins
            return true;
        },
        async jwt({ token, user }) {
            if (user) {
                token.email = user.email;
                token.name = user.name;
                token.picture = user.image;
                token.isAdmin = Boolean(ADMIN_EMAIL && user.email?.toLowerCase() === ADMIN_EMAIL);
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                (session.user as any).isAdmin = Boolean(token.isAdmin);
            }
            return session;
        },
    },
    secret: process.env.NEXTAUTH_SECRET || (process.env.NODE_ENV === "production" ? undefined : "hirevix-dev-only-nextauth-secret-min32"),
};

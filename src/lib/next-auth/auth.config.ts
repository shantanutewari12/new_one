import Credentials from "next-auth/providers/credentials";
import type { NextAuthConfig } from "next-auth";

export default {
    providers: [
        Credentials({
            async authorize() {
                // Return type definition for middleware
                return null;
            },
        }),
    ],
    pages: {
        signIn: "/auth/login",
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.details = user.details;
                token.id = user.id || "";
                token.name = user.name;
                token.email = user.email;
                token.doctorId = user.doctorId;
            }
            return token;
        },
        async session({ session, token }) {
            if (token) {
                session.user.details = token.details;
                session.user.id = token.id;
                session.user.name = token.name;
                session.user.email = token.email || "";
                session.user.doctorId = token.doctorId;
            }
            return session;
        },
    },
} satisfies NextAuthConfig;

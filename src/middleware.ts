import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import authConfig from "@/lib/next-auth/auth.config";

const CONFIG = {
    authRoutesPrefix: ["/auth"],
    apiAuthPrefix: ["/api"],
};

const { auth } = NextAuth(authConfig);

export default auth(async function middleware(req) {
    const { nextUrl } = req;
    const isLoggedIn = !!req.auth;

    const searchParams = nextUrl.searchParams.toString();
    const path = `${nextUrl.pathname}${searchParams.length > 0 ? `?${searchParams}` : ""}`;

    //  check if the request is an API route
    const isApiAuthRoute = CONFIG.apiAuthPrefix.some((prefix) => nextUrl.pathname.startsWith(prefix));
    if (isApiAuthRoute) return NextResponse.next();

    // auth routes
    const isAuthRoute = CONFIG.authRoutesPrefix.some((route) => nextUrl.pathname.startsWith(route));
    if (isAuthRoute) {
        if (isLoggedIn) {
            return NextResponse.redirect(new URL("/", req.url));
        }
        return NextResponse.next();
    }

    if (!isLoggedIn) {
        return NextResponse.redirect(new URL("/auth/login?callbackUrl=" + encodeURIComponent(path), req.url));
    }
});

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)"],
};

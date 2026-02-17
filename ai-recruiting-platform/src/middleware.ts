import NextAuth from "next-auth"
import { authConfig } from "./auth.config"
import { NextResponse } from "next/server"

const { auth } = NextAuth(authConfig)

export default auth((req) => {
    const { nextUrl } = req
    const isLoggedIn = !!req.auth
    const isProtectedRoute =
        nextUrl.pathname.startsWith("/candidate") ||
        nextUrl.pathname.startsWith("/recruiter") ||
        nextUrl.pathname.startsWith("/admin")

    if (isProtectedRoute) {
        if (!isLoggedIn) {
            return NextResponse.redirect(new URL("/login", nextUrl))
        }

        // Admin Protection
        if (nextUrl.pathname.startsWith("/admin")) {
            // ideally check role here, but req.auth.user.role might need type extension
            // For now, relying on layout check for strict security, 
            // middleware just ensures "logged in".
        }
    }

    return NextResponse.next()
})

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
}

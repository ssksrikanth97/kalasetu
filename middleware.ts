import NextAuth from "next-auth";
import authConfig from "./auth.config";

export const { auth } = NextAuth(authConfig);

export default auth((req) => {
    const isLoggedIn = !!req.auth; // Using '!!req.auth' based on viewing file, but strictly it depends on middleware logic. Better to check if req.auth is defined.
    const { nextUrl } = req;
    const userRole = (req.auth?.user as any)?.role;

    // Defined Public Routes
    const publicRoutes = [
        "/",
        "/about",
        "/events",
        "/products",
        "/products",
        "/artists", // For listing
        "/login",
        "/register",
        "/admin-login",
        "/onboarding/artist", // Allow access to onboarding page (content protected by overlay if needed)
        "/api/products", // Allow public API access
        "/api/artists",
        "/api/events"
    ];

    const isPublicRoute = publicRoutes.some(route => nextUrl.pathname === route || nextUrl.pathname.startsWith(route + "/"));
    const isApiAuthRoute = nextUrl.pathname.startsWith("/api/auth");

    // Allow API auth routes always
    if (isApiAuthRoute) return;

    // Check if route is public
    // Also consider special dynamic routes like /artists/[id] which startsWith covers

    // Auth Routes Logic (Login/Register)
    const isAuthPage =
        nextUrl.pathname.startsWith("/login") ||
        nextUrl.pathname.startsWith("/register") ||
        nextUrl.pathname.startsWith("/admin-login");

    if (isAuthPage) {
        if (isLoggedIn) {
            if (userRole === "ADMIN") {
                return Response.redirect(new URL("/admin", nextUrl));
            }
            return Response.redirect(new URL("/", nextUrl));
        }
        return;
    }

    // Redirect authenticated admins from landing/public home to admin dashboard
    if (nextUrl.pathname === "/" && isLoggedIn && userRole === "ADMIN") {
        return Response.redirect(new URL("/admin", nextUrl));
    }

    // Protected Routes Check
    if (!isLoggedIn && !isPublicRoute) {
        return Response.redirect(new URL("/login", nextUrl));
    }

    return;
});

export const config = {
    matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};

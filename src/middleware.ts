import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  // Define protected routes (routes that require authentication)
  const protectedRoutes = ["/vehicles", "/dashboard", "/owners", "/drivers"];

  // Define auth routes (routes that authenticated users shouldn't access)
  const authRoutes = [
    "/login",
    "/forgot-password",
    "/verify-otp",
    "/reset-password",
  ];

  if (pathname === "/") {
    return NextResponse.redirect(new URL("/vehicles", request.url));
  }

  // Check if the current path is a protected route
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route),
  );

  // Check if the current path is an auth route
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

  // If user is not logged in and trying to access protected routes
  if (!token && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // If user is logged in and trying to access auth routes
  if (token && isAuthRoute) {
    return NextResponse.redirect(new URL("/vehicles", request.url));
  }

  // Allow the request to proceed
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
  ],
};

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { hasAccess } from "./lib/utils/permissions/selector";
import { Action } from "./lib/utils/enums/actionEnum";
import { Resource } from "./lib/utils/enums/resourceEnum";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const accessRulesCookie = request.cookies.get("accessRules")?.value;
  const { pathname } = request.nextUrl;

  const resourceMap: Record<string, Resource> = {
    owners: Resource.owner,
    drivers: Resource.driver,
    routes: Resource.routes,
    vehicles: Resource.vehicle,
    policies: Resource.accessManagement,
    "assign-drivers": Resource.driver,
    "assign-routes": Resource.routes,
    "assign-vehicles": Resource.vehicle,
  };

  const protectedRoutes = Object.keys(resourceMap).map((key) => `/${key}`);
  const authRoutes = [
    "/login",
    "/forgot-password",
    "/verify-otp",
    "/reset-password",
  ];

  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route),
  );
  if (!token && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname === "/") {
    return NextResponse.redirect(new URL("/profile", request.url));
  }

  const basePath = pathname.split("/")[1];
  if (token && accessRulesCookie && resourceMap[basePath]) {
    const resource = resourceMap[basePath];

    console.log("resource", resource);

    if (!hasAccess(resource, Action.read, accessRulesCookie)) {
      return NextResponse.rewrite(new URL("/not-found", request.url));
    }
  }

  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
  if (token && isAuthRoute) {
    return NextResponse.redirect(new URL("/vehicles", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|public).*)"],
};

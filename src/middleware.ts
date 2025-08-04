import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { hasAccess } from "./lib/utils/permissions/selector";
import { resourceConfig } from "./lib/utils/permissions/resourceConfig";
import { Action } from "./lib/utils/enums/actionEnum";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const accessRulesCookie = request.cookies.get("accessRules")?.value;
  const { pathname } = request.nextUrl;

  // generate route-action map dynamically
  const resourceActionMap = Object.entries(resourceConfig).flatMap(
    ([key, { resource }]) => [
      { pattern: new RegExp(`^/${key}$`), resource, action: Action.read }, // list
      {
        pattern: new RegExp(`^/${key}/add-[a-z-]+$`),
        resource,
        action: Action.create,
      }, // add
      { pattern: new RegExp(`^/${key}/\\d+$`), resource, action: Action.read }, // details
      {
        pattern: new RegExp(`^/${key}/\\d+/edit$`),
        resource,
        action: Action.update,
      }, // edit
      {
        pattern: new RegExp(`^/vehicles/\\d+/assign-${key}$`),
        resource,
        action: Action.assign,
      }, // assign
    ],
  );

  const authRoutes = [
    "/login",
    "/forgot-password",
    "/verify-otp",
    "/reset-password",
  ];

  // Redirect unauthenticated users
  if (!token && resourceActionMap.some((item) => item.pattern.test(pathname))) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Redirect root path
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/profile", request.url));
  }

  // Check access dynamically
  if (token && accessRulesCookie) {
    const matched = resourceActionMap.find((item) =>
      item.pattern.test(pathname),
    );
    if (matched) {
      const { resource, action } = matched;
      const canAccess = hasAccess(resource, action, accessRulesCookie);
      if (!canAccess) {
        return NextResponse.rewrite(new URL("/not-found", request.url));
      }
    }
  }

  // Prevent logged-in users from visiting login/forgot pages
  if (token && authRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.redirect(new URL("/vehicles", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|public).*)"],
};

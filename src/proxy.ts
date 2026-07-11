import { auth } from "@/lib/auth";
import { isUserRole } from "@/lib/roles";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const APP_ROUTES = ["/dashboard", "/consultations", "/medicines", "/ai", "/doctor", "/doctors", "/health-records", "/vitals", "/family", "/notifications", "/chat", "/admin", "/settings"];
const DOCTOR_ONLY = ["/doctor"];
const ADMIN_ONLY = ["/admin"];

type AuthenticatedRequest = NextRequest & {
  auth?: {
    user?: {
      role?: unknown;
    };
  } | null;
};

export default auth(function proxy(req: AuthenticatedRequest) {
  const { pathname } = req.nextUrl;
  const session = req.auth;
  const role = session?.user?.role;

  const isAppRoute = APP_ROUTES.some((route) => pathname.startsWith(route));
  const isDoctorOnly = DOCTOR_ONLY.some((route) => pathname.startsWith(route));
  const isAdminOnly = ADMIN_ONLY.some((route) => pathname.startsWith(route));

  if (isAppRoute && !session?.user) {
    return NextResponse.redirect(new URL("/auth/signin", req.url));
  }

  if (isDoctorOnly && (!isUserRole(role) || role !== "doctor")) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  if (isAdminOnly && (!isUserRole(role) || role !== "admin")) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  if (session?.user && pathname === "/auth/signin") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};

import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const APP_ROUTES   = ["/dashboard", "/consultations", "/medicines", "/ai", "/doctor"];
const DOCTOR_ONLY  = ["/doctor"];

export default auth(async function middleware(req: NextRequest & { auth?: { user?: { role?: string } } | null }) {
  const { pathname } = req.nextUrl;
  const session = req.auth;

  const isAppRoute   = APP_ROUTES.some(r => pathname.startsWith(r));
  const isDoctorOnly = DOCTOR_ONLY.some(r => pathname.startsWith(r));

  if (isAppRoute && !session?.user) {
    return NextResponse.redirect(new URL("/auth/signin", req.url));
  }

  if (isDoctorOnly && session?.user?.role !== "doctor") {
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

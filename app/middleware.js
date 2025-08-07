"use client";
import { NextResponse } from "next/server";

export function middleware(request) {
  const user = request.localStorage.getItem("user")?.value;
  const { pathname } = request.nextUrl;

  if (user && pathname === "/admin/login") {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  // If user is not logged in and tries to access protected pages, redirect to login
  //   && pathname.startsWith("/admin")   van add after
  if (!user && pathname !== "/admin/login") {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*", // Protect all admin routes
    "/admin/login", // Also check login page
  ],
};

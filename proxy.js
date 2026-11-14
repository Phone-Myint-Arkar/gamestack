import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "development-secret-change-this-value"
);

export async function proxy(request) {
  const token = request.cookies.get("boardhub_token")?.value;
  const path = request.nextUrl.pathname;

  if (!path.startsWith("/dashboard") &&
      !path.startsWith("/my-borrowings") &&
      !path.startsWith("/staff") &&
      !path.startsWith("/admin")) {
    return NextResponse.next();
  }

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const { payload } = await jwtVerify(token, secret);
    if (path.startsWith("/staff") && !["staff", "admin"].includes(payload.role)) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    if (path.startsWith("/admin") && payload.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/my-borrowings/:path*", "/staff/:path*", "/admin/:path*"],
};

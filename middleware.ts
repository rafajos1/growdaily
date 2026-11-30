import { NextResponse, type NextRequest } from "next/server";

/**
 * Locks the private pages to one person, each with its own sign-in:
 * - /audit (the audit workspace): AUDIT_USERNAME and AUDIT_PASSWORD
 * - /admin (the agent monitor): ADMIN_USERNAME and ADMIN_PASSWORD
 * The values live only in environment variables (set in Vercel). If either one
 * for a page is missing, that page doesn't exist at all.
 */
export function middleware(req: NextRequest) {
  const admin = req.nextUrl.pathname === "/admin" || req.nextUrl.pathname.startsWith("/admin/");
  const user = admin ? process.env.ADMIN_USERNAME : process.env.AUDIT_USERNAME;
  const pass = admin ? process.env.ADMIN_PASSWORD : process.env.AUDIT_PASSWORD;
  const realm = admin ? "GrowDaily Admin" : "Governwise Audit";
  if (!user || !pass) return new NextResponse("Not found", { status: 404 });

  const header = req.headers.get("authorization") ?? "";
  if (header.startsWith("Basic ")) {
    let decoded = "";
    try {
      decoded = atob(header.slice(6));
    } catch {}
    const i = decoded.indexOf(":");
    if (i > 0 && same(decoded.slice(0, i), user) && same(decoded.slice(i + 1), pass)) {
      const res = NextResponse.next();
      res.headers.set("Cache-Control", "private, no-store");
      res.headers.set("X-Robots-Tag", "noindex, nofollow");
      return res;
    }
  }
  return new NextResponse("Sign in required", { status: 401, headers: { "WWW-Authenticate": `Basic realm="${realm}", charset="UTF-8"`, "Cache-Control": "no-store" } });
}

/** Compares in constant time, so response timing doesn't leak how much of a guess was right. */
function same(a: string, b: string): boolean {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export const config = { matcher: ["/audit", "/audit/:path*", "/admin", "/admin/:path*"] };

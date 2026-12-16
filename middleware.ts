import { NextResponse, type NextRequest } from "next/server";

/* /ops is our private status page: browser password prompt (HTTP Basic auth), any username. */
export const config = { matcher: ["/ops", "/ops/:path*"] };

export function middleware(req: NextRequest) {
  const password = process.env.OPS_PASSWORD;
  // No password set means the page does not exist, never that it is open
  if (!password) return new NextResponse("Not found", { status: 404 });

  if (sameString(givenPassword(req), password)) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    res.headers.set("Cache-Control", "no-store");
    return res;
  }
  return new NextResponse("Password required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Luna ops", charset="UTF-8"' },
  });
}

function givenPassword(req: NextRequest) {
  const [scheme, encoded] = (req.headers.get("authorization") ?? "").split(" ");
  if (scheme !== "Basic" || !encoded) return "";
  try {
    const decoded = atob(encoded);
    return decoded.slice(decoded.indexOf(":") + 1);
  } catch {
    return "";
  }
}

/** Compares without stopping at the first wrong character, so timing gives nothing away. */
function sameString(a: string, b: string) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

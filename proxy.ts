import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Origins allowed to call the API cross-origin (with cookies).
// Origin headers never include a trailing slash or path.
const allowedOrigins = [
  "https://www.deltadigitalacademy.com",
  "https://blogs.deltadigitalacademy.com",
  "https://deltadigitalacademy.com",
  "http://localhost:3000",
  "http://localhost:3012",
];

const ALLOW_METHODS = "GET, POST, PUT, DELETE, OPTIONS";
const ALLOW_HEADERS = "Content-Type, Authorization";

function applyCors(request: NextRequest, response: NextResponse) {
  const origin = request.headers.get("origin") || "";
  if (allowedOrigins.includes(origin)) {
    response.headers.set("Access-Control-Allow-Origin", origin);
    // Required because the API authenticates via the admin_auth cookie.
    response.headers.set("Access-Control-Allow-Credentials", "true");
  }
  // Caches must key on Origin since the allowed origin is reflected.
  response.headers.append("Vary", "Origin");
  response.headers.set("Access-Control-Allow-Methods", ALLOW_METHODS);
  response.headers.set("Access-Control-Allow-Headers", ALLOW_HEADERS);
  return response;
}

export function proxy(request: NextRequest) {
  // Handle CORS preflight requests.
  if (request.method === "OPTIONS") {
    const response = new NextResponse(null, { status: 204 });
    response.headers.set("Access-Control-Max-Age", "86400");
    return applyCors(request, response);
  }

  return applyCors(request, NextResponse.next());
}

// Apply only to API routes.
export const config = {
  matcher: "/api/:path*",
};

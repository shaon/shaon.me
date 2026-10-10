import { NextResponse, type NextRequest } from "next/server";
import { slugs } from "@/content/posts";

export const config = {
  matcher: "/blog/:slug",
};

// Unknown posts would otherwise stream the not-found UI with a 200 status.
// Rewriting before rendering starts returns a real 404.
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (!slugs.includes(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url));
  }
}

import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

function validSecret(request: NextRequest) {
  const expected = process.env.REVALIDATION_SECRET;
  const supplied = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!expected || !supplied) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(supplied);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  if (!validSecret(request)) {
    return NextResponse.json({ revalidated: false, error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const requestedPaths = Array.isArray(body.paths) ? body.paths : [];
  const safePaths = requestedPaths.filter(
    (path: unknown): path is string => typeof path === "string" && path.startsWith("/") && !path.startsWith("//"),
  );
  // Default: revalidate every content-driven route, including Plasmic-managed
  // landing/campaign pages, so a publish shows up without waiting for the ISR window.
  const paths = safePaths.length
    ? safePaths.slice(0, 20)
    : [
        "/",
        "/fragrances",
        "/products/[slug]",
        "/lendo-lab",
        "/lendo-lab/[slug]",
        "/landing/[slug]",
        "/campaign/[slug]",
        "/story",
        "/policy",
      ];

  for (const path of paths) revalidatePath(path, path.includes("[") ? "page" : undefined);

  return NextResponse.json({ revalidated: true, paths, at: new Date().toISOString() });
}

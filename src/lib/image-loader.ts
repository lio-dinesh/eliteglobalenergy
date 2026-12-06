"use client";

/**
 * Image loader for next/image.
 * - Unsplash photos are resized by Unsplash's own CDN (it accepts w / q / auto=format),
 *   so the browser loads them straight from images.unsplash.com at the right size.
 * - Local files in /public are served as-is (the ?w is only there to satisfy next/image).
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", url.searchParams.get("fit") ?? "crop");
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    return url.toString();
  }
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}

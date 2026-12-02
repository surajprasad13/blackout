"use client";

interface LoaderParams {
  src: string;
  width: number;
  quality?: number;
}

/**
 * Serves Unsplash images straight from Unsplash's imgix CDN at the exact width
 * next/image asks for, with automatic WebP/AVIF negotiation.
 * Any other source gets a width hint appended so next/image's srcset stays valid.
 */
export default function imageLoader({ src, width, quality }: LoaderParams): string {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    return url.toString();
  }
  const separator = src.includes("?") ? "&" : "?";
  return `${src}${separator}w=${width}`;
}

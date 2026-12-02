import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center justify-center overflow-hidden px-5 pt-(--nav-height) text-center">
      <div className="orb animate-float-slow left-1/4 top-1/4 -z-10 size-96 bg-crimson/30" aria-hidden />
      <div className="orb animate-float-slower bottom-0 right-1/4 -z-10 size-96 bg-violet/30" aria-hidden />
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-5 font-display text-7xl font-extrabold tracking-tight sm:text-9xl">
          Lights <span className="font-serif font-normal italic text-gradient">out</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-mist">
          This page slipped out the back door. Let&apos;s get you back to the dancefloor.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-linear-to-r from-crimson to-violet px-7 py-3 text-sm font-semibold"
        >
          <ArrowLeft className="size-4" /> Back to Home
        </Link>
      </div>
    </section>
  );
}

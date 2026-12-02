"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label={`${SITE.name} home`}>
      <span className="relative grid size-9 place-items-center rounded-full bg-linear-to-br from-crimson via-violet to-amber p-[1.5px]">
        <span className="grid size-full place-items-center rounded-full bg-obsidian">
          <span className="size-2.5 rounded-full bg-ivory shadow-[0_0_14px_4px_rgba(255,46,85,0.7)] transition-transform duration-500 group-hover:scale-125" />
        </span>
      </span>
      <span className="font-display text-lg font-extrabold tracking-[0.08em]">
        BLACKOUT<span className="font-serif text-xl font-normal italic tracking-normal text-amber">club</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    if (next !== scrolled) setScrolled(next);
  });

  // Lock page scroll and listen for Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-(--nav-height)">
        <div
          className={`absolute inset-0 transition-all duration-500 ${
            scrolled || open
              ? "border-b border-white/[0.07] bg-obsidian/70 backdrop-blur-xl backdrop-saturate-150"
              : "border-b border-transparent bg-linear-to-b from-obsidian/80 to-transparent"
          }`}
          aria-hidden
        />
        {/* Page reading progress */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-linear-to-r from-crimson via-violet to-amber"
          aria-hidden
        />
        <nav className="relative mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8" aria-label="Primary">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href} className="relative">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      active ? "text-ivory" : "text-mist hover:text-ivory"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.07]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <MagneticButton href="/services#reserve" className="!min-h-10 !px-5 !py-2">
                Book a Table
              </MagneticButton>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="glass grid size-11 place-items-center rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "close" : "open"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {open ? <X className="size-5" /> : <Menu className="size-5" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-obsidian/95 pt-(--nav-height) backdrop-blur-2xl lg:hidden"
          >
            <div className="pointer-events-none absolute -right-24 top-24 size-80 rounded-full bg-violet/30 blur-[90px]" aria-hidden />
            <div className="pointer-events-none absolute -left-24 bottom-10 size-80 rounded-full bg-crimson/25 blur-[90px]" aria-hidden />
            <nav className="relative flex min-h-full flex-col px-6 pb-10 pt-8" aria-label="Mobile">
              <ul className="space-y-1">
                {NAV_LINKS.map((link, i) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.05, duration: 0.5 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className="flex items-center justify-between border-b border-white/[0.06] py-4 font-display text-3xl font-bold"
                      >
                        <span className={active ? "text-gradient" : "text-ivory"}>{link.label}</span>
                        <ArrowUpRight className={`size-6 ${active ? "text-amber" : "text-haze"}`} />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="mt-10 space-y-5"
              >
                <Link
                  href="/services#reserve"
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 w-full items-center justify-center rounded-full bg-linear-to-r from-crimson to-violet px-6 py-3 font-semibold"
                >
                  Book a VIP Table
                </Link>
                <div className="text-sm text-mist">
                  <p>{SITE.address.line1}</p>
                  <p>{SITE.address.line2}</p>
                  <a href={SITE.phoneHref} className="mt-2 inline-block text-ivory">
                    {SITE.phone}
                  </a>
                </div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

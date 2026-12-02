"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

type Variant = "primary" | "ghost" | "gold";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  /** How strongly the button follows the cursor (0–1). */
  strength?: number;
  external?: boolean;
  /** Classes for the outer magnetic wrapper, e.g. to make it full width. */
  wrapperClassName?: string;
}

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-linear-to-r from-crimson via-[#ff3d6e] to-violet text-white shadow-[0_10px_40px_-10px_rgba(255,46,85,0.7)] hover:shadow-[0_14px_50px_-8px_rgba(255,46,85,0.85)]",
  gold: "bg-linear-to-r from-[#ffe2a8] via-amber to-gold text-obsidian shadow-[0_10px_40px_-12px_rgba(246,180,75,0.7)]",
  ghost: "glass text-ivory hover:bg-white/10",
};

/**
 * A pill button that drifts toward the cursor on mouse devices.
 * Only transforms are animated (via springs), so it never triggers layout.
 */
export function MagneticButton({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
  disabled,
  onClick,
  strength = 0.35,
  external,
  wrapperClassName = "",
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  function handleMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || disabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const classes = `group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3 text-sm font-semibold tracking-wide transition-[box-shadow,background-color,opacity] duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  );

  return (
    <motion.span
      style={{ x: springX, y: springY }}
      className={`inline-flex ${wrapperClassName}`}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      {href ? (
        external ? (
          <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
            {inner}
          </a>
        ) : (
          <Link href={href} className={classes}>
            {inner}
          </Link>
        )
      ) : (
        <button type={type} className={classes} disabled={disabled} onClick={onClick}>
          {inner}
        </button>
      )}
    </motion.span>
  );
}

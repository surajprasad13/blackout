import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "left", className = "" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`eyebrow flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-linear-to-r from-transparent to-amber" aria-hidden />
        {eyebrow}
        {centered && <span className="h-px w-8 bg-linear-to-l from-transparent to-amber" aria-hidden />}
      </p>
      <h2 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed text-mist sm:text-lg ${centered ? "mx-auto" : ""} max-w-2xl text-pretty`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}

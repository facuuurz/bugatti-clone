import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * Bugatti outline pill: Monospace 12px, uppercase, tracking 1.2px,
 * 0.8px white border, fully rounded, transparent → inverts on hover.
 */
export function Pill({
  children,
  className,
  as = "span",
}: {
  children: ReactNode;
  className?: string;
  as?: "span" | "div";
}) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        "inline-flex items-center justify-center rounded-full border-[0.8px] border-white px-6 py-3",
        "font-bug-monospace text-[12px] uppercase leading-4 tracking-[1.2px] text-white",
        "transition-colors duration-300 group-hover:bg-white group-hover:text-black hover:bg-white hover:text-black",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Inline underlined "Learn more" link label (Monospace, uppercase). */
export function LearnMore({ children = "Learn more" }: { children?: ReactNode }) {
  return (
    <span className="font-bug-monospace text-[12px] uppercase leading-4 tracking-[1.2px] text-white underline decoration-1 underline-offset-4">
      {children}
    </span>
  );
}

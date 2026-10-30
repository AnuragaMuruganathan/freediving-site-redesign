import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "light" | "ghost-light" | "outline";

const variants: Record<Variant, string> = {
  primary: "bg-ocean text-white hover:bg-ocean-deep",
  light: "bg-white text-ink hover:bg-mist",
  "ghost-light": "border border-white/60 text-white hover:bg-white hover:text-ink",
  outline: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(
    "inline-flex h-12 cursor-pointer items-center justify-center gap-1.25 rounded-full px-6 text-[15px] font-medium tracking-[0.01em] whitespace-nowrap",
    "transition-colors duration-200 ease-out",
    variants[variant],
    className,
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  return <a className={buttonClass(variant, className)} {...props} />;
}

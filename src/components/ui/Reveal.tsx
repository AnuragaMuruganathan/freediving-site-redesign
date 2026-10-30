import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Fades a section heading up as it scrolls into view. CSS only (.reveal in globals.css). */
export function Reveal({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("reveal", className)} {...props} />;
}

import { cn } from "@/lib/cn";
import { imageUrl } from "@/lib/images";

/** Baruna mark tinted to currentColor, with the wordmark set in the logo face (Jost). */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1.25", className)}>
      <span
        aria-hidden="true"
        className="mask-img block h-10 w-[34px] shrink-0 lg:h-11 lg:w-[37px]"
        style={{ maskImage: `url(${imageUrl("/images/brand/logo-mark.png", 120)})` }}
      />
      {!compact && (
        <span className="flex flex-col text-[15px] leading-[1.02] font-semibold tracking-[0.06em] uppercase lg:text-base">
          <span>Freediving</span>
          <span>Amed</span>
        </span>
      )}
    </span>
  );
}

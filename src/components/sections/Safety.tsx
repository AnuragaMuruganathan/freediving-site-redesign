import Image from "next/image";
import { Check } from "lucide-react";
import { partners } from "@/lib/site";
import { imageUrl } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";

const points = [
  "Certified instructors teach you to dive safely.",
  "Manage your breath and read your body’s responses underwater.",
  "Know your limits — and how to respond in an emergency.",
  "A structured progression to explore depth with peace of mind.",
];

export function Safety() {
  return (
    <section
      id="safety"
      aria-labelledby="safety-title"
      className="on-dark screen grid bg-ocean-deep text-white lg:grid-cols-2"
    >
      <div className="relative min-h-[340px] overflow-hidden">
        <Image
          src="/images/gallery/13-bubble-ring.jpg"
          alt="A freediver rising through a bubble ring along the dive line"
          fill
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-cover object-[50%_35%]"
        />
      </div>

      <div className="section-y flex items-center px-[var(--gutter)] lg:pl-[clamp(32px,5vw,96px)]">
        <div className="max-w-[40rem]">
          <Reveal>
            <h2 id="safety-title" className="h-display">
              The first step for safety is taking a freediving course.
            </h2>
          </Reveal>

          <ul className="mt-1.25 space-y-1.25">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-1.25">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-sea/20 text-sea">
                  <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span className="text-[17px] leading-relaxed text-white/90">{p}</span>
              </li>
            ))}
          </ul>

          <blockquote className="mt-1.25 border-l-2 border-sea pl-1.25 text-[clamp(1.1rem,1.5vw,1.35rem)] leading-snug font-light text-white">
            Safety isn’t just part of the sport; it’s a prerequisite to truly enjoying the underwater world.
          </blockquote>

          <div className="mt-1.25 flex flex-wrap items-center gap-1.25">
            <span className="text-sm text-white/70">Certified by</span>
            <a
              href={partners[0].href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Molchanovs Freediving"
              className="flex h-12 items-center rounded-full bg-white px-5 text-ink transition-opacity hover:opacity-90"
            >
              <span
                aria-hidden="true"
                className="mask-img block h-[18px] w-[114px]"
                style={{ maskImage: `url(${imageUrl("/images/partners/molchanovs.webp", 240)})` }}
              />
            </a>
            <a
              href={partners[1].href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AIDA International"
              className="flex h-12 items-center rounded-full bg-white px-4 transition-opacity hover:opacity-90"
            >
              <Image src="/images/partners/aida-mark.png" alt="" width={186} height={62} className="h-10 w-auto" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

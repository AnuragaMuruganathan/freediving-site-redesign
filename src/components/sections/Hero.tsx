import Image from "next/image";
import { Award, MapPin, ShieldCheck, Sparkles, TreePalm, Users, Video, Waves } from "lucide-react";
import { features, site, whatsappLink } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

const icons = {
  award: Award,
  waves: Waves,
  users: Users,
  video: Video,
  shield: ShieldCheck,
  sparkles: Sparkles,
  pin: MapPin,
  palm: TreePalm,
};

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="screen flex flex-col">
      <div className="relative flex min-h-[460px] flex-1 items-end overflow-hidden bg-ocean-deep">
        <Image
          src="/images/gallery/03-reef-freediver.jpg"
          alt="A freediver gliding over the coral reefs of Amed"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="hero-zoom object-cover object-[50%_40%]"
        />
        {/* Darkens only the lower edge, where the copy sits, so the diver stays clear. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[rgb(12_28_38/0.8)] via-[rgb(12_28_38/0.15)_45%] to-transparent"
        />

        <div className="wrap hero-in relative z-10 pb-[var(--section-pad)] text-white">
          <h1
            id="hero-title"
            className="max-w-[14ch] text-[clamp(2.4rem,5.2vw,4.75rem)] leading-[1.02] font-medium tracking-[-0.02em]"
          >
            {site.tagline}
          </h1>
          <div className="mt-1.25 flex flex-wrap gap-1.25">
            <ButtonLink href="#courses" variant="light">
              Explore courses
            </ButtonLink>
            <ButtonLink
              href={whatsappLink("Hi Freediving Amed! I'd like to know more about your courses.")}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost-light"
            >
              <WhatsAppIcon className="size-[18px]" /> Chat with us
            </ButtonLink>
          </div>
        </div>
      </div>

      <ul className="wrap grid grid-cols-4 gap-1 py-1.25 lg:flex lg:justify-between">
        {features.map((f) => {
          const Icon = icons[f.icon];
          return (
            <li
              key={f.label}
              className="flex flex-col items-center gap-1 py-1.25 text-center lg:flex-row lg:gap-1.25"
            >
              <Icon className="size-6 shrink-0 text-ocean" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-[13px] leading-tight font-medium whitespace-nowrap text-ink lg:text-[15px]">
                {f.label}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

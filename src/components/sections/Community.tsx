import Image from "next/image";
import { site, testimonials } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/BrandIcons";

export function Community() {
  return (
    <section id="community" aria-labelledby="community-title" className="screen section-y flex bg-mist">
      <div className="wrap screen-inner grid items-stretch gap-1.25 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-1.25 lg:col-span-7">
          <div>
            <Reveal>
              {/* Jost's J overhangs to the left; the indent lines it up with the gutter. */}
              <h2 id="community-title" className="h-display pl-[0.05em]">
                Join our community
              </h2>
            </Reveal>
            <p className="mt-1.25 max-w-[30rem] text-lg leading-relaxed text-ink-soft">
              Our students return again and again — for the professionalism and the good vibes.
            </p>
            <ButtonLink
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              className="mt-1.25"
            >
              <InstagramIcon className="size-[18px]" /> {site.instagramHandle}
            </ButtonLink>
          </div>

          <ul className="grid gap-1.25">
            {testimonials.map((t) => (
              <li key={t.name} className="border-t border-ink/10 pt-1.25">
                <blockquote className="text-[clamp(1.05rem,1.5vw,1.4rem)] leading-snug font-light text-ink">
                  “{t.quote}”
                </blockquote>
                <p className="mt-1 text-sm">
                  <span className="font-medium text-ink">{t.name}</span>
                  <span className="text-mute"> · {t.course}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-h-[260px] overflow-hidden rounded-xl lg:col-span-5">
          <Image
            src="/images/gallery/02-friends-by-sea.jpg"
            alt="Friends playing guitar and relaxing by the sea at the school"
            fill
            sizes="(min-width:1024px) 40vw, 100vw"
            className="object-cover object-[50%_70%]"
          />
        </div>
      </div>
    </section>
  );
}

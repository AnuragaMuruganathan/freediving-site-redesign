import Image from "next/image";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { posts, site, whatsappLink } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon, TelegramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const arrowMotion =
  "shrink-0 transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

function Journal() {
  const [featured, ...rest] = posts;

  return (
    <section
      id="journal"
      aria-labelledby="journal-title"
      className="flex flex-1 flex-col pt-[clamp(24px,4svh,64px)] pb-[clamp(20px,3svh,48px)]"
    >
      <div className="wrap flex flex-1 flex-col">
        <div className="mb-1.25 flex items-baseline justify-between gap-1.25">
          <Reveal>
            <h2 id="journal-title" className="h-display pl-[0.05em]">
              Journal
            </h2>
          </Reveal>
          <a
            href={site.blog}
            {...external}
            className="group inline-flex min-h-11 items-center gap-1 text-[15px] font-medium text-ocean transition-colors hover:text-ocean-deep"
          >
            All stories
            <ArrowUpRight className={`size-4 ${arrowMotion}`} aria-hidden="true" />
          </a>
        </div>

        <div className="grid flex-1 gap-1.25 lg:grid-cols-12">
          <a href={featured.href} {...external} className="group flex flex-col lg:col-span-7">
            <span className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-mist lg:aspect-auto lg:min-h-[120px] lg:flex-1">
              <Image
                src={featured.image}
                alt=""
                fill
                sizes="(min-width:1024px) 55vw, 100vw"
                className="object-cover object-[50%_35%] transition-transform duration-700 group-hover:scale-105"
              />
            </span>
            <span className="mt-1.25 block text-[13px] text-mute">{featured.meta}</span>
            <span className="mt-1 flex items-start justify-between gap-1.25">
              <span className="text-[clamp(1.2rem,1.6vw,1.6rem)] leading-snug font-medium text-ink transition-colors group-hover:text-ocean">
                {featured.title}
              </span>
              <ArrowUpRight className={`mt-1 size-5 text-mute group-hover:text-ocean ${arrowMotion}`} aria-hidden="true" />
            </span>
          </a>

          <ul className="flex flex-col divide-y divide-line border-y border-line lg:col-span-5">
            {rest.map((post) => (
              <li key={post.href} className="flex flex-1">
                <a href={post.href} {...external} className="group flex flex-1 items-center gap-1.25 py-1.25">
                  <span className="relative aspect-[4/3] w-[clamp(96px,min(11vw,16svh),180px)] shrink-0 overflow-hidden rounded-xl bg-mist">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="180px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] text-mute">{post.meta}</span>
                    <span className="mt-1 line-clamp-2 block text-[17px] leading-snug font-medium text-ink transition-colors group-hover:text-ocean">
                      {post.title}
                    </span>
                  </span>
                  <ArrowUpRight className={`size-[18px] text-mute group-hover:text-ocean ${arrowMotion}`} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const contactLinks = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, Icon: Mail, external: false },
  { label: "WhatsApp", value: site.phone, href: whatsappLink(), Icon: WhatsAppIcon, external: true },
  { label: "Telegram", value: `@${site.telegram.split("/").pop()}`, href: site.telegram, Icon: TelegramIcon, external: true },
  { label: "Instagram", value: site.instagramHandle, href: site.instagram, Icon: InstagramIcon, external: true },
];

function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="on-dark bg-ocean-deep text-white">
      <div className="wrap grid gap-1.25 py-[clamp(18px,2.6svh,44px)] lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-1.25 lg:col-span-7">
          <h2 id="contact-title" className="text-[clamp(1.75rem,2.6vw,2.5rem)] leading-tight font-medium">
            Come dive with us in Amed.
          </h2>
          <ul className="grid gap-1 sm:grid-cols-2">
            {contactLinks.map(({ label, value, href, Icon, external: isExternal }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(isExternal ? external : {})}
                  className="group flex items-center gap-1.25 rounded-xl border border-white/10 bg-white/[0.04] p-1.25 transition-colors hover:border-white/25 hover:bg-white/10"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-sea group-hover:text-ocean-deep">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] leading-tight text-white/60">{label}</span>
                    <span className="mt-0.5 block truncate text-[16px] leading-tight text-white">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={site.maps}
          {...external}
          aria-label="Open Freediving Amed in Google Maps"
          className="group flex flex-col gap-1.25 lg:col-span-5"
        >
          <span className="relative block h-[180px] overflow-hidden rounded-xl lg:h-auto lg:min-h-[120px] lg:flex-1">
            <Image
              src="/images/brand/map.png"
              alt="Map of the Amed coast showing Freediving Amed on the beach"
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className="object-cover object-[50%_77%] transition-transform duration-700 group-hover:scale-105"
            />
          </span>
          <span className="flex items-center justify-between gap-1.25 text-[15px]">
            <span className="inline-flex items-center gap-1 text-white/80">
              <MapPin className="size-4 text-sea" aria-hidden="true" /> Amed, Bali
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-white">
              Open in Maps
              <ArrowUpRight className={`size-4 ${arrowMotion}`} aria-hidden="true" />
            </span>
          </span>
        </a>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-1.25 pb-[env(safe-area-inset-bottom)] text-sm text-white/60">
          <p>© {site.name}</p>
          <a href="#top" className="inline-flex min-h-11 items-center transition-colors hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

/** Journal and contact share a single viewport. */
export function JournalContact() {
  return (
    <div className="screen flex flex-col">
      <Journal />
      <Contact />
    </div>
  );
}

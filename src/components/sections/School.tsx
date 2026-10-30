import Image from "next/image";
import { facilities, gallery } from "@/lib/gallery";
import { Reveal } from "@/components/ui/Reveal";
import { Gallery } from "@/components/Gallery";

export function School() {
  return (
    <section id="school" aria-labelledby="school-title" className="screen section-y flex flex-col">
      <div className="wrap flex flex-1 flex-col">
        <div className="mb-1.25 flex flex-wrap items-baseline justify-between gap-1.25">
          <Reveal>
            <h2 id="school-title" className="h-display max-w-[44rem]">
              Our home in central Amed
            </h2>
          </Reveal>
          <p className="max-w-[24rem] text-lg leading-relaxed text-ink-soft">
            New facilities, easy access to the water, right on the beach.
          </p>
        </div>

        {/* One row of facilities, then the photo strip: two calm bands instead of a bento plus a strip. */}
        <ul className="grid flex-1 auto-rows-[220px] grid-cols-2 gap-1 lg:min-h-[260px] lg:grid-cols-4 lg:auto-rows-auto">
          {facilities.map((f) => (
            <li key={f.title} className="group relative isolate overflow-hidden rounded-xl bg-ocean-deep">
              <Image
                src={f.src}
                alt=""
                fill
                sizes="(min-width:1024px) 25vw, 50vw"
                className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-t from-[rgb(12_28_38/0.8)] via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-1.25 text-white">
                <h3 className="text-[17px] leading-tight font-medium lg:text-xl">{f.title}</h3>
                <p className="mt-1 max-w-[22rem] text-sm leading-snug text-white/85 lg:text-[15px]">{f.line}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-1 h-[clamp(120px,20svh,200px)] shrink-0">
          <Gallery photos={gallery} />
        </div>
      </div>
    </section>
  );
}

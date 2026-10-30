import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

const points = [
  { title: "Max 3 students", line: "Per instructor — personal attention, safety and faster progress." },
  { title: "Right on the beach", line: "Walk into warm water and train at different depths." },
  { title: "Passion first", line: "Nothing beats seeing someone discover their inner dolphin." },
  { title: "Video included", line: "Every course comes with video analysis and memories." },
];

const stats = [
  { value: "7", label: "Courses, beginner to instructor" },
  { value: "40 m", label: "Depth on our Wave 3 course" },
];

export function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="screen section-y flex items-center">
      <div className="wrap screen-inner grid items-stretch gap-1.25 lg:grid-cols-12 lg:gap-14">
        {/* Copy comes first so the heading leads on phones; on desktop it sits right of the photos. */}
        <div className="flex flex-col justify-between gap-1.25 lg:order-2 lg:col-span-6">
          <div>
            <Reveal>
              <h2 id="why-title" className="h-display">
                Why freedive with us?
              </h2>
            </Reveal>
            <p className="mt-1.25 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
              High-quality instruction and a relaxed beachfront home — for beginners and skilled freedivers alike.
            </p>

            <ul className="mt-1.25 grid gap-1.25 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p.title} className="border-t border-line pt-1.25">
                  <h3 className="text-lg font-medium">{p.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-mute">{p.line}</p>
                </li>
              ))}
            </ul>
          </div>

          <dl className="grid grid-cols-2 gap-1.25">
            {stats.map((s) => (
              <div key={s.value} className="flex flex-col-reverse border-t border-line pt-1.25">
                <dt className="mt-1 text-sm leading-snug text-mute">{s.label}</dt>
                <dd className="text-[clamp(1.6rem,2.6vw,2.4rem)] leading-none font-medium text-ocean">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid h-[clamp(240px,34svh,300px)] grid-cols-5 grid-rows-2 gap-1 lg:order-1 lg:col-span-6 lg:h-auto lg:min-h-[420px]">
          <div className="relative col-span-3 row-span-2 overflow-hidden rounded-xl">
            <Image
              src="/images/gallery/11-ocean.jpg"
              alt="A freediver descending along the reef wall"
              fill
              sizes="(min-width:1024px) 30vw, 60vw"
              className="object-cover object-[50%_45%]"
            />
          </div>
          <div className="relative col-span-2 overflow-hidden rounded-xl">
            <Image
              src="/images/gallery/07-underwater-dance.jpg"
              alt="A freediver dancing in the sunrays underwater"
              fill
              sizes="(min-width:1024px) 20vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="relative col-span-2 overflow-hidden rounded-xl">
            <Image
              src="/images/gallery/20-session.jpg"
              alt="Our freediving community on the beach"
              fill
              sizes="(min-width:1024px) 20vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

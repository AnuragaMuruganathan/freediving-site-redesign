import Image from "next/image";
import { courses, type Course } from "@/lib/courses";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

function CourseCard({ course, large }: { course: Course; large?: boolean }) {
  return (
    <a
      href={`#course-${course.slug}`}
      aria-label={`${course.level} ${course.name}: ${course.duration}, ${course.price}. View details`}
      className="group relative isolate flex h-full flex-col items-start justify-between overflow-hidden rounded-xl bg-ocean-deep p-1.25 text-white"
    >
      <Image
        src={course.image}
        alt=""
        fill
        sizes={large ? "(min-width:1024px) 33vw, 100vw" : "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"}
        className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[rgb(12_28_38/0.85)] via-[rgb(12_28_38/0.25)] to-transparent"
      />

      <span className="tag rounded-full bg-ocean-deep/75 px-3 py-2">{course.level}</span>

      <div>
        <h3 className={cn("font-medium leading-tight", large ? "text-[clamp(1.4rem,2vw,1.9rem)]" : "text-xl")}>
          {course.name}
        </h3>
        {large && <p className="mt-1 text-[15px] text-white/80">{course.tagline}</p>}
        <p className="mt-1 flex flex-wrap items-center gap-x-1.25 text-sm text-white/90">
          <span>{course.duration}</span>
          <span aria-hidden="true" className="size-1 rounded-full bg-sea" />
          <span>{course.price}</span>
        </p>
      </div>
    </a>
  );
}

export function Courses() {
  const featured = courses.filter((c) => c.featured);
  const others = courses.filter((c) => !c.featured);

  return (
    <section id="courses" aria-labelledby="courses-title" className="screen section-y flex flex-col bg-mist">
      <div className="wrap flex flex-1 flex-col">
        <div className="mb-1.25 flex flex-wrap items-baseline justify-between gap-1.25">
          <Reveal>
            <h2 id="courses-title" className="h-display">
              Courses for all levels
            </h2>
          </Reveal>
          <p className="max-w-[26rem] text-lg leading-relaxed text-ink-soft">
            From your first breath-hold to instructor — Molchanovs certified.
          </p>
        </div>

        <ul className="grid flex-1 auto-rows-[minmax(220px,auto)] gap-1 sm:grid-cols-2 lg:min-h-[460px] lg:grid-cols-12 lg:grid-rows-[1.3fr_1fr] lg:auto-rows-auto">
          {featured.map((course, i) => (
            <li
              key={course.slug}
              className={cn("min-h-[300px] lg:col-span-4 lg:min-h-0", i === 2 && "sm:col-span-2 lg:col-span-4")}
            >
              <CourseCard course={course} large />
            </li>
          ))}
          {others.map((course) => (
            <li key={course.slug} className="min-h-[220px] lg:col-span-3 lg:min-h-0">
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Mail, X } from "lucide-react";
import { courseBySlug, courseTitle, courses, type Course } from "@/lib/courses";
import { site, whatsappLink } from "@/lib/site";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

const PREFIX = "#course-";

function slugFromHash() {
  const hash = window.location.hash;
  return hash.startsWith(PREFIX) ? hash.slice(PREFIX.length) : null;
}

/**
 * Course details panel driven by the URL hash (#course-<slug>), so any link can
 * open it, it can be shared, and the browser Back button closes it.
 */
export function CourseDrawer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [course, setCourse] = useState<Course | null>(null);
  // True when the drawer was opened by in-page navigation (so Back can close it).
  const pushedRef = useRef(false);

  const sync = useCallback((fromNavigation: boolean) => {
    const slug = slugFromHash();
    const el = dialog.current;
    if (!el) return;
    if (slug && courseBySlug[slug]) {
      setCourse(courseBySlug[slug]);
      pushedRef.current = fromNavigation;
      if (!el.open) el.showModal();
      el.querySelector<HTMLElement>("[data-drawer-body]")?.scrollTo({ top: 0 });
    } else if (el.open) {
      el.close();
    }
  }, []);

  useEffect(() => {
    // Deep link on first load (e.g. /#course-wave-1-beginner from an old URL redirect).
    const frame = requestAnimationFrame(() => sync(false));
    const onHash = () => sync(true);
    window.addEventListener("hashchange", onHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", onHash);
    };
  }, [sync]);

  const close = useCallback(() => {
    if (pushedRef.current) {
      history.back();
    } else {
      history.replaceState(null, "", window.location.pathname + window.location.search);
      dialog.current?.close();
    }
  }, []);

  const onBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const outside =
      e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
    if (outside) close();
  };

  const index = course ? courses.indexOf(course) : -1;
  const prev = courses[(index - 1 + courses.length) % courses.length];
  const next = courses[(index + 1) % courses.length];

  // Moving between courses replaces the entry so Back still returns to the page.
  const goTo = (target: Course) => {
    history.replaceState(null, "", `${PREFIX}${target.slug}`);
    sync(pushedRef.current);
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="drawer-title"
      className="drawer"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={onBackdropClick}
    >
      {course && (
        <div className="flex h-full flex-col">
          <div className="relative h-[clamp(200px,30svh,280px)] shrink-0 overflow-hidden bg-ocean-deep text-white">
            <Image
              key={course.image}
              src={course.image}
              alt=""
              fill
              sizes="(min-width:620px) 620px, 100vw"
              className="object-cover"
              style={{ objectPosition: course.imagePosition }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[rgb(12_28_38/0.85)] via-[rgb(12_28_38/0.2)] to-[rgb(12_28_38/0.3)]"
            />
            <button
              type="button"
              onClick={close}
              aria-label="Close course details"
              className="absolute top-1.25 right-1.25 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-ink transition-transform hover:scale-105"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="absolute inset-x-0 bottom-0 px-5 py-1.25 sm:px-7">
              <span className="tag rounded-full bg-ocean-deep/75 px-3 py-2">{course.level}</span>
              <h2 id="drawer-title" className="mt-1.25 text-[clamp(1.75rem,4vw,2.4rem)] leading-tight font-medium">
                {course.name}
              </h2>
            </div>
          </div>

          <dl className="grid shrink-0 grid-cols-2 border-b border-line sm:grid-cols-4">
            {course.facts.map((f) => (
              <div key={f.label} className="border-line px-5 py-1.25 odd:border-r sm:border-r sm:last:border-r-0 sm:px-7">
                <dt className="text-[13px] tracking-[0.08em] text-mute uppercase">{f.label}</dt>
                <dd className="mt-1 text-[15px] font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div data-drawer-body className="flex-1 overflow-y-auto overscroll-contain px-5 py-1.25 sm:px-7">
            <p className="text-lg leading-relaxed text-ink-soft">{course.intro}</p>

            {course.lists.map((list) => (
              <section key={list.title} className="mt-1.25 border-t border-line pt-1.25">
                <h3 className="text-[17px] font-medium">{list.title}</h3>
                <ul className="mt-1.25 grid gap-1">
                  {list.items.map((item) => (
                    <li key={item} className="flex items-start gap-1.25 text-[15px] leading-snug text-ink-soft">
                      <Check className="mt-0.5 size-4 shrink-0 text-ocean" strokeWidth={2.25} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            {course.schedule && (
              <section className="mt-1.25 rounded-xl bg-mist p-1.25">
                <h3 className="text-[17px] font-medium">{course.schedule.title}</h3>
                <ul className="mt-1 divide-y divide-line">
                  {course.schedule.rows.map((row) => (
                    <li key={row.time} className="flex gap-1.25 py-1.25 text-[15px]">
                      <span className="w-14 shrink-0 font-medium text-ocean">{row.time}</span>
                      <span className="text-ink-soft">{row.label}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <nav aria-label="Other courses" className="mt-1.25 flex items-center justify-between gap-1.25 border-t border-line text-[15px]">
              <button type="button" onClick={() => goTo(prev)} className="inline-flex min-h-11 cursor-pointer items-center gap-1.25 text-mute hover:text-ink">
                <ArrowLeft className="size-4" aria-hidden="true" /> {prev.level.startsWith("Wave") ? prev.level : prev.name}
              </button>
              <button type="button" onClick={() => goTo(next)} className="inline-flex min-h-11 cursor-pointer items-center gap-1.25 text-mute hover:text-ink">
                {next.level.startsWith("Wave") ? next.level : next.name} <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-1.25 border-t border-line bg-white px-5 pt-1.25 pb-[max(5px,env(safe-area-inset-bottom))] sm:px-7">
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(courseTitle(course))}`}
              aria-label="Email us about this course"
              className="grid size-12 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-mist"
            >
              <Mail className="size-5" aria-hidden="true" />
            </a>
            <a
              href={whatsappLink(`Hi Freediving Amed! I'd like to book the ${courseTitle(course)}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("primary", "flex-1")}
            >
              <WhatsAppIcon className="size-5" /> Book on WhatsApp
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}

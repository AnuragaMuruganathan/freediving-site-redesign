"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { courses } from "@/lib/courses";
import { nav, site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/Button";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

const sectionIds = ["top", "why", "courses", ...nav.map((n) => n.id)];

function useActiveSection() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Header() {
  const active = useActiveSection();
  const [megaOpen, setMegaOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const megaButton = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);

  const hoverOpenedAt = useRef(0);

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    if (hoverOpenedAt.current === 0) hoverOpenedAt.current = Date.now();
    setMegaOpen(true);
  };
  const closeMega = () => {
    hoverOpenedAt.current = 0;
    setMegaOpen(false);
  };
  // A click right after hover-open (same pointer movement) must not close the menu again.
  const toggleMega = () => {
    if (hoverOpenedAt.current && Date.now() - hoverOpenedAt.current < 600) return;
    if (megaOpen) closeMega();
    else {
      hoverOpenedAt.current = 1;
      setMegaOpen(true);
    }
  };
  const closeMegaSoon = () => {
    closeTimer.current = window.setTimeout(closeMega, 140);
  };

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMega();
        megaButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  // Close the sheet first so scroll lock is released, then navigate.
  const navigateFromSheet = (e: MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute("href");
    if (!href?.startsWith("#")) return;
    e.preventDefault();
    sheet.current?.close();
    requestAnimationFrame(() => {
      window.location.hash = href;
    });
  };

  const linkClass = (id: string) =>
    cn(
      "relative inline-flex min-h-11 items-center rounded-full px-3.5 text-[15px] transition-colors duration-200",
      active === id ? "text-ocean" : "text-ink-soft hover:text-ink",
    );

  return (
    <header className="sticky top-0 z-50 h-[var(--header-h)] border-b border-line bg-white">
      <div className="wrap flex h-full items-center justify-between gap-1.25">
        <a href="#top" aria-label="Freediving Amed — back to top" className="text-ocean">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden h-full items-center lg:flex">
          <div className="flex h-full items-center" onMouseEnter={openMega} onMouseLeave={closeMegaSoon}>
            <button
              ref={megaButton}
              type="button"
              aria-expanded={megaOpen}
              aria-controls="courses-menu"
              onClick={toggleMega}
              className={cn(linkClass("courses"), "inline-flex cursor-pointer items-center gap-1")}
            >
              Courses
              <ChevronDown
                aria-hidden="true"
                className={cn("size-4 transition-transform duration-200", megaOpen && "rotate-180")}
              />
            </button>
          </div>
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={linkClass(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.25">
          <a
            href={whatsappLink("Hi Freediving Amed! I'd like to book a course.")}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("primary", "h-11 px-5 max-sm:hidden")}
          >
            Book a course
          </a>
          <a
            href={whatsappLink("Hi Freediving Amed! I'd like to book a course.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book on WhatsApp"
            className="grid size-11 place-items-center rounded-full bg-ocean text-white sm:hidden"
          >
            <WhatsAppIcon className="size-5" />
          </a>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => sheet.current?.showModal()}
            className="grid size-11 cursor-pointer place-items-center rounded-full text-ink hover:bg-mist lg:hidden"
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Courses mega-menu */}
      {megaOpen && (
        <div
          id="courses-menu"
          onMouseEnter={openMega}
          onMouseLeave={closeMegaSoon}
          className="menu-in absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_24px_48px_-24px_rgb(28_58_78/0.25)] lg:block"
        >
          <div className="wrap grid grid-cols-4 gap-1 py-1.25">
            {courses.map((course) => (
              <a
                key={course.slug}
                href={`#course-${course.slug}`}
                onClick={closeMega}
                className="group flex items-center gap-1.25 rounded-xl p-1.25 transition-colors hover:bg-mist"
              >
                <span className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                  <Image src={course.image} alt="" fill sizes="64px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-ink group-hover:text-ocean">
                    {course.level.startsWith("Wave") ? `${course.level} · ${course.name}` : course.name}
                  </span>
                  <span className="block text-sm text-mute">
                    {course.duration} · {course.price}
                  </span>
                </span>
              </a>
            ))}
            <a
              href="#courses"
              onClick={closeMega}
              className="flex items-center justify-between gap-1.25 rounded-xl bg-ocean p-1.25 text-white transition-colors hover:bg-ocean-deep"
            >
              <span className="font-medium">Compare all courses</span>
              <ArrowUpRight className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      <dialog ref={sheet} aria-label="Menu" className="sheet">
        <div className="flex h-full flex-col">
          <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line px-[var(--gutter)]">
            <span className="text-ocean">
              <Logo />
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => sheet.current?.close()}
              className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-mist"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-[var(--gutter)] py-1.25">
            <ul>
              {[{ id: "courses", label: "Courses" }, ...nav].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={navigateFromSheet}
                    className="flex min-h-14 items-center justify-between border-b border-line text-2xl font-medium"
                  >
                    {item.label}
                    <ArrowUpRight className="size-5 text-mute" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-1.25 grid grid-cols-2 gap-1">
              {courses.map((course) => (
                <li key={course.slug}>
                  <a
                    href={`#course-${course.slug}`}
                    onClick={navigateFromSheet}
                    className="block rounded-xl bg-mist p-1.25"
                  >
                    <span className="block text-[15px] font-medium">
                      {course.level.startsWith("Wave") ? course.level : course.name}
                    </span>
                    <span className="block text-[13px] text-mute">{course.duration}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex shrink-0 items-center gap-1.25 border-t border-line px-[var(--gutter)] pt-1.25 pb-[max(5px,env(safe-area-inset-bottom))]">
            <a
              href={whatsappLink("Hi Freediving Amed! I'd like to book a course.")}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("primary", "flex-1")}
            >
              <WhatsAppIcon className="size-5" /> Book on WhatsApp
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid size-12 place-items-center rounded-full border border-line"
            >
              <InstagramIcon className="size-5" />
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}

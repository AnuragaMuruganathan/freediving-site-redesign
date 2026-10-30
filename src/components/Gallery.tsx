"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/lib/gallery";

/** Auto-scrolling photo strip; any photo opens a lightbox (arrow keys, buttons or swipe). */
export function Gallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = useCallback((delta: number) => {
    setIndex((i) => (i + delta + photos.length) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!el.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const onSwipeEnd = (e: PointerEvent) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  const photo = photos[index];

  return (
    <>
      <div className="marquee no-scrollbar h-full overflow-hidden">
        <ul className="marquee-track flex h-full w-max gap-1">
          {[0, 1].map((copy) =>
            photos.map((p, i) => (
              <li key={`${copy}-${p.src}`} className="h-full" aria-hidden={copy === 1 || undefined}>
                <button
                  type="button"
                  tabIndex={copy === 1 ? -1 : undefined}
                  onClick={() => open(i)}
                  aria-label={`View photo: ${p.alt}`}
                  className="group relative block h-full cursor-zoom-in overflow-hidden rounded-xl"
                  style={{ aspectRatio: `${Math.min(Math.max(p.width / p.height, 0.7), 1.6)}` }}
                >
                  <Image
                    src={p.src}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 320px, 200px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              </li>
            )),
          )}
        </ul>
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        className="lightbox"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="pointer-events-none relative flex h-full w-full items-center justify-center p-4 sm:p-12">
          <div
            className="pointer-events-auto relative h-full max-h-[86dvh] w-full max-w-6xl touch-pan-y"
            onPointerDown={(e) => (swipeStart.current = e.clientX)}
            onPointerUp={onSwipeEnd}
            onPointerCancel={() => (swipeStart.current = null)}
          >
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width:1200px) 1152px, 100vw"
              draggable={false}
              className="object-contain select-none"
            />
          </div>
          <p className="pointer-events-auto absolute bottom-4 left-1/2 w-max max-w-[80vw] -translate-x-1/2 text-center text-sm text-white/80">
            {photo.alt}
          </p>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            className="pointer-events-auto absolute top-4 right-4 grid size-12 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => step(-1)}
            className="pointer-events-auto absolute left-3 grid size-12 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => step(1)}
            className="pointer-events-auto absolute right-3 grid size-12 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
          >
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  );
}

"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { GalleryThumbnailStrip, GalleryViewerNavigation } from "@/components/gallery/viewer-controls";
import { galleryPhotos } from "@/lib/gallery/photos";

export const specialties = [
  {
    name: "Portraits",
    cover: "Blue on blue",
    focus: "50% 19%",
    detail: "Studio & location",
    technique: "Studio lighting"
  },
  {
    name: "Maternity",
    cover: "Last light",
    focus: "45% 15%",
    detail: "Solo & with your partner",
    technique: "Movement"
  },
  {
    name: "Commercial",
    cover: "Beacon Hill",
    focus: "15% 30%",
    detail: "Hospitality, food & brands",
    technique: "Composition"
  }
].map(service => ({
  ...service,
  photos: galleryPhotos
    .filter(photo => photo.category === service.name)
    .sort((a, b) => Number(b.title === service.cover) - Number(a.title === service.cover))
}));

export function Heading({ children }: { children: ReactNode }) {
  return (
    <header>
      <p className="mb-2 font-mono text-sm tracking-[0.06em] text-primary-700 uppercase dark:text-primary-400">
        Services
      </p>
      <h2
        id="services-heading"
        className="font-heading text-4xl leading-[1.06] font-medium tracking-tight text-balance text-gray-900 sm:text-5xl lg:text-6xl dark:text-gray-50"
      >
        {children}
      </h2>
    </header>
  );
}

export function GalleryLink({ className }: { className?: string }) {
  return (
    <Link
      href="/gallery"
      className={`group inline-flex min-h-11 shrink-0 touch-manipulation items-center gap-1.5 pl-0.5 text-sm font-medium text-gray-900 transition-[color,text-decoration-color,transform] duration-150 ease-out hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900 motion-safe:active:scale-[0.97] sm:text-base dark:text-gray-50 dark:focus-visible:outline-gray-100 ${className ?? ""}`}
    >
      View gallery
      <ArrowUpRight aria-hidden size={18} className="-mr-0.5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
    </Link>
  );
}

export function Series({
  specialty: { name, photos, focus },
  children,
  sizes
}: {
  specialty: (typeof specialties)[number];
  children?: ReactNode;
  sizes: string;
}) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const cover = photos[0];

  return (
    <>
      <button
        type="button"
        aria-label={`View series: ${name}`}
        aria-haspopup="dialog"
        className="group relative flex size-full cursor-pointer touch-manipulation items-end justify-between gap-2 overflow-hidden rounded-md bg-neutral-800 p-5 text-left text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:p-6 lg:p-8 dark:focus-visible:outline-white"
        onClick={() => {
          setIndex(0);
          viewer.current?.showModal();
        }}
      >
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes={sizes}
          placeholder="blur"
          style={{ objectPosition: focus }}
          className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out-strong motion-safe:group-hover:scale-[1.025]"
        />
        <span aria-hidden className="absolute inset-0 rounded-[inherit] ring-1 ring-black/10 ring-inset dark:ring-white/10" />
        {children}
        <span className="relative ml-auto grid size-11 shrink-0 place-items-center rounded-full border border-white/60 bg-black/35 transition-colors duration-150 group-hover:bg-white group-hover:text-black motion-safe:group-active:scale-[0.97]">
          <Plus aria-hidden size={22} strokeWidth={1.5} />
        </span>
      </button>
      <dialog
        ref={viewer}
        aria-label={`${name} series`}
        onClose={() => setIndex(null)}
        onKeyDown={event => {
          if (event.key === "Escape") {
            event.preventDefault();
            viewer.current?.close();
          }
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            const step = event.key === "ArrowRight" ? 1 : -1;
            setIndex(i => ((i ?? 0) + step + photos.length) % photos.length);
          }
        }}
        className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none flex-col bg-black p-4 text-white backdrop:bg-black open:flex sm:p-6 [html:has(&[open])]:overflow-hidden"
      >
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-heading text-2xl">{name}</h3>
          <button
            type="button"
            aria-label="Close photographs"
            onClick={() => viewer.current?.close()}
            className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/15"
          >
            <X aria-hidden size={22} />
          </button>
        </div>
        {index !== null && (
          <>
            <div className="relative min-h-0 flex-1">
              <Image src={photos[index].src} alt={photos[index].alt} fill sizes="100vw" loading="eager" className="object-contain" />
            </div>
            <GalleryViewerNavigation items={photos} index={index} onSelect={setIndex} />
            <GalleryThumbnailStrip items={photos} index={index} onSelect={setIndex} />
          </>
        )}
      </dialog>
    </>
  );
}
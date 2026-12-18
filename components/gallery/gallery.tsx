"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { Title } from "@aomdev/ui";
import {
  galleryCategories,
  galleryPhotos,
  type GalleryCategory
} from "@/lib/gallery/photos";
import { MosaicGrid } from "./mosaic-grid";
import { GalleryThumbnailStrip, GalleryViewerNavigation } from "./viewer-controls";

export function Gallery() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [index, setIndex] = useState(0);
  const [viewing, setViewing] = useState(false);
  const viewer = useRef<HTMLDialogElement>(null);

  const items =
    category === "All" ? galleryPhotos : galleryPhotos.filter(photo => photo.category === category);
  const photo = items[index];

  function openAt(i: number) {
    setIndex(i);
    setViewing(true);
    viewer.current?.showModal();
  }

  return (
    <div className="w-full">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 sm:mb-10">
        <div className="space-y-2">
          <Title
            order={1}
            className="font-mono text-base uppercase text-primary-500 dark:text-primary-400"
          >
            Gallery
          </Title>
          <p className="font-heading text-5xl font-medium tracking-tight text-gray-900 sm:text-6xl dark:text-gray-50">
            Our work
            <sup
              className="ml-2 top-2 align-top font-mono text-sm tracking-normal tabular-nums text-gray-600 dark:text-gray-300"
              aria-live="polite"
            >
              {items.length}
              <span className="sr-only"> photographs</span>
            </sup>
          </p>
        </div>
        <div
          role="group"
          aria-label="Filter photographs"
          className="flex w-full flex-wrap justify-between gap-x-1 text-xs font-medium min-[400px]:text-sm sm:w-auto sm:gap-x-6"
        >
          {galleryCategories.map(name => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              className="min-h-11 min-w-11 cursor-pointer touch-manipulation border-b-2 border-transparent text-gray-600 transition-colors duration-150 ease-out hover:text-gray-900 aria-pressed:border-current aria-pressed:text-gray-900 focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-2 dark:text-gray-300 dark:hover:text-white dark:aria-pressed:text-white"
              onClick={() => {
                if (name !== category) {
                  setCategory(name);
                  setIndex(0);
                }
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </header>

      <MosaicGrid items={items} onOpen={openAt} />

      <dialog
        ref={viewer}
        aria-label="Full photograph"
        onClose={() => setViewing(false)}
        className="fixed inset-0 m-auto hidden h-dvh max-h-none w-screen max-w-none bg-black p-4 text-white backdrop:bg-black open:flex open:flex-col sm:p-6 [html:has(&[open])]:overflow-hidden"
        onKeyDown={event => {
          if (event.key === "ArrowRight") setIndex(i => (i + 1) % items.length);
          if (event.key === "ArrowLeft") setIndex(i => (i + items.length - 1) % items.length);
          if (event.key === "Escape") viewer.current?.close();
        }}
      >
        <button
          type="button"
          aria-label="Close photograph"
          onClick={() => viewer.current?.close()}
          className="mb-2 grid size-11 shrink-0 cursor-pointer place-items-center self-end rounded-full hover:bg-white/15"
        >
          <X aria-hidden size={22} />
        </button>
        <div className="relative min-h-0 flex-1">
          {viewing && photo && (
            <Image
              key={photo.src.src}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
              loading="eager"
              className="object-contain"
            />
          )}
        </div>
        {viewing && photo && (
          <>
            <GalleryViewerNavigation items={items} index={index} onSelect={setIndex} />
            <GalleryThumbnailStrip items={items} index={index} onSelect={setIndex} />
          </>
        )}
      </dialog>
    </div>
  );
}
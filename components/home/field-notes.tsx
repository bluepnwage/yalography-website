"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { formatGalleryIndex } from "@/lib/gallery/photos";
import { FieldNotesGallery } from "./field-notes-gallery";
import { GalleryLink, Heading, specialties } from "./services-specialties";

export const FIELD_NOTES_SERVICES_DESCRIPTION =
  "Capturing the moments that matter most. I specialize in maternity sessions that celebrate the beauty of pregnancy, timeless portrait photography that tells your unique story, and impactful commercial shots that elevate your brand. With a passion for creativity and an eye for detail, I deliver memorable images and bring your vision to life through the lens.";

const specialtyTabClass =
  "group flex min-h-11 min-w-11 flex-1 basis-0 cursor-pointer touch-manipulation items-center justify-center gap-5 border-b-2 border-transparent px-2 text-sm font-medium text-gray-600 transition-[color,border-color,transform] duration-150 ease-out hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 aria-pressed:border-current aria-pressed:text-gray-900 motion-safe:active:scale-[0.97] sm:text-lg md:w-full md:flex-none md:basis-auto md:justify-start md:px-0 md:py-5 md:font-heading md:text-3xl md:tracking-tight md:not-last:border-b md:not-last:border-black/15 lg:text-4xl dark:text-gray-300 dark:hover:text-white dark:focus-visible:outline-gray-100 dark:aria-pressed:text-white dark:md:not-last:border-white/20";

export function FieldNotes({ actions }: { actions?: ReactNode }) {
  const [active, setActive] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const service = specialties[active];

  useEffect(() => {
    setPhotoIndex(0);
  }, [active]);

  return (
    <section
      className="isolate grid w-full items-center gap-y-8 md:grid-cols-[5fr_6fr] md:gap-x-[7%] md:gap-y-0"
      aria-labelledby="services-heading"
    >
      <div className="md:self-end md:pb-8 lg:pb-12">
        <Heading>What I shoot</Heading>
      </div>
      <div
        role="group"
        aria-label="Choose a specialty"
        className="flex justify-between border-b border-black/15 md:block md:border-y dark:border-white/20"
      >
        {specialties.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === active}
            aria-controls="field-notes-gallery"
            onClick={() => setActive(i)}
            className={specialtyTabClass}
          >
            <span
              aria-hidden
              className="hidden font-mono text-sm tracking-normal tabular-nums group-aria-pressed:text-primary-700 md:block dark:group-aria-pressed:text-primary-400"
            >
              {formatGalleryIndex(i + 1)}
            </span>
            {name}
            <ArrowRight
              aria-hidden
              strokeWidth={1.5}
              className="ml-auto hidden opacity-0 motion-safe:transition-opacity motion-safe:duration-150 motion-safe:ease-out group-aria-pressed:opacity-100 md:block"
            />
          </button>
        ))}
      </div>
      <figure className="min-w-0 md:col-start-2 md:row-span-3 md:row-start-1" aria-labelledby="field-notes-gallery-label">
        <figcaption id="field-notes-gallery-label" className="sr-only">
          {service.name} photographs
        </figcaption>
        <div
          id="field-notes-gallery"
          className="aspect-[5/4] md:aspect-auto md:h-[clamp(32rem,calc(100svh-16rem),48rem)]"
        >
          <FieldNotesGallery
            specialty={service}
            index={photoIndex}
            onIndexChange={setPhotoIndex}
            sizes={
              service.photos[0].src.width > service.photos[0].src.height
                ? "(min-width: 768px) clamp(768px, 150svh - 384px, 1152px), 110vw"
                : "(min-width: 1570px) 735px, (min-width: 768px) 47vw, 92vw"
            }
          />
        </div>
      </figure>
      <div className="self-start md:min-h-[11.5rem] md:pt-7 lg:min-h-[12rem]">
        <p
          id="field-notes-description"
          className="max-w-[46ch] leading-relaxed text-pretty text-gray-700 lg:text-lg dark:text-gray-200"
        >
          {FIELD_NOTES_SERVICES_DESCRIPTION}
        </p>
        <div className="mt-3 flex flex-col gap-3 md:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
          <GalleryLink />
          {actions}
        </div>
      </div>
    </section>
  );
}
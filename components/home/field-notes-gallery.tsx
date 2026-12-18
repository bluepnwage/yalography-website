"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { AnimatePresence, motion, useReducedMotion, type Transition, type Variants } from "framer-motion";
import { GalleryThumbnailStrip } from "@/components/gallery/viewer-controls";
import type { specialties } from "./services-specialties";

const AUTO_MS = 5600;
const SLIDE_SPRING_S = 0.5;
const SLIDE_BLUR_PX = 12;
/** Keep a hair of blur so the filter compositor layer never drops at rest. */
const REST_BLUR = "blur(0.01px)";

const slideSpring = (instant: boolean): Transition =>
  instant
    ? { duration: 0 }
    : { type: "spring", visualDuration: SLIDE_SPRING_S, bounce: 0 };

type Specialty = (typeof specialties)[number];

function slideDirection(from: number, to: number, length: number) {
  if (from === to) return 1;
  if (from === length - 1 && to === 0) return 1;
  if (from === 0 && to === length - 1) return -1;
  return to > from ? 1 : -1;
}

export function FieldNotesGallery({
  specialty: { photos, focus, name: specialtyName },
  sizes,
  index,
  onIndexChange
}: {
  specialty: Specialty;
  sizes: string;
  index: number;
  onIndexChange: Dispatch<SetStateAction<number>>;
}) {
  const reducedMotion = useReducedMotion();
  const photo = photos[index];
  const frame = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [instantImage, setInstantImage] = useState(false);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (next: number, instant = false) => {
      if (next === index) return;
      setDirection(slideDirection(index, next, photos.length));
      setInstantImage(instant);
      onIndexChange(next);
    },
    [index, onIndexChange, photos.length]
  );

  const advance = useCallback(() => {
    setDirection(1);
    setInstantImage(false);
    onIndexChange(i => (i + 1) % photos.length);
  }, [onIndexChange, photos.length]);

  useEffect(() => {
    if (reducedMotion || paused || photos.length < 2) return;
    const timer = window.setInterval(advance, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [advance, paused, photos.length, reducedMotion, specialtyName]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("[role='group'][aria-label='Choose a specialty']")) return;
      if (!(target instanceof HTMLElement && target.closest("[data-field-notes-gallery]"))) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo((index + 1) % photos.length, true);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo((index + photos.length - 1) % photos.length, true);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [goTo, index, photos.length]);

  const skipSlide = instantImage || reducedMotion === true;
  const transition = slideSpring(skipSlide);
  const restBlur = skipSlide ? "blur(0px)" : REST_BLUR;
  const moveBlur = skipSlide ? "blur(0px)" : `blur(${SLIDE_BLUR_PX}px)`;

  const slide: Variants = {
    enter: (dir: number) => ({
      x: skipSlide ? 0 : dir > 0 ? "100%" : "-100%",
      z: 0,
      transition
    }),
    center: { x: 0, z: 0, transition },
    exit: (dir: number) => ({
      x: skipSlide ? 0 : dir > 0 ? "-100%" : "100%",
      z: 0,
      transition
    })
  };

  const blur: Variants = {
    enter: { filter: moveBlur, transition },
    center: { filter: restBlur, transition },
    exit: { filter: moveBlur, transition }
  };

  return (
    <div
      ref={frame}
      data-field-notes-gallery
      tabIndex={0}
      className="flex size-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 dark:focus-visible:outline-gray-100"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={event => {
        if (!frame.current?.contains(event.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-md bg-neutral-900">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={photo.src.src}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 z-10 [backface-visibility:hidden] will-change-transform"
          >
            <motion.div
              custom={direction}
              variants={blur}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={sizes}
                placeholder="blur"
                priority={index === 0}
                style={{ objectPosition: focus }}
                className="object-cover"
              />
              <span aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-black/10 ring-inset dark:ring-white/10" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <GalleryThumbnailStrip
        items={photos}
        index={index}
        onSelect={i => goTo(i)}
        className="mt-3 shrink-0 text-gray-900 dark:text-white"
        scrollBehavior={reducedMotion ? "instant" : "smooth"}
        thumbnailButtonClassName="motion-safe:active:scale-[0.97] motion-safe:transition-transform aria-selected:ring-offset-white dark:aria-selected:ring-offset-neutral-950"
      />
    </div>
  );
}
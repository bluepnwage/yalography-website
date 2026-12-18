import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { formatGalleryIndex, type GalleryPhoto } from "@/lib/gallery/photos";

type ViewerControlsProps = {
  items: GalleryPhoto[];
  index: number;
  onSelect: (index: number) => void;
};

export function GalleryViewerNavigation({ items, index, onSelect }: ViewerControlsProps) {
  const button =
    "grid size-11 shrink-0 place-items-center rounded-full border border-current/25 hover:bg-current/10";

  return (
    <div className="mx-auto mt-4 flex w-full max-w-xl items-center justify-between gap-3">
      <button
        type="button"
        className={button}
        aria-label="Previous photograph"
        onClick={() => onSelect((index + items.length - 1) % items.length)}
      >
        <ArrowLeft aria-hidden size={20} />
      </button>
      <div
        aria-live="polite"
        aria-atomic="true"
        className="flex flex-col items-center justify-center gap-x-4 gap-y-1 text-center sm:flex-row sm:items-baseline"
      >
        <span className="font-heading text-xl font-medium">{items[index].title}</span>
        <span className="font-mono text-sm tabular-nums opacity-75">
          {formatGalleryIndex(index + 1)} / {formatGalleryIndex(items.length)}
        </span>
      </div>
      <button
        type="button"
        className={button}
        aria-label="Next photograph"
        onClick={() => onSelect((index + 1) % items.length)}
      >
        <ArrowRight aria-hidden size={20} />
      </button>
    </div>
  );
}

export function GalleryThumbnailStrip({
  items,
  index,
  onSelect,
  className = "mt-3",
  scrollBehavior = "auto",
  thumbnailButtonClassName = "aria-selected:ring-offset-black"
}: ViewerControlsProps & {
  className?: string;
  scrollBehavior?: ScrollBehavior;
  thumbnailButtonClassName?: string;
}) {
  const strip = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const rail = strip.current;
    const thumb = rail?.children[index] as HTMLElement | undefined;
    if (!rail || !thumb) return;
    const target = thumb.offsetLeft - (rail.clientWidth - thumb.clientWidth) / 2;
    rail.scrollTo({ left: target, behavior: scrollBehavior });
  }, [index, items.length, scrollBehavior]);

  return (
    <div className={`flex w-full justify-center ${className}`}>
      <div
        ref={strip}
        role="tablist"
        aria-label="Photographs"
        className="relative flex w-max max-w-full gap-2 overflow-x-auto overscroll-x-contain p-1.5 [scrollbar-width:thin]"
      >
        {items.map((item, i) => (
          <button
            key={item.src.src}
            type="button"
            role="tab"
            aria-selected={index === i}
            aria-label={`Show ${item.title}`}
            onClick={() => onSelect(i)}
            className={`relative size-12 shrink-0 rounded-sm opacity-60 transition-opacity duration-150 ease-out hover:opacity-100 aria-selected:opacity-100 aria-selected:ring-2 aria-selected:ring-current aria-selected:ring-offset-2 sm:size-14 ${thumbnailButtonClassName}`}
          >
            <Image
              src={item.src}
              alt=""
              fill
              sizes="56px"
              style={{ objectPosition: item.focus }}
              className="rounded-sm object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
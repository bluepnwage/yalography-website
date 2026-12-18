import { GalleryPhotoFrame } from "./gallery-photo";
import type { GalleryPhoto } from "@/lib/gallery/photos";

type MosaicGridProps = {
  items: GalleryPhoto[];
  onOpen: (index: number) => void;
};

export function MosaicGrid({ items, onOpen }: MosaicGridProps) {
  return (
    <div className="grid w-full auto-rows-[34vw] grid-cols-2 gap-2 sm:auto-rows-[min(17vw,296px)] sm:grid-cols-4 sm:gap-3">
      {items.map((photo, i) => {
        const mobileWide = i % 4 === 0;
        const desktopWide = i % 8 === 0 || i % 8 === 5;
        return (
          <button
            key={photo.src.src}
            type="button"
            aria-haspopup="dialog"
            aria-label={`Open ${photo.title}: ${photo.alt}`}
            onClick={() => onOpen(i)}
            className={`group relative block h-full min-h-0 w-full min-w-0 cursor-zoom-in rounded-md ${i % 4 < 2 ? "row-span-2" : ""}
              ${mobileWide ? "col-span-2" : ""} ${desktopWide ? "sm:col-span-2" : "sm:col-span-1"}`}
          >
            <GalleryPhotoFrame
              photo={photo}
              priority={i === 0}
              sizes={`(max-width: 639px) ${mobileWide ? "92vw" : "46vw"}, ${desktopWide ? "46vw" : "23vw"}`}
            />
          </button>
        );
      })}
    </div>
  );
}
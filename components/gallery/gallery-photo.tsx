import Image from "next/image";
import type { GalleryPhoto } from "@/lib/gallery/photos";

export function GalleryPhotoFrame({
  photo,
  sizes,
  priority
}: {
  photo: GalleryPhoto;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <span className="absolute inset-0 overflow-hidden rounded-md bg-neutral-100 dark:bg-neutral-800 after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-black/10 dark:after:inset-ring-white/10">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        placeholder="blur"
        style={{ objectPosition: photo.focus }}
        className="object-cover motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:scale-[1.025]"
      />
    </span>
  );
}
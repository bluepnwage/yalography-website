import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookSession } from "@/components/book-session/book-session";
import { galleryPhotos } from "@/lib/gallery/photos";

const photo = galleryPhotos.find(item => item.title === "Beacon Hill")!;

export function HomeHero() {
  return (
    <header className="relative isolate mb-[var(--site-section-gap-tight)] flex min-h-[calc(100svh-var(--site-header-height))] items-end overflow-hidden bg-black text-white">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="max(100vw, 150svh)"
        priority
        placeholder="blur"
        className="object-cover"
        style={{ objectPosition: photo.focus ?? "45% 50%" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,black_15%,rgb(0_0_0/0.58)_45%,transparent_64%)] md:bg-[linear-gradient(90deg,rgb(0_0_0/0.72),rgb(0_0_0/0.48)_36%,transparent_57%),linear-gradient(to_top,rgb(0_0_0/0.76),transparent_45%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(6rem,22svh,14rem)] bg-[linear-gradient(to_bottom,transparent_0%,rgb(0_0_0/0.55)_42%,black_100%)]"
      />
      <div className="site-container relative pb-20 pt-[44svh] md:pb-[clamp(4rem,10svh,8rem)] md:pt-32">
        <h1 className="font-heading text-[clamp(2.75rem,14vw,5.5rem)] font-medium leading-[0.96] tracking-[-0.045em] text-balance md:text-[clamp(4rem,9vw,7.5rem)]">
          Yalography
        </h1>
        <p className="mt-5 max-w-[48ch] text-pretty leading-relaxed text-white/95 lg:text-lg">
          Portrait, maternity, and commercial photography across St. Martin — with Yasmino, in the studio or
          on location.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <BookSession buttonSize="lg" />
          <Link
            href="/gallery"
            className="inline-flex min-h-11 touch-manipulation items-center gap-1.5 font-medium underline-offset-4 transition-[color,text-decoration-color,transform] duration-150 ease-out hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:active:scale-[0.97]"
          >
            View gallery <ArrowUpRight aria-hidden size={18} />
          </Link>
        </div>
      </div>
    </header>
  );
}
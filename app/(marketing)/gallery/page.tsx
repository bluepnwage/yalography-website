import { Section } from "@/components/shared";
import { Gallery } from "@/components/gallery/gallery";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Portraits, fashion, maternity, and commercial photography from Yalography — St. Martin and beyond."
};

export default function GalleryPage() {
  return (
    <Section margin={false} className="site-container mb-36 items-stretch pt-7 sm:pt-10">
      <Gallery />
    </Section>
  );
}
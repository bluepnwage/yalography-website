import Image, { type StaticImageData } from "next/image";
import { Section } from "@/components/shared";
import yasmino from "@/public/yalo-2.jpg";
import coast from "@/public/slideshow/dress-lg.webp";
import couple from "@/public/services/portrait/qvdgwwtziuqlxakxinz7-lg.webp";
import { AboutLink } from "./about-link";

function Frame({ photo, position }: { photo: StaticImageData; position: string }) {
  return (
    <span className="relative mx-[0.06em] inline-block h-[0.95em] w-[1.85em] overflow-hidden rounded-md align-[-0.12em] outline -outline-offset-1 outline-black/10 dark:outline-white/10">
      <Image
        src={photo}
        alt=""
        fill
        sizes="(min-width: 1024px) 160px, 100px"
        style={{ objectPosition: position }}
        className="object-cover"
      />
    </span>
  );
}

export function Story() {
  return (
    <Section aria-labelledby="story-title">
      <div className="site-container py-5 text-center text-gray-900 md:py-12 dark:text-gray-50">
        <h2 id="story-title" className="mb-6 font-mono text-sm tracking-wider text-primary-700 uppercase md:mb-9 dark:text-primary-400">
          About Yalography
        </h2>
        <p className="mx-auto max-w-[18em] font-heading text-[clamp(2rem,5.25vw,5rem)] leading-[1.17] font-medium tracking-[-0.035em] text-balance">
          <span className="block">
            I picked up a camera for the{" "}
            <span className="whitespace-nowrap"><Frame photo={coast} position="50% 50%" /> scenery.</span>
          </span>{" "}
          <span className="block">
            I kept taking photos for the{" "}
            <span className="whitespace-nowrap"><Frame photo={couple} position="50% 8%" /> people.</span>
          </span>
        </p>
        <div className="mx-auto mt-9 flex max-w-[34rem] flex-col items-center gap-4 sm:mt-12 sm:flex-row sm:gap-6 sm:text-start">
          <Image
            src={yasmino}
            alt="Yasmino, the photographer behind Yalography"
            sizes="112px"
            className="h-28 w-24 shrink-0 rounded-md object-cover object-[50%_20%] outline -outline-offset-1 outline-black/10 sm:h-36 sm:w-28 dark:outline-white/10"
          />
          <div>
            <p className="leading-relaxed text-pretty text-gray-700 lg:text-lg dark:text-gray-200">
              I’m Yasmino. For 12 years I’ve photographed people across St. Martin, from couples on
              their wedding day to chefs at the SXM Food Festival.
            </p>
            <div className="mt-2">
              <AboutLink />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

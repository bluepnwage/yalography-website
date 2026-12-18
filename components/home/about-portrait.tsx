import type { CSSProperties } from "react";
import Image from "next/image";
import { Section } from "@/components/shared";
import photographer from "@/public/yasmino-lg.jpg";
import { AboutMoreLink } from "./about-more-link";

const portraitImageMask = {
  WebkitMaskImage: [
    "linear-gradient(to right, transparent, black 22%, black 78%, transparent)",
    "linear-gradient(to bottom, transparent, black 16%, black 70%, transparent)"
  ].join(", "),
  maskImage: [
    "linear-gradient(to right, transparent, black 22%, black 78%, transparent)",
    "linear-gradient(to bottom, transparent, black 16%, black 70%, transparent)"
  ].join(", "),
  maskComposite: "intersect"
} as const;

const stats = [
  ["5,000", "Photos"],
  ["300", "Projects"],
  ["500", "Clients"]
] as const;

export function AboutPortrait() {
  return (
    <Section margin="page" aria-labelledby="about-portrait-title">
      <div className="site-container grid overflow-hidden rounded-md bg-black text-white md:grid-cols-[46fr_54fr]">
        <div className="relative isolate h-[min(85vw,26rem)] bg-black md:h-auto md:min-h-[clamp(32rem,46vw,43rem)]">
          <Image
            src={photographer}
            alt="Yasmino holding his camera"
            fill
            sizes="(min-width: 1640px) 690px, (min-width: 768px) 42vw, 92vw"
            placeholder="blur"
            className="object-cover object-top"
            style={portraitImageMask as CSSProperties}
          />
        </div>
        <div className="relative z-10 max-md:-mt-8 self-center px-5 pb-9 sm:px-10 md:mt-0 md:py-12 md:ps-[6%] md:pe-[10%] lg:py-16">
          <p className="mb-2 font-mono text-sm tracking-[0.06em] text-primary-500 uppercase dark:text-primary-400">
            About Yalography
          </p>
          <h2
            id="about-portrait-title"
            className="font-heading text-4xl leading-[1.08] font-medium tracking-[-0.02em] text-balance sm:text-5xl sm:tracking-tight lg:text-6xl xl:text-7xl"
          >
            I’m Yasmino.
          </h2>
          <p className="mt-4 max-w-[50ch] leading-loose text-pretty text-gray-100 lg:text-lg">
            I’m a self-taught photographer based in St. Martin. Over the past 12 years, my photography
            journey has been one of learning and growth, from honing my craft alongside photographers,
            models, and creative directors to collaborating with brands and covering events like
            weddings and the SXM Food Festival.
          </p>
          <div className="mt-5">
            <AboutMoreLink className="text-gray-100" />
          </div>
          <dl className="@container mt-8 flex w-full max-w-xl justify-between gap-2 sm:gap-0 lg:mt-10">
            {stats.map(([value, label]) => (
              <div
                key={label}
                className="flex min-w-0 flex-1 flex-col-reverse items-center gap-1.5 text-center not-first:border-s not-first:border-white/15 not-first:ps-[clamp(0.5rem,5cqi,1.75rem)] sm:items-start sm:gap-2 sm:text-start"
              >
                <dt className="max-w-[9ch] font-mono text-[0.6875rem] leading-snug tracking-[0.06em] text-balance text-gray-300 uppercase @md:text-xs">
                  {label}
                </dt>
                <dd className="font-heading text-[clamp(1.375rem,9.5cqi,3.5rem)] leading-none font-bold tracking-[-0.04em] whitespace-nowrap text-primary-500 tabular-nums dark:text-primary-400">
                  {value}
                  <span
                    aria-hidden
                    className="ms-px align-super text-[0.5em] leading-none font-medium"
                  >
                    +
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
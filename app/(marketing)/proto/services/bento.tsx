import { GalleryLink, Heading, Series, specialties } from "./specialties";

export function Bento() {
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 sm:mb-8">
        <Heading>What I shoot</Heading>
        <GalleryLink />
      </div>
      <div className="grid gap-3 md:h-[clamp(30rem,calc(100svh-20rem),48rem)] md:grid-cols-[5fr_6fr] md:grid-rows-2 lg:gap-4">
        {specialties.map((service, index) => (
          <div
            key={service.name}
            className={index === 0 ? "aspect-[5/4] md:row-span-2 md:aspect-auto" : "aspect-[16/10] md:aspect-auto"}
          >
            <Series specialty={service} sizes="(min-width: 1570px) 790px, (min-width: 768px) 50vw, 92vw">
              <span aria-hidden className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 via-35% to-transparent to-75%" />
              <span className="relative">
                <span className="block font-heading text-3xl leading-tight font-medium tracking-tight sm:text-4xl lg:text-[2.625rem]">
                  {service.name}
                </span>
                <span className="mt-1 block text-sm text-pretty text-white/90 sm:text-base">{service.detail}</span>
              </span>
            </Series>
          </div>
        ))}
      </div>
    </section>
  );
}

import Link from "next/link";
import { Title } from "@aomdev/ui";
import { buttonStyles } from "@aomdev/ui/src/button/styles";
import { BlurImage } from "@/components/blur-image";
import { Stats } from "@/components/home";
import { Grid, Section } from "@/components/shared";
import photographer from "@/public/yasmino-lg.jpg";

export function Current() {
  return (
    <Section>
      <Grid className="mb-16">
        <figure
          className="relative col-span-full overflow-hidden rounded-md lg:col-span-4"
          style={{ aspectRatio: `${photographer.width} / ${photographer.height}` }}
        >
          <BlurImage
            src={photographer}
            alt="Yasmino, photographer at Yalography"
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover"
          />
        </figure>
        <div className="col-span-full lg:col-span-7 lg:p-5">
          <header className="mb-10 space-y-2">
            <Title
              order={2}
              className="font-mono text-base uppercase text-primary-500 dark:text-primary-400"
            >
              About
            </Title>
            <Title
              order={3}
              className="font-heading text-5xl font-medium text-balance text-gray-900 dark:text-gray-50"
            >
              Yalography
            </Title>
          </header>
          <p className="mb-10 text-pretty text-lg leading-loose dark:text-gray-200">
            Over the past 12 years, my photography journey has been a rollercoaster of learning and growth.
            I&apos;ve had the opportunity to learn new techniques and hone my skills, and I&apos;ve met a
            diverse range of people, from photographers and models to art directors and creative directors.
            These connections have opened doors for me, leading to collaborations with important brands and
            opportunities to attend events such as weddings and the Sxm Food Festival. Each event has been a
            unique experience that has allowed me to develop my craft and expand my portfolio. I&apos;m
            grateful for the opportunities I&apos;ve had and the people I&apos;ve met along the way, and
            I&apos;m excited to see what the next 12 years will bring.
          </p>
          <Stats />
          <Link
            href="/about"
            className={buttonStyles({
              className:
                "mx-auto block w-fit motion-safe:active:scale-[0.97] motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out lg:mx-0",
              size: "lg"
            })}
          >
            Learn more
          </Link>
        </div>
      </Grid>
    </Section>
  );
}

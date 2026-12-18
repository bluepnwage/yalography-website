import { notFound } from "next/navigation";
import { Title } from "@aomdev/ui";
import { BookSession } from "@/components/book-session/book-session";
import { FieldNotes } from "@/components/home";
import { BackgroundImage } from "@/components/home/hero-image";
import { Section } from "@/components/shared";
import { Picker } from "./picker";

export const metadata = {
  title: "Homepage About preview",
  robots: { index: false, follow: false }
};

export default async function AboutPreview({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { v } = await searchParams;

  return (
    <main>
      <BackgroundImage>
        <header className="mb-10">
          <Title
            order={1}
            className="text-center font-heading text-5xl font-bold leading-none tracking-tight text-balance text-white lg:text-8xl"
          >
            Capturing your <br />
            <span className="bg-gradient-to-tr from-tertiary-400 to-primary-500 bg-clip-text text-transparent">
              special moments
            </span>
          </Title>
        </header>
        <p className="relative mx-auto mb-10 w-11/12 text-center text-pretty text-lg leading-loose text-gray-200 lg:text-xl lg:[width:clamp(36ch,90%,70ch)]">
          Are you looking for a photographer to capture your special moments? Look no further! With my years
          of professional experience and an eye for detail, I can ensure that your photos will be of the
          highest quality and truly capture the beauty of the moment.
        </p>
        <div className="flex justify-center">
          <BookSession buttonSize="lg" />
        </div>
      </BackgroundImage>
      <div id="about" className="scroll-mt-5 lg:scroll-mt-10">
        <Picker initial={v === "2" || v === "3" ? Number(v) - 1 : 0} />
      </div>
      <Section>
        <div className="site-container">
          <FieldNotes />
        </div>
      </Section>
      <Section className="flex flex-col items-center pb-28 text-center lg:pb-36" margin={false}>
        <Title
          order={2}
          className="mb-7 font-heading text-4xl font-medium text-balance text-gray-900 dark:text-gray-50 lg:text-5xl"
        >
          Start your journey
        </Title>
        <p className="mb-8 w-11/12 text-pretty text-xl text-gray-600 dark:text-gray-200 lg:[width:clamp(36ch,90%,65ch)]">
          Ready to take the next step? Let us guide you. Book your session now and start your journey.
        </p>
        <BookSession buttonSize="md" />
      </Section>
    </main>
  );
}

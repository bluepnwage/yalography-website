//Components
import { Section } from "@/components/shared";
import { AboutPortrait, ContactSection, FieldNotes, HomeHero } from "@/components/home";

//Types
import type { Metadata } from "next";

export const metadata: Metadata = {
  description: `Preserve the beauty and memories of St. Martin with the expertise of a professional photographer.
   Specializing in capturing stunning landscapes, vibrant culture, and unforgettable moments,
    we offer professional photography services for weddings, maternity, couples, families and travelers. 
    From picturesque beaches to colorful local markets, let us create personalized and lasting memories 
    for you to cherish forever. Whether it's a special event or a milestone,
     our experienced team will help you create stunning photos that will last a lifetime.`
};

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <AboutPortrait />
      <Section margin="tight">
        <div className="site-container">
          <FieldNotes />
        </div>
      </Section>
      <ContactSection />
    </main>
  );
}
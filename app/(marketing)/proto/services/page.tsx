import { notFound } from "next/navigation";
import { Picker } from "./picker";

export const metadata = {
  title: "Services preview",
  robots: { index: false, follow: false }
};

export default async function ServicesPreview({
  searchParams
}: {
  searchParams: Promise<{ v?: string }>;
}) {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main className="site-container min-h-[calc(100svh-var(--site-header-height))] pt-7 pb-28 antialiased sm:pt-10 lg:pt-12">
      <Picker initial={(await searchParams).v === "2" ? 1 : 0} />
    </main>
  );
}

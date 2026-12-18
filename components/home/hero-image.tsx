import villa from "@/public/slideshow/villa-lg.webp";
import { BlurImage } from "../blur-image";

type PropTypes = {
  children: React.ReactNode;
};

export function BackgroundImage({ children }: PropTypes) {
  return (
    <div className="relative isolate mb-20 flex h-[calc(100svh-var(--site-header-height))] flex-col justify-center overflow-hidden border-b border-zinc-200 bg-black dark:border-zinc-700 lg:mb-48">
      <BlurImage
        priority
        src={villa}
        placeholder="blur"
        alt=""
        fill
        sizes="100vw"
        aria-hidden
        className="pointer-events-none object-cover opacity-20"
      />
      <div className="relative z-10 flex w-full flex-col items-stretch px-[max(0.75rem,env(safe-area-inset-left,0px))] pr-[max(0.75rem,env(safe-area-inset-right,0px))]">
        {children}
      </div>
    </div>
  );
}

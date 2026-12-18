import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import logo from "@/public/logo.png";
import { MobileMenu } from "./MobileMenu";
import { Admin } from "./Admin";
import { BookSession } from "./book-session/book-session";
import { SiteNavLinks } from "./site-nav-links";

export function Header() {
  return (
    <header className="sticky top-0 isolate z-30 border-b border-black/10 bg-background pt-[env(safe-area-inset-top,0px)] dark:border-white/10">
      <div className="site-container relative z-10 flex h-16 items-center justify-between gap-6">
        <div className="flex min-w-0 items-center gap-8">
          <Link
            href="/"
            className="focus-ring-site flex min-w-0 items-center gap-2.5 text-gray-950 touch-manipulation dark:text-white"
          >
            <Image
              src={logo}
              alt=""
              width={36}
              height={36}
              priority
              className="size-9 object-contain"
            />
            <span className="truncate font-heading text-lg font-medium tracking-tight">Yalography</span>
          </Link>
          <div
            aria-hidden="true"
            className="pointer-events-none hidden h-4 w-px bg-black/15 md:block dark:bg-white/15"
          />
          <nav
            aria-label="Primary"
            className="hidden md:block"
          >
            <Suspense fallback={null}>
              <SiteNavLinks variant="bar" />
            </Suspense>
          </nav>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Suspense fallback={null}>
            <Admin />
          </Suspense>
          <BookSession buttonSize="sm" />
          <Suspense fallback={null}>
            <MobileMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

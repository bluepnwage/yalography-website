import Link from "next/link";
import Image from "next/image";
import logo from "@/public/logo.png";
import { IconBrandFacebook, IconBrandInstagram } from "@tabler/icons-react";

const socials = [
  {
    label: "Facebook page",
    href: "https://www.facebook.com/yalographysxm",
    icon: IconBrandFacebook
  },
  {
    label: "Instagram page",
    href: "https://instagram.com/yalography",
    icon: IconBrandInstagram
  }
] as const;

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-background pt-12 pb-[max(3rem,env(safe-area-inset-bottom))] dark:border-white/10">
      <div className="site-container grid items-center gap-8 md:grid-cols-3 md:gap-6">
        <ul className="flex items-center justify-center gap-6 md:justify-start">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={label}
                aria-label={label}
                className="focus-ring-site relative inline-flex size-6 touch-manipulation text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground before:absolute before:inset-[-10px] before:content-['']"
              >
                <Icon
                  size={24}
                  stroke={1.5}
                  className="pointer-events-none size-6"
                />
              </a>
            </li>
          ))}
        </ul>

        <Link
          href="/"
          className="focus-ring-site flex items-center justify-center gap-2.5 justify-self-center text-foreground touch-manipulation"
        >
          <Image
            src={logo}
            alt=""
            width={32}
            height={32}
            className="size-8 object-contain"
          />
          <span className="font-heading text-lg font-medium tracking-tight">Yalography</span>
        </Link>

        <p className="text-center text-base text-muted-foreground tabular-nums md:justify-self-end md:text-right">
          © {new Date().getFullYear()} Yalography. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

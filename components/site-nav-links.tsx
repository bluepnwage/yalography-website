"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { isActivePath, siteNav } from "./site-nav";

type SiteNavLinksProps = {
  variant: "bar" | "menu";
  onNavigate?: () => void;
};

export function SiteNavLinks({ variant, onNavigate }: SiteNavLinksProps) {
  const pathname = usePathname();

  return (
    <ul
      className={cn(
        variant === "bar" && "flex items-center gap-7",
        variant === "menu" && "flex flex-col gap-1"
      )}
    >
      {siteNav.map((item, index) => {
        const active = isActivePath(pathname, item.href);
        const openDelay =
          variant === "menu"
            ? (["group-data-[open=true]/menu:delay-[40ms]", "group-data-[open=true]/menu:delay-[80ms]", "group-data-[open=true]/menu:delay-[110ms]"][
                index
              ] ?? "group-data-[open=true]/menu:delay-[140ms]")
            : "";

        return (
          <li
            key={item.href}
            className={cn(
              variant === "menu" &&
                cn(
                  "translate-y-2 opacity-0 transition-[opacity,transform] delay-0 duration-200 ease-out-strong motion-reduce:translate-y-0 motion-reduce:transition-opacity group-data-[open=true]/menu:translate-y-0 group-data-[open=true]/menu:opacity-100 group-data-[open=true]/menu:duration-300",
                  openDelay
                )
            )}
          >
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
              className={cn(
                "focus-ring-site touch-manipulation select-none",
                variant === "bar" &&
                  cn(
                    "inline-flex min-h-10 items-center font-mono text-[11px] leading-none tracking-[0.18em] uppercase text-gray-500 transition-colors duration-150 ease-out-strong hover:text-gray-900 dark:text-gray-400 dark:hover:text-white",
                    active && "text-secondary-600 dark:text-secondary-400"
                  ),
                variant === "menu" &&
                  cn(
                    "inline-flex min-h-12 items-center font-heading text-5xl font-medium tracking-tight text-gray-800 transition-colors duration-150 ease-out-strong hover:text-gray-950 dark:text-gray-200 dark:hover:text-white",
                    active && "text-secondary-600 dark:text-secondary-400"
                  )
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

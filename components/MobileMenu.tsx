"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IconMenu, IconX } from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import { SiteNavLinks } from "./site-nav-links";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const panel = (
    <div
      id={menuId}
      inert={!open}
      data-open={open}
      className="group/menu pointer-events-none invisible fixed inset-x-0 bottom-0 z-20 flex flex-col bg-background pt-10 opacity-0 overscroll-contain transition-[opacity,visibility] duration-[280ms] ease-drawer motion-reduce:transition-opacity md:hidden top-[var(--site-header-height)] pb-[max(2.5rem,env(safe-area-inset-bottom,0px))] data-[open=true]:pointer-events-auto data-[open=true]:visible data-[open=true]:opacity-100"
    >
      <nav
        aria-label="Mobile"
        className="site-container flex flex-1 flex-col"
      >
        <SiteNavLinks
          variant="menu"
          onNavigate={() => setOpen(false)}
        />
        <p
          className="mt-auto pt-12 font-mono text-[11px] tracking-[0.18em] text-gray-500 uppercase"
        >
          Saint Martin
        </p>
      </nav>
    </div>
  );

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((current) => !current)}
        className="focus-ring-site-compact relative flex size-11 items-center justify-center text-gray-800 touch-manipulation select-none transition-transform duration-150 ease-out [-webkit-touch-callout:none] active:scale-[0.97] md:hidden dark:text-gray-200"
      >
        {open ? (
          <IconX
            size={22}
            stroke={1.5}
            className="pointer-events-none"
          />
        ) : (
          <IconMenu
            size={22}
            stroke={1.5}
            className="pointer-events-none"
          />
        )}
      </button>
      {mounted ? createPortal(panel, document.body) : null}
    </>
  );
}

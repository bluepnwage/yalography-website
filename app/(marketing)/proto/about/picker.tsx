"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Current } from "./current";
import { Portrait } from "./portrait";
import { Story } from "./story";
import "./picker.css";

const variants = [
  { name: "Current", Component: Current },
  { name: "Portrait", Component: Portrait },
  { name: "Story", Component: Story }
];

export function Picker({ initial }: { initial: number }) {
  const [active, setActive] = useState(initial);
  const [revision, setRevision] = useState(0);
  const nav = useRef<HTMLElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const Variant = variants[active].Component;

  function select(index: number) {
    setActive(index);
    setRevision(value => value + 1);
    const url = new URL(location.href);
    url.searchParams.set("v", String(index + 1));
    url.hash = "about";
    history.replaceState(null, "", url);
  }

  useLayoutEffect(() => {
    document.getElementById("about")?.scrollIntoView({ behavior: "instant" });
  }, [revision]);

  useLayoutEffect(() => {
    const item = nav.current!.querySelector<HTMLElement>("[data-active]")!;
    const pill = highlight.current!;
    function measure() {
      pill.style.width = `${item.offsetWidth}px`;
      pill.style.transform = `translateX(${item.offsetLeft}px)`;
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => nav.current?.setAttribute("data-ready", ""));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.defaultPrevented) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input,textarea,select,[data-field-notes-gallery]"))) return;
      if (document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]')) return;

      const index = Number(event.key) - 1;
      if (variants[index]) select(index);
      else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const step = event.key === "ArrowRight" ? 1 : -1;
        select((active + step + variants.length) % variants.length);
      } else if (event.key.toLowerCase() === "r") setRevision(value => value + 1);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <Variant key={revision} />
      <nav ref={nav} className="proto-picker" aria-label="Prototype variants">
        <span ref={highlight} className="proto-picker-highlight" aria-hidden="true" />
        {variants.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            className="proto-picker-item"
            data-active={active === index ? "" : undefined}
            aria-current={active === index ? "true" : undefined}
            onClick={() => select(index)}
          >
            {name}
          </button>
        ))}
      </nav>
    </>
  );
}

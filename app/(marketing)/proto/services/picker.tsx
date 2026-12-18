"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Bento } from "./bento";
import { FieldNotes } from "./field-notes";
import "./picker.css";

const variants = [
  { name: "Bento", Component: Bento },
  { name: "Field Notes", Component: FieldNotes }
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
    history.replaceState(null, "", url);
  }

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
      const target = event.target;
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.defaultPrevented) return;
      if (target instanceof HTMLElement && (target.isContentEditable || target.matches("input,textarea,select"))) return;
      if (document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]')) return;
      if (event.key === "1" || event.key === "2") select(Number(event.key) - 1);
      else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        if (document.activeElement instanceof HTMLElement && document.activeElement.closest("[data-field-notes-gallery]")) {
          return;
        }
        event.preventDefault();
        select(1 - active);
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
        <span className="proto-picker-divider" aria-hidden="true" />
        <button
          type="button"
          className="proto-picker-item proto-picker-replay"
          aria-label="Replay animation (R)"
          onClick={() => setRevision(value => value + 1)}
        >
          ↻
        </button>
      </nav>
    </>
  );
}

import { useEffect, useRef, useState } from "react";

export function useMeasure() {
  const [height, setHeight] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      setHeight(entry.target.getBoundingClientRect().height);
    });
    observer.observe(element);
    return () => {
      observer.unobserve(element);
    };
  }, []);
  return [ref, height] as const;
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Preset = "rise" | "cascade" | "fade";
type MotionState = "waiting" | "shown" | undefined;

const CASCADE_STEP_MS = 80;
const CASCADE_SPAN_MS = 480;
const DURATION_MS = 700;

export default function Reveal({
  preset = "rise",
  className,
  children,
}: {
  preset?: Preset;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<MotionState>(undefined);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Content already on screen shows at rest, exactly like the site's runtime.
    const box = element.getBoundingClientRect();
    if (box.bottom > 0 && box.top < window.innerHeight) return;

    const targets =
      preset === "cascade" ? Array.from(element.children) : [element];
    if (!targets.length) return;

    const step = Math.min(
      CASCADE_STEP_MS,
      CASCADE_SPAN_MS / Math.max(1, targets.length - 1),
    );
    const maxDelay =
      preset === "cascade" ? (targets.length - 1) * step : 0;

    if (preset === "cascade") {
      targets.forEach((target, index) => {
        (target as HTMLElement).style.setProperty(
          "--motion-delay",
          `${Math.round(index * step)}ms`,
        );
      });
    }

    setState("waiting");

    let timer: number | undefined;
    const observers: IntersectionObserver[] = [];

    const show = () => {
      for (const observer of observers) observer.disconnect();
      setState("shown");
      timer = window.setTimeout(() => {
        setState(undefined);
        targets.forEach((target) =>
          (target as HTMLElement).style.removeProperty("--motion-delay"),
        );
      }, DURATION_MS + maxDelay + 100);
    };

    // Fires once the mark's top passes the viewport's bottom tenth, and a
    // second observer catches marks that never pass that line near the page end.
    observers.push(
      new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) show();
        },
        { rootMargin: "0px 0px -10% 0px" },
      ),
      new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) show();
        },
        { threshold: 0.9 },
      ),
    );
    for (const observer of observers) observer.observe(element);

    return () => {
      for (const observer of observers) observer.disconnect();
      if (timer) window.clearTimeout(timer);
      targets.forEach((target) =>
        (target as HTMLElement).style.removeProperty("--motion-delay"),
      );
    };
  }, [preset]);

  return (
    <div
      ref={ref}
      data-motion={preset}
      data-motion-state={state}
      className={className}
    >
      {children}
    </div>
  );
}

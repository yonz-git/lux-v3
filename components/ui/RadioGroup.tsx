"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef, type KeyboardEvent } from "react";

const STEP: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

const radiosIn = (group: HTMLElement) =>
  Array.from(group.querySelectorAll<HTMLElement>('[role="radio"]:not(:disabled)'));

/**
 * One choice from a set of `Chip` or `OptionRow` radios. Tab enters and leaves
 * the whole group; the arrow keys move between the choices and pick as they go,
 * as the browser's own radio buttons do. Name it with `aria-label` or
 * `aria-labelledby`.
 */
export function RadioGroup({
  children,
  ...rest
}: Omit<ComponentPropsWithoutRef<"div">, "role" | "onKeyDown">) {
  const ref = useRef<HTMLDivElement>(null);

  /* after every render, so the Tab stop follows the chosen radio */
  useEffect(() => {
    if (!ref.current) return;
    const radios = radiosIn(ref.current);
    const stop = radios.find((r) => r.getAttribute("aria-checked") === "true") ?? radios[0];
    for (const r of radios) r.tabIndex = r === stop ? 0 : -1;
  });

  const move = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = STEP[e.key];
    if (!step || e.altKey || e.ctrlKey || e.metaKey) return;
    const radios = radiosIn(e.currentTarget);
    const at = radios.indexOf(document.activeElement as HTMLElement);
    if (at === -1) return;
    e.preventDefault();
    const next = radios[(at + step + radios.length) % radios.length];
    next.focus();
    next.click();
  };

  return (
    <div {...rest} ref={ref} role="radiogroup" onKeyDown={move}>
      {children}
    </div>
  );
}

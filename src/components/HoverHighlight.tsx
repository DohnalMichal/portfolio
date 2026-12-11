"use client";

import clsx from "clsx";
import { useEffect, useRef } from "react";

/**
 * One highlight that follows the pointer across a group of items, the way
 * framer-motion's shared `layoutId` did: it fades in on the first item,
 * glides to the next one, and fades out a moment after the pointer leaves.
 * Timing lives in globals.css (`.hover-highlight`).
 *
 * Put it inside the group's positioned container (`relative`) and mark each
 * item with `data-hover-item`. The items stay server-rendered; this only
 * moves one span. Touch is ignored, so a tap doesn't leave a highlight behind.
 */
export const HoverHighlight = ({ className }: { className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const highlight = ref.current;
    const area = highlight?.parentElement;
    if (!highlight || !area) return;
    let current: HTMLElement | null = null;

    const cover = (item: HTMLElement) => {
      const box = area.getBoundingClientRect();
      const rect = item.getBoundingClientRect();
      const x = rect.left - box.left - area.clientLeft + area.scrollLeft;
      const y = rect.top - box.top - area.clientTop + area.scrollTop;
      highlight.style.transform = `translate(${x}px, ${y}px)`;
      highlight.style.width = `${rect.width}px`;
      highlight.style.height = `${rect.height}px`;
    };

    const enter = (item: HTMLElement) => {
      if (item === current) return;
      current = item;
      // Glide while it's still showing (also while fading out); otherwise
      // appear in place.
      const glide = getComputedStyle(highlight).opacity !== "0";
      if (!glide) highlight.style.transition = "none";
      cover(item);
      if (!glide) {
        highlight.getBoundingClientRect(); // apply the jump before fading in
        highlight.style.transition = "";
      }
      highlight.dataset.active = "";
    };

    const leave = () => {
      current = null;
      delete highlight.dataset.active;
    };

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const item =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-hover-item]")
          : null;
      if (item && area.contains(item)) enter(item);
      else leave();
    };

    area.addEventListener("pointerover", onPointerOver);
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointerover", onPointerOver);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      // The margin reset beats `space-x-*` on the container.
      className={clsx(
        "hover-highlight pointer-events-none absolute left-0 top-0 !m-0 block",
        className,
      )}
    />
  );
};

import { cn } from "@/utils/cn";

/**
 * Decorative animated beams (see lib/beams.ts). Loaded as a separate SVG
 * document so it is cached once instead of inlined into every page, never
 * counts as the page's LCP element, and animates without JavaScript.
 * Hidden for prefers-reduced-motion, as before.
 */
export const BackgroundBeams = ({ className }: { className?: string }) => (
  <div
    aria-hidden="true"
    className={cn(
      "absolute inset-0 -z-10 flex h-full w-full items-center justify-center motion-reduce:hidden",
      className,
    )}
  >
    {/* biome-ignore lint/a11y/useAltText: purely decorative, aria-hidden and unfocusable */}
    <object
      data="/beams.svg"
      type="image/svg+xml"
      tabIndex={-1}
      aria-hidden="true"
      className="pointer-events-none absolute z-0 h-full w-full"
    />
  </div>
);

import { createElement, useEffect, useRef } from "react";
import { cn } from "../utils/cn";

export type FlexSegment = { text: string; className?: string };

type Props = {
  /** Each line is a list of segments so words can be coloured independently. */
  lines: FlexSegment[][];
  /** Read by assistive tech instead of the split letters. */
  label: string;
  as?: "h1" | "h2" | "p" | "div";
  className?: string;
  /** Resting width (font-stretch %) */
  base?: number;
  /** Width a letter reaches right under the cursor */
  max?: number;
  /** Amplitude of the idle "breathing" wave, in % */
  wave?: number;
  /** Start fully compressed and flex open on load */
  intro?: boolean;
  /** Squeeze back down as the page scrolls away */
  scrollCompress?: boolean;
};

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeOut = (n: number) => 1 - Math.pow(1 - n, 3);

/**
 * Type that flexes. Every letter rides the font's width axis: it breathes on
 * its own, swells toward the cursor, and compresses as you scroll past.
 */
export function FlexText({
  lines,
  label,
  as = "div",
  className,
  base = 68,
  max = 150,
  wave = 9,
  intro = false,
  scrollCompress = false,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-flex]"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      letters.forEach((el) => (el.style.fontStretch = `${base}%`));
      return;
    }

    const current = letters.map(() => (intro ? 50 : base));
    const mouse = { x: 0, y: 0, on: false };
    let visible = false;
    let raf = 0;
    let t0 = 0;
    let frame = 0;

    const tick = (now: number) => {
      if (!visible) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
      if (!t0) t0 = now;
      const t = (now - t0) / 1000;

      // With no cursor nearby the letters only breathe, so half the frame rate is plenty.
      const idle = !mouse.on && t > 2.5;
      if (idle && frame++ % 2) return;
      const ease = idle ? 0.28 : 0.15;

      // Read every box first, then write — one layout pass per frame.
      const rects = mouse.on ? letters.map((el) => el.getBoundingClientRect()) : null;
      const radius = Math.max(190, window.innerWidth * 0.19);
      const squeeze = scrollCompress ? clamp01(window.scrollY / (window.innerHeight * 0.75)) : 0;

      for (let i = 0; i < letters.length; i++) {
        const opened = intro ? easeOut(clamp01((t - 0.2 - i * 0.05) / 0.9)) : 1;
        let target = 50 + (base - 50) * opened;
        target += (Math.sin(t * 1.15 - i * 0.55) * 0.5 + 0.5) * wave * opened;

        if (rects) {
          const r = rects[i];
          const d = Math.hypot(mouse.x - (r.left + r.width / 2), mouse.y - (r.top + r.height / 2));
          const pull = clamp01(1 - d / radius);
          target += pull * pull * (max - target);
        }

        target += (50 - target) * squeeze;
        current[i] += (target - current[i]) * ease;
        letters[i].style.fontStretch = `${current[i].toFixed(1)}%`;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(tick);
      },
      { rootMargin: "10% 0px" },
    );
    io.observe(root);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.on = true;
    };
    const onLeave = () => {
      mouse.on = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [base, max, wave, intro, scrollCompress]);

  const initial = `${intro ? 50 : base}%`;

  return createElement(
    as,
    { ref, className: cn("display select-none", className), "aria-label": label },
    lines.map((line, li) => (
      <span key={li} aria-hidden="true" className="block whitespace-nowrap">
        {line.map((segment, si) => (
          <span key={si} className={segment.className}>
            {Array.from(segment.text).map((ch, ci) => (
              <span key={ci} data-flex className="inline-block" style={{ fontStretch: initial }}>
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </span>
        ))}
      </span>
    )),
  );
}

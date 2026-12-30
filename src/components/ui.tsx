import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { istNow, openStatus } from "../lib/time";
import { cn } from "../utils/cn";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Fade-and-rise once, when scrolled into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 32,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", className)}>
      <span aria-hidden className="inline-block h-px w-8 bg-ember" />
      {children}
    </p>
  );
}

/** Geometric peak mark. */
export function PeakMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" className={className} aria-hidden="true" fill="currentColor">
      <path d="M0 20 10.5 0l5.2 9.6L19 4.2 28 20z" />
    </svg>
  );
}

export function Arrow({ className, down = false }: { className?: string; down?: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={cn("h-4 w-4 shrink-0", down && "rotate-90", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
    >
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" />
    </svg>
  );
}

/** Rupee amounts are set in the display face (it carries the ₹ glyph). */
export function Price({ amount, className }: { amount: number; className?: string }) {
  return <span className={cn("price", className)}>₹{amount.toLocaleString("en-IN")}</span>;
}

/** Counts up from zero once `play` turns true (or when it scrolls into view). */
export function CountUp({ to, play, duration = 1.8 }: { to: number; play?: boolean; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const active = play ?? inView;
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, { duration, ease: EASE, onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [active, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{value.toLocaleString("en-IN")}</span>
      <span className="sr-only">{to.toLocaleString("en-IN")}</span>
    </span>
  );
}

/** Current time at the gym, refreshed on an interval. */
export function useNow(intervalMs = 30_000) {
  const [now, setNow] = useState(() => istNow());
  useEffect(() => {
    const id = window.setInterval(() => setNow(istNow()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

/** Live "Open now · until 11 AM" indicator. */
export function StatusPill({ className }: { className?: string }) {
  const status = openStatus(useNow());
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-mono text-[0.68rem] uppercase tracking-[0.14em]", className)}>
      <span className="relative flex h-2 w-2">
        {status.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-70" />}
        <span className={cn("relative inline-flex h-2 w-2 rounded-full", status.open ? "bg-ember" : "bg-current opacity-40")} />
      </span>
      <span>
        {status.text} <span className="opacity-60">· {status.detail}</span>
      </span>
    </span>
  );
}

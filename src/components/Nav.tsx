import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import logoImg from "../assets/logo.jpg";
import { gym } from "../data/gym";
import { cn } from "../utils/cn";
import { Arrow, EASE, StatusPill } from "./ui";

const links = [
  { href: "#story", label: "Story" },
  { href: "#spaces", label: "Spaces" },
  { href: "#classes", label: "Classes" },
  { href: "#pricing", label: "Pricing" },
  { href: "#visit", label: "Visit" },
];

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" aria-label="A_Fitlife Gym, back to top" className={cn("flex items-center gap-2.5", className)}>
      <img
        src={logoImg}
        alt=""
        className="h-8 w-8 rounded-md bg-white object-contain p-0.5 shadow-sm"
      />
      <span className="font-display text-[1.1rem] font-black uppercase leading-none tracking-[-0.01em] [font-stretch:115%]">
        A_<span className="text-ember">Fitlife</span>
      </span>
    </a>
  );
}

/** Thin reading-progress line across the very top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-ember" style={{ scaleX }} />;
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 48));

  // Highlight the link for whichever section is crossing the middle of the screen.
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("#top, #story, #spaces, #classes, #pricing, #reviews, #free-pass, #faq, #visit"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(`#${entry.target.id}`);
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
        <div
          className={cn(
            "mx-auto flex items-center justify-between gap-4 rounded-xl border py-2 pl-4 pr-2 transition-[max-width,background-color,border-color] duration-700 ease-out-expo md:pl-5",
            scrolled || open
              ? "max-w-[1120px] border-white/10 bg-ink/80 backdrop-blur-xl"
              : "max-w-[1600px] border-transparent bg-transparent",
          )}
        >
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={current === l.href ? "true" : undefined}
                    className={cn(
                      "group relative py-2 text-sm font-medium transition-colors hover:text-bone",
                      current === l.href ? "text-bone" : "text-bone/70",
                    )}
                  >
                    {l.label}
                    <span
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-ember transition-transform duration-500 ease-out-expo group-hover:scale-x-100",
                        current === l.href ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            {/* The hero already shows the live status, so this one waits until you scroll */}
            <StatusPill
              className={cn(
                "hidden whitespace-nowrap text-bone/80 transition-opacity duration-500 xl:inline-flex",
                scrolled ? "opacity-100" : "opacity-0",
              )}
            />
            <a href="#free-pass" className="btn btn-sm max-sm:hidden">
              Plan a visit
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-lg lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3.5 w-6">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-0.5 w-full bg-bone transition-transform duration-300",
                    open && "translate-y-[6px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-0.5 w-full bg-bone transition-transform duration-300",
                    open && "-translate-y-[6px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-ink px-5 pb-8 pt-28 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Mobile">
              <ul>
                {links.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.05 + i * 0.05, ease: EASE }}
                    className="border-b border-bone/10"
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="display flex items-center justify-between py-3 text-[3.4rem] text-bone active:text-ember"
                    >
                      {l.label}
                      <Arrow className="h-5 w-5 text-ember" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-10 space-y-5"
            >
              <a href="#free-pass" onClick={() => setOpen(false)} className="btn w-full">
                Plan a visit <Arrow />
              </a>
              <div className="flex flex-wrap items-center justify-between gap-3 text-bone/80">
                <StatusPill />
                <a href={gym.phone.href} className="font-mono text-xs">
                  {gym.phone.label}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

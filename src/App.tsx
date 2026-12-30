import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { Booking, type ClassPick } from "./components/Booking";
import { Classes } from "./components/Classes";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Nav, ScrollProgress } from "./components/Nav";
import { Pricing } from "./components/Pricing";
import { Reviews } from "./components/Reviews";
import { Spaces } from "./components/Spaces";
import { Story } from "./components/Story";
import { Arrow } from "./components/ui";
import { Visit } from "./components/Visit";

/** Phone-only sticky action, hidden while the booking form or footer is on screen. */
function FloatingCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const pass = document.getElementById("free-pass");
    const footer = document.querySelector("footer");
    let past = false;
    let nearPass = false;
    let nearFooter = false;
    const sync = () => setShow(past && !nearPass && !nearFooter);

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === pass) nearPass = entry.isIntersecting;
        else nearFooter = entry.isIntersecting;
      }
      sync();
    });
    if (pass) io.observe(pass);
    if (footer) io.observe(footer);

    const onScroll = () => {
      const next = window.scrollY > window.innerHeight * 0.85;
      if (next !== past) {
        past = next;
        sync();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#free-pass"
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="btn fixed bottom-4 right-4 z-40 shadow-[0_14px_34px_rgba(0,0,0,.5)] sm:hidden"
        >
          Plan a visit <Arrow />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  // "Try it free" on any class pre-fills the booking form with that class.
  const [pick, setPick] = useState<ClassPick>(null);
  const pickClass = useCallback((id: string) => {
    setPick((prev) => ({ id, n: (prev?.n ?? 0) + 1 }));
    document.getElementById("free-pass")?.scrollIntoView({ block: "start" });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Story />
        <Spaces />
        <Classes onPick={pickClass} />
        <Pricing />
        <Reviews />
        <Booking pick={pick} />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <FloatingCta />
    </MotionConfig>
  );
}

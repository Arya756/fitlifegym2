import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import {
  Accessibility,
  Dumbbell,
  Flame,
  HeartPulse,
  Music,
  Scale,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { listedServices, spaces } from "../data/gym";
import { Arrow, Eyebrow, Reveal } from "./ui";

const serviceIcons: Record<(typeof listedServices)[number], LucideIcon> = {
  "Unisex Gym": Users,
  Crossfit: Dumbbell,
  Zumba: Music,
  Sauna: Flame,
  "Weight Management": Scale,
  "Get Your Own Trainer": UserCheck,
  "Wheelchair Accessible Parking": Accessibility,
};

/** Vertical scroll drives a horizontal walk through the listed spaces. */
function Gallery() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const distance = useMotionValue(0);
  const [travel, setTravel] = useState(0);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const d = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
      distance.set(d);
      setTravel(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distance]);

  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  const x = useTransform([scrollYProgress, distance], ([p, d]: number[]) => -p * d);
  const drift = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <div ref={pinRef} className="relative" style={{ height: `calc(100svh + ${travel}px)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pb-8 pt-20">
        <motion.div ref={trackRef} className="flex w-max items-stretch gap-4 px-5 md:gap-6 md:px-10" style={{ x }}>
          {/* Lead-in */}
          <div className="flex w-[82vw] shrink-0 flex-col justify-between py-1 sm:w-[52vw] lg:w-[34vw]">
            <div>
              <Eyebrow className="text-stone">What's inside</Eyebrow>
              <h2 className="display mt-5 text-[clamp(2.4rem,7vw,7rem)] text-ink">
                Train, sweat,
                <br />
                and <span className="text-ember-deep">recover.</span>
              </h2>
            </div>
            <div>
              <p className="max-w-sm text-lg leading-relaxed text-stone">
                Unisex gym floor, Crossfit, Zumba, and Sauna body care — all at our Ratanpur Rd location in Begusarai.
              </p>
              <p className="eyebrow mt-6 flex items-center gap-2 text-ink">
                Keep scrolling <Arrow className="h-3.5 w-3.5" />
              </p>
            </div>
          </div>

          {spaces.map((s, i) => (
            <figure
              key={s.name}
              className="group relative h-[64svh] max-h-[680px] min-h-[400px] w-[76vw] shrink-0 overflow-hidden rounded-md bg-ink sm:w-[44vw] lg:w-[28vw]"
            >
              <motion.img
                src={s.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full scale-[1.14] object-cover transition-[filter] duration-700 group-hover:brightness-110"
                style={{ x: drift }}
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/30" />
              <p className="absolute left-5 top-5 font-mono text-xs tracking-[0.14em] text-bone/85">
                <span className="text-ember">0{i + 1}</span> / 0{spaces.length}
              </p>
              <figcaption className="absolute inset-x-5 bottom-5 text-bone">
                <span className="display block text-[clamp(2.1rem,4.4vw,4.4rem)]">{s.name}</span>
                <span className="mt-2 block max-w-[26ch] text-bone/80">{s.line}</span>
              </figcaption>
            </figure>
          ))}
        </motion.div>

        <div className="mx-5 mt-7 h-[2px] bg-ink/12 md:mx-10" aria-hidden>
          <motion.div className="h-full origin-left bg-ink" style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </div>
  );
}

export function Spaces() {
  return (
    <section id="spaces" className="relative bg-bone text-ink">
      <Gallery />

      <div className="mx-auto max-w-[1600px] px-5 pb-24 pt-8 md:px-10 md:pb-36 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-16">
          <Reveal>
            <Eyebrow className="text-stone">Listed services</Eyebrow>
            <h3 className="display mt-5 text-[clamp(2.2rem,4.6vw,4.6rem)]">
              Everything <span className="text-ember-deep">offered.</span>
            </h3>
          </Reveal>

          <ul className="grid grid-cols-2 border-l border-t border-ink/15 md:grid-cols-4">
            {listedServices.map((service, i) => {
              const Icon = serviceIcons[service] ?? HeartPulse;
              return (
                <motion.li
                  key={service}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ duration: 0.7, delay: (i % 4) * 0.07 }}
                  className="group flex min-h-[9.5rem] flex-col justify-between border-b border-r border-ink/15 p-4 transition-colors duration-300 hover:bg-ink hover:text-bone md:p-5"
                >
                  <Icon aria-hidden className="h-6 w-6 text-ember-deep transition-colors group-hover:text-ember" strokeWidth={1.75} />
                  <span className="block font-semibold leading-snug">{service}</span>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

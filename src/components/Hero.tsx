import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImg from "../assets/hero.jpg";
import { gym } from "../data/gym";
import { FlexText } from "./FlexText";
import { Arrow, EASE, StatusPill } from "./ui";

/** Rotating stamp that points at the free pass. */
function SpinBadge() {
  return (
    <a
      href="#free-pass"
      aria-label="Plan a visit to A_Fitlife Gym"
      className="group relative grid h-36 w-36 shrink-0 place-items-center rounded-full"
    >
      <svg viewBox="0 0 200 200" aria-hidden="true" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="badge-ring" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text className="fill-bone font-mono text-[15px] font-medium uppercase">
          <textPath href="#badge-ring" textLength="496" lengthAdjust="spacing">
            Est. 2020 · Begusarai · Est. 2020 · Begusarai ·
          </textPath>
        </text>
      </svg>
      <span className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full bg-ember text-ink transition-transform duration-500 ease-out-expo group-hover:scale-110">
        <Arrow down className="h-6 w-6" />
      </span>
    </a>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const veil = useTransform(scrollYProgress, [0, 1], [0, 0.75]);

  return (
    <section
      ref={ref}
      id="top"
      className="grain relative isolate flex min-h-[100svh] flex-col justify-end overflow-clip bg-ink"
    >
      {/* Photograph */}
      <motion.div aria-hidden className="absolute inset-0 -z-20" style={{ y: imgY, scale: imgScale }}>
        <img src={heroImg} alt="" className="h-full w-full object-cover object-[77%_35%] md:object-[73%_42%]" />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,10,9,.55)_0%,rgba(11,10,9,.05)_26%,rgba(11,10,9,.05)_45%,rgba(11,10,9,.85)_90%)] md:bg-[linear-gradient(90deg,rgba(11,10,9,.9)_0%,rgba(11,10,9,.45)_42%,rgba(11,10,9,0)_72%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-ink to-transparent" />
      <motion.div aria-hidden className="absolute inset-0 -z-10 bg-ink" style={{ opacity: veil }} />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-9 pt-28 md:px-10 md:pb-12">
        {/* Phone-only scrim that follows the text block, whatever the screen height */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,10,9,0)_0%,rgba(11,10,9,.5)_20%,rgba(11,10,9,.8)_45%,rgba(11,10,9,.96)_100%)] md:hidden"
        />
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          className="eyebrow mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-bone/90 [text-shadow:0_1px_14px_rgba(11,10,9,.95)] md:mb-6"
        >
          <span aria-hidden className="inline-block h-px w-8 bg-ember" />
          {gym.name}
          <span className="text-bone/40 max-sm:hidden">/</span>
          <span className="max-sm:hidden">Est. {gym.founded}</span>
        </motion.p>

        <FlexText
          as="h1"
          label={gym.tagline}
          intro
          scrollCompress
          base={66}
          className="text-[19vw] leading-[0.8] text-bone md:text-[min(14.2vw,15.5rem)]"
          lines={[[{ text: "Eat Clean" }], [{ text: "& Train " }, { text: "Dirty", className: "text-ember" }]]}
        />

        <div className="mt-8 flex flex-col gap-8 md:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: EASE }}
            className="max-w-xl"
          >
            <p className="text-lg leading-relaxed text-bone/85 md:text-xl">
              Unisex gym on Ratanpur Rd, Begusarai. Gym floor, Crossfit, Zumba, Sauna &amp; Personal Training — built
              since {gym.founded}.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="#free-pass" className="btn">
                Plan a visit <Arrow />
              </a>
              <a href="#classes" className="link-line text-bone">
                Explore programs
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.2 }}
            className="flex items-end justify-between gap-8 lg:justify-end"
          >
            <div className="space-y-2 lg:text-right">
              <StatusPill className="text-bone lg:whitespace-nowrap" />
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-bone/60 lg:whitespace-nowrap">
                {gym.address.line1}, Begusarai
              </p>
            </div>
            <div className="hidden md:block">
              <SpinBadge />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

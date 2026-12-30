import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImg from "../assets/hero.jpg";
import { gym } from "../data/gym";
import { FlexText } from "./FlexText";
import { Arrow, EASE, StatusPill } from "./ui";

/** Rotating stamp that points at the visit enquiry section. */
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
      className="grain relative isolate flex flex-col justify-end overflow-clip bg-ink md:min-h-[100svh]"
    >
      {/* Mobile photo: crisp, unobstructed top stage so the subject is clearly visible */}
      <div className="relative h-[46svh] min-h-[300px] w-full overflow-hidden md:hidden">
        <img
          src={heroImg}
          alt="A_Fitlife Gym athlete posing in front of the squat rack under warm orange lighting"
          className="h-full w-full object-cover object-[72%_18%]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/75 via-ink/25 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink via-ink/60 to-transparent"
        />
      </div>

      {/* Desktop photo: full-bleed background with parallax */}
      <motion.div aria-hidden className="absolute inset-0 -z-20 hidden md:block" style={{ y: imgY, scale: imgScale }}>
        <img src={heroImg} alt="" className="h-full w-full object-cover object-[73%_38%]" />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(11,10,9,.92)_0%,rgba(11,10,9,.52)_42%,rgba(11,10,9,0)_74%)] md:block"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 hidden h-2/5 bg-gradient-to-t from-ink to-transparent md:block" />
      <motion.div aria-hidden className="absolute inset-0 -z-10 hidden bg-ink md:block" style={{ opacity: veil }} />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-9 pt-2 md:px-10 md:pb-12 md:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          className="eyebrow mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-bone/90 md:mb-6"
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
          className="text-[12.2vw] leading-[0.86] text-bone sm:text-[11.2vw] md:text-[min(10.8vw,13rem)] md:leading-[0.82]"
          lines={[[{ text: "Eat Clean" }], [{ text: "& Train " }, { text: "Dirty", className: "text-ember" }]]}
        />

        <div className="mt-5 flex flex-col gap-6 md:mt-10 md:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.65, ease: EASE }}
            className="max-w-xl"
          >
            <p className="text-[0.98rem] leading-relaxed text-bone/80 md:text-xl md:text-bone/85">
              Unisex gym on Ratanpur Rd, Begusarai. Gym floor, Crossfit, Zumba, Sauna &amp; Personal Training — built
              since {gym.founded}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-7 md:gap-x-8 md:gap-y-4">
              <a href="#free-pass" className="btn">
                Plan a visit <Arrow />
              </a>
              <a href="#classes" className="link-line text-sm text-bone md:text-base">
                Explore programs
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.9 }}
            className="flex items-end justify-between gap-8 border-t border-bone/10 pt-4 md:border-t-0 md:pt-0 lg:justify-end"
          >
            <div className="space-y-1.5 md:space-y-2 lg:text-right">
              <StatusPill className="text-bone lg:whitespace-nowrap" />
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-bone/60 md:text-[0.68rem] md:tracking-[0.14em] lg:whitespace-nowrap">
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

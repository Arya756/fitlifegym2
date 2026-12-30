import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef, useState } from "react";
import floorImg from "../assets/floor.jpg";
import { gym } from "../data/gym";
import { Arrow, CountUp, Eyebrow, Reveal } from "./ui";

const THIS_YEAR = new Date().getFullYear();

/**
 * Scroll-driven reveal of the gym floor from 2020 to today.
 */
function GrowingRoom() {
  const ref = useRef<HTMLDivElement>(null);
  const [small] = useState(() => typeof window !== "undefined" && window.innerWidth < 768);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.3 });

  const grow = [0.05, 0.62];
  const iy = useTransform(p, grow, [small ? 37 : 34, 0]);
  const ix = useTransform(p, grow, [small ? 27 : 40, 0]);
  const radius = useTransform(p, grow, [6, 0]);
  const clipPath = useMotionTemplate`inset(${iy}% ${ix}% round ${radius}px)`;
  const top = useMotionTemplate`${iy}%`;
  const left = useMotionTemplate`${ix}%`;
  const frameOpacity = useTransform(p, [0.4, 0.6], [1, 0]);
  const imgScale = useTransform(p, grow, [1.45, 1]);

  const year = useTransform(p, [0.05, 0.58], [gym.founded, THIS_YEAR]);
  const yearText = useTransform(year, (v) => String(Math.round(v)));

  const introOpacity = useTransform(p, [0.03, 0.2], [1, 0]);
  const introY = useTransform(p, [0.03, 0.2], [0, -36]);
  const yearOpacity = useTransform(p, [0.56, 0.66], [1, 0]);
  const shade = useTransform(p, [0.5, 0.76], [0.1, 0.68]);
  const outroOpacity = useTransform(p, [0.64, 0.78], [0, 1]);
  const outroY = useTransform(p, [0.64, 0.78], [36, 0]);

  const [arrived, setArrived] = useState(false);
  useMotionValueEvent(p, "change", (v) => {
    if (v > 0.68) setArrived(true);
  });

  return (
    <div ref={ref} id="story" className="relative h-[270vh] bg-ink">
      <div className="grain sticky top-0 h-[100svh] overflow-hidden">
        {/* The room */}
        <motion.div className="absolute inset-0" style={{ clipPath }}>
          <motion.img
            src={floorImg}
            alt="The A_Fitlife Gym training floor in Begusarai"
            className="h-full w-full object-cover"
            style={{ scale: imgScale }}
          />
          <motion.div aria-hidden className="absolute inset-0 bg-ink" style={{ opacity: shade }} />
        </motion.div>
        <motion.div
          aria-hidden
          className="pointer-events-none absolute border border-ember"
          style={{ top, bottom: top, left, right: left, opacity: frameOpacity }}
        />

        {/* Then */}
        <motion.div
          className="absolute inset-x-0 top-[12%] px-5 md:top-[11%]"
          style={{ opacity: introOpacity, y: introY }}
        >
          <Eyebrow className="justify-center text-mute">Established {gym.founded}</Eyebrow>
          <h2 className="display mx-auto mt-4 max-w-[15ch] text-center text-[clamp(2.5rem,min(5vw,8.4svh),4.6rem)] text-bone">
            Training in <span className="text-ember">Begusarai.</span>
          </h2>
        </motion.div>
        <motion.p
          className="eyebrow absolute inset-x-0 top-[66%] text-center text-mute md:top-[69%]"
          style={{ opacity: introOpacity }}
        >
          Ratanpur Rd · Since {gym.founded}
        </motion.p>

        {/* Year ticker */}
        <motion.div className="absolute bottom-5 left-5 md:bottom-8 md:left-10" style={{ opacity: yearOpacity }}>
          <span className="display block text-[clamp(4.5rem,13vw,12rem)] leading-[0.8] tabular-nums text-bone">
            <motion.span>{yearText as MotionValue<string>}</motion.span>
          </span>
        </motion.div>
        <motion.p
          className="eyebrow absolute bottom-[5.5rem] right-5 flex items-center gap-2 text-mute sm:bottom-6 md:bottom-10 md:right-10"
          style={{ opacity: introOpacity }}
        >
          Scroll to explore <Arrow down className="h-3.5 w-3.5" />
        </motion.p>

        {/* Now */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center px-5 pt-10 text-center"
          style={{ opacity: outroOpacity, y: outroY }}
        >
          <Eyebrow className="text-bone/85">{gym.address.line2}</Eyebrow>
          <p className="mt-5">
            <span className="display block text-[clamp(4rem,18vw,15rem)] leading-[0.78] text-bone">
              {gym.rating.score}★
            </span>
            <span className="display display-wide mt-2 block text-[clamp(1.15rem,3.6vw,3.2rem)] text-ember md:mt-4">
              Google rating
            </span>
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-10 md:mt-14 md:gap-x-20">
            <div className="flex flex-col-reverse items-center justify-end gap-2">
              <dt className="eyebrow text-bone/70">Google reviews</dt>
              <dd className="display text-[clamp(2.6rem,6vw,5rem)] text-bone">
                <CountUp to={gym.rating.count} play={arrived} />
              </dd>
            </div>
            <div className="flex flex-col-reverse items-center justify-end gap-2">
              <dt className="eyebrow text-bone/70">Established</dt>
              <dd className="display text-[clamp(2.6rem,6vw,5rem)] text-bone">
                <CountUp to={gym.founded} play={arrived} />
              </dd>
            </div>
          </dl>
        </motion.div>
      </div>
    </div>
  );
}

function Word({
  children,
  progress,
  range,
  accent,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className={accent ? "text-ember" : undefined}>
      {children}{" "}
    </motion.span>
  );
}

/** The tagline lights up word by word as it's read. */
function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const statement = `${gym.tagline}. Unisex gym, Crossfit, Zumba & Sauna in Begusarai.`;
  const words = statement.split(" ");
  const isAccent = (i: number) => i <= 4;

  return (
    <div className="bg-ink px-5 pb-24 pt-24 md:px-10 md:pb-40 md:pt-36">
      <div className="mx-auto max-w-[1600px]">
        <Eyebrow className="text-mute">Our motto</Eyebrow>
        <p
          ref={ref}
          className="display mt-6 max-w-[22ch] text-[clamp(2rem,7.4vw,7.5rem)] leading-[0.94] text-bone [font-stretch:68%] md:mt-8 md:leading-[0.92]"
        >
          {words.map((w, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
              accent={isAccent(i)}
            >
              {w}
            </Word>
          ))}
        </p>

        <Reveal className="mt-14 grid gap-8 border-t border-bone/15 pt-8 sm:grid-cols-[auto_auto_1fr] sm:gap-16 md:mt-20">
          <div>
            <p className="eyebrow text-mute">Owner</p>
            <p className="mt-2 text-xl font-semibold">{gym.owner}</p>
          </div>
          <div>
            <p className="eyebrow text-mute">Location</p>
            <p className="mt-2 text-xl font-semibold">{gym.address.line2}</p>
          </div>
          <p className="max-w-md text-bone/70 sm:justify-self-end">
            Open since {gym.founded} on {gym.address.line1}. Rated {gym.rating.score} out of 5 across {gym.rating.count}{" "}
            reviews on Google Maps.
          </p>
        </Reveal>
      </div>
    </div>
  );
}

export function Story() {
  return (
    <section aria-label="Our story" className="relative bg-ink">
      <GrowingRoom />
      <Statement />
    </section>
  );
}

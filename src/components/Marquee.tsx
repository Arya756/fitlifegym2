import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";
import { PeakMark } from "./ui";

const items = [
  "Est. 2020 · Begusarai",
  "Eat Clean & Train Dirty",
  "Unisex Gym",
  "Crossfit & Zumba",
  "Sauna & Weight Management",
  "4.5★ on Google (236 reviews)",
];

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/** A ticker that speeds up, and changes direction, with your scroll. */
export function Marquee() {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const direction = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const b = boost.get();
    if (b < 0) direction.current = 1;
    else if (b > 0) direction.current = -1;
    const step = direction.current * 1.6 * (Math.min(delta, 60) / 1000);
    baseX.set(baseX.get() + step + step * Math.abs(b));
  });

  return (
    <div className="relative z-10 overflow-clip bg-ember py-4 text-ink md:py-5" aria-label="At a glance">
      <motion.div className="flex w-max" style={{ x }}>
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li key={item} className="flex items-center">
                <span className="display px-6 text-2xl [font-stretch:78%] md:px-9 md:text-4xl">{item}</span>
                <PeakMark className="h-3 w-4 md:h-4 md:w-6" />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}

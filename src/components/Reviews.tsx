import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { gym, reviews } from "../data/gym";
import { cn } from "../utils/cn";
import { EASE, Eyebrow, Reveal } from "./ui";

const looks = [
  { tilt: -3, offset: "", card: "bg-bone text-ink", mark: "text-ember-deep", name: "text-stone" },
  { tilt: 2, offset: "md:mt-16", card: "bg-ember text-ink", mark: "text-ink", name: "text-ink/75" },
  { tilt: -1.5, offset: "md:mt-6", card: "bg-ash text-bone", mark: "text-ember", name: "text-mute" },
];

export function Reviews() {
  // With a mouse, the cards can be picked up and thrown. They spring back.
  const [canDrag, setCanDrag] = useState(false);
  useEffect(() => {
    setCanDrag(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  return (
    <section id="reviews" className="relative overflow-clip bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <Reveal>
            <Eyebrow className="text-mute">
              {gym.rating.score} ★ · {gym.rating.count} {gym.rating.source} reviews
            </Eyebrow>
            <h2 className="display mt-5 text-[clamp(3.2rem,7.6vw,7.6rem)]">
              Word on <span className="text-ember">the floor.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-lg text-bone/70 lg:justify-self-end">
              Three visible reviews from our Google Maps listing — including feedback on personal vs. general trainer
              attention.
            </p>
            {canDrag && <p className="eyebrow mt-4 text-mute lg:text-right">Go on, pick one up.</p>}
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3 md:gap-6">
          {reviews.map((r, i) => {
            const look = looks[i % looks.length];
            return (
              <motion.li
                key={r.name}
                // Outer layer: entrance + drag. Inner layer: tilt + hover. Keeps the two from fighting.
                initial={{ opacity: 0, y: 90 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileDrag={{ scale: 1.05, zIndex: 5 }}
                drag={canDrag}
                dragSnapToOrigin
                dragElastic={0.5}
                dragTransition={{ bounceStiffness: 260, bounceDamping: 16 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
                className={cn("relative", look.offset, canDrag && "cursor-grab active:cursor-grabbing")}
              >
                <motion.div
                  initial={{ rotate: look.tilt * 4 }}
                  whileInView={{ rotate: look.tilt }}
                  whileHover={{ rotate: 0, scale: 1.02 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className={cn(
                    "flex h-full min-h-[19rem] flex-col justify-between rounded-md p-7 md:min-h-[24rem] md:p-9",
                    look.card,
                  )}
                >
                  <span aria-hidden className={cn("display block text-[7rem] leading-[0.6] [font-stretch:100%]", look.mark)}>
                    “
                  </span>
                  <figure>
                    <blockquote className="text-[1.25rem] font-semibold leading-[1.3] tracking-[-0.01em] md:text-[1.4rem]">
                      {r.quote}
                    </blockquote>
                    <figcaption className={cn("eyebrow mt-6", look.name)}>
                      {r.name} · {r.rating}★ Google review
                    </figcaption>
                  </figure>
                </motion.div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

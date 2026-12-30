import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { faqs, gym } from "../data/gym";
import { cn } from "../utils/cn";
import { Arrow, EASE, Eyebrow, Reveal } from "./ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-ink py-24 md:py-36">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Eyebrow className="text-mute">Good to know</Eyebrow>
            <h2 className="display mt-5 text-[clamp(2.4rem,6.4vw,6.4rem)]">
              Before you <span className="text-ember">come.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 rounded-md border border-bone/15 p-6 md:p-7">
            <p className="eyebrow text-ember">Need more details?</p>
            <p className="mt-4 text-lg leading-relaxed text-bone/80">
              For membership fees, class timings, or trial availability, contact owner{" "}
              <strong className="font-semibold text-bone">{gym.owner}</strong> directly.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a href={gym.phone.href} className="btn btn-sm">
                Call {gym.phone.label} <Arrow />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <ul className="border-t border-bone/15">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q} className="border-b border-bone/15">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className={cn(
                        "flex w-full items-center justify-between gap-6 py-6 text-left text-xl font-semibold transition-colors duration-300 hover:text-ember md:text-2xl",
                        isOpen && "text-ember",
                      )}
                    >
                      {item.q}
                      <span aria-hidden className="relative block h-4 w-4 shrink-0">
                        <span className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-current" />
                        <span
                          className={cn(
                            "absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-current transition-transform duration-500 ease-out-expo",
                            isOpen && "scale-y-0",
                          )}
                        />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl pb-7 text-lg leading-relaxed text-bone/75">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

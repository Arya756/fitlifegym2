import { useState } from "react";
import { gym, programs, type Program } from "../data/gym";
import { cn } from "../utils/cn";
import { Arrow, Eyebrow, Reveal } from "./ui";

/** One offering, one panel. Hover or tap and the panel opens up. */
function Panel({
  p,
  index,
  open,
  onOpen,
  onPick,
}: {
  p: Program;
  index: number;
  open: boolean;
  onOpen: () => void;
  onPick: (id: string) => void;
}) {
  return (
    <article
      onMouseEnter={() => {
        if (window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) onOpen();
      }}
      className={cn(
        "relative isolate overflow-hidden rounded-md bg-coal transition-[flex-grow,height] duration-700 ease-out-expo lg:h-full lg:min-w-0 lg:basis-0",
        open ? "h-[480px] lg:grow-[5]" : "h-[84px] lg:grow",
      )}
    >
      <img
        src={p.image}
        alt=""
        loading="lazy"
        style={{ objectPosition: p.focus }}
        className={cn(
          "absolute inset-0 -z-20 h-full w-full object-cover transition-[opacity,filter,transform] duration-1000 ease-out-expo",
          open ? "scale-100 opacity-100" : "scale-110 opacity-35 grayscale",
        )}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/15" />

      {/* Closed: a spine you can open */}
      {!open && (
        <button
          type="button"
          onClick={onOpen}
          aria-expanded={false}
          aria-controls={`program-${p.id}`}
          className="absolute inset-0 flex items-center gap-4 px-5 text-left lg:flex-col lg:items-center lg:justify-between lg:px-0 lg:py-7"
        >
          <span className="font-mono text-xs text-ember">0{index + 1}</span>
          <span className="display text-[1.7rem] text-bone lg:rotate-180 lg:whitespace-nowrap lg:text-4xl lg:[writing-mode:vertical-rl]">
            {p.name}
          </span>
          <span className="ml-auto font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone/60 lg:ml-0">
            <span className="lg:hidden">{p.category}</span>
            <span aria-hidden className="hidden text-lg text-ember lg:inline">
              +
            </span>
          </span>
        </button>
      )}

      {/* Open: the full card */}
      <div
        id={`program-${p.id}`}
        inert={!open}
        className={cn(
          "absolute inset-0 flex flex-col justify-end p-5 transition-opacity duration-500 md:p-8",
          open ? "opacity-100 delay-200" : "opacity-0",
        )}
      >
        <div className="w-full lg:w-[min(42vw,600px)]">
          <p className="eyebrow inline-block bg-ink/80 px-2.5 py-1.5 text-ember">{p.category}</p>
          <h3 className="display mt-3 text-[clamp(2.2rem,5.4vw,5.4rem)] text-bone">{p.name}</h3>
          <p className="mt-3 max-w-md text-bone/85">{p.blurb}</p>

          <button type="button" onClick={() => onPick(p.id)} className="btn mt-6">
            Enquire about this <Arrow />
          </button>
        </div>
      </div>
    </article>
  );
}

export function Classes({ onPick }: { onPick: (id: string) => void }) {
  const [active, setActive] = useState(0);

  return (
    <section id="classes" className="relative bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <Reveal>
            <Eyebrow className="text-mute">Programs &amp; Training</Eyebrow>
            <h2 className="display mt-5 text-[clamp(2.4rem,7.6vw,7.6rem)]">
              Ways to <span className="text-ember">train.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-lg text-bone/70 lg:justify-self-end">
              Fitness options listed on our profile include Gym, Crossfit, Zumba, Weight Management, and Personal
              Training. Class schedules and trainer availability are confirmed at the front desk or by calling{" "}
              <a href={gym.phone.href} className="font-semibold text-ember underline underline-offset-4">
                {gym.phone.label}
              </a>
              .
            </p>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-3 lg:h-[620px] lg:flex-row">
          {programs.map((p, i) => (
            <Panel key={p.id} p={p} index={i} open={active === i} onOpen={() => setActive(i)} onPick={onPick} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import type { PointerEvent } from "react";
import { gym, plans, type Plan } from "../data/gym";
import { cn } from "../utils/cn";
import { Arrow, EASE, Eyebrow, Price, Reveal } from "./ui";

function PlanCard({ plan, step, featured, saving }: { plan: Plan; step: number; featured: boolean; saving: number }) {
  const perMonth = Math.round(plan.price / plan.months);

  const spotlight = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, delay: step * 0.09, ease: EASE }}
      onPointerMove={spotlight}
      className={cn(
        "group relative isolate flex flex-col overflow-hidden rounded-md p-6 transition-transform duration-500 ease-out-expo hover:-translate-y-2 md:p-7",
        featured ? "bg-ember text-ink" : "bg-ink text-bone",
      )}
    >
      {/* cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), ${
            featured ? "rgba(255,250,244,.38)" : "rgba(255,90,10,.3)"
          }, transparent 70%)`,
        }}
      />

      {/* each plan stands one step higher than the last */}
      <div aria-hidden className="hidden xl:block" style={{ height: step * 30 }} />

      <div className="flex items-center justify-between gap-3">
        <h3 className="eyebrow">{plan.name}</h3>
        {featured && (
          <span className="bg-ink px-2 py-1 font-mono text-[0.6rem] uppercase tracking-wider text-bone">
            Lowest per month
          </span>
        )}
      </div>

      <p className="display mt-7 text-[clamp(3.8rem,5vw,4.8rem)] leading-none [font-stretch:74%]">
        ₹{plan.price.toLocaleString("en-IN")}
      </p>

      <p className={cn("mt-3 text-sm", featured ? "text-ink/85" : "text-bone/70")}>
        {plan.months === 1 ? (
          "per month"
        ) : (
          <>
            for {plan.months} months · <Price amount={perMonth} /> a month
          </>
        )}
      </p>
      <p className={cn("mt-1 min-h-[1.25rem] text-sm font-semibold", featured ? "text-ink" : "text-ember")}>
        {saving > 0 && (
          <>
            Save <Price amount={saving} /> vs paying monthly
          </>
        )}
      </p>

      <ul className={cn("mt-6 space-y-3 border-t pt-6", featured ? "border-ink/25" : "border-bone/15")}>
        {plan.includes.map((f) => (
          <li key={f.text} className="flex items-center gap-3">
            {f.fresh ? (
              <span
                className={cn(
                  "grid h-5 w-5 shrink-0 place-items-center rounded-sm",
                  featured ? "bg-ink text-ember" : "bg-ember text-ink",
                )}
              >
                <Plus aria-hidden className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
            ) : (
              <span className="grid h-5 w-5 shrink-0 place-items-center">
                <Check aria-hidden className="h-4 w-4 opacity-60" strokeWidth={2.5} />
              </span>
            )}
            <span className={cn(f.fresh && "font-semibold")}>{f.text}</span>
          </li>
        ))}
      </ul>

      <a href="#free-pass" className={cn("btn mt-8 self-start", featured && "btn-dark")}>
        Try a day first <Arrow />
      </a>
    </motion.article>
  );
}

export function Pricing() {
  const monthly = plans[0].price;

  return (
    <section id="pricing" className="relative bg-bone py-24 text-ink md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <Reveal>
            <Eyebrow className="text-stone">Membership</Eyebrow>
            <h2 className="display mt-5 text-[clamp(3.2rem,7.6vw,7.6rem)]">
              The longer you stay, the <span className="text-ember-deep">less you pay.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-lg text-stone lg:justify-self-end">
              Four plans, each a step up from the last. No joining fee until{" "}
              <strong className="font-semibold text-ink">{gym.noJoiningFeeUntil}</strong>.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 xl:grid-cols-4 xl:items-end">
          {plans.map((p, i) => (
            <PlanCard
              key={p.id}
              plan={p}
              step={i}
              featured={i === plans.length - 1}
              saving={p.months * monthly - p.price}
            />
          ))}
        </div>

        <p className="mt-5 flex items-center gap-2.5 text-sm text-stone">
          <span className="grid h-5 w-5 place-items-center rounded-sm bg-ember text-ink">
            <Plus aria-hidden className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
          What each plan adds over the one before it.
        </p>

        {/* Add-ons */}
        <div className="mt-16 grid gap-x-10 gap-y-10 border-t-2 border-ink pt-10 md:mt-24 md:grid-cols-3">
          <Reveal>
            <p className="eyebrow text-stone">Personal training</p>
            <p className="mt-4 flex items-baseline gap-2">
              <Price amount={gym.personalTraining.price} className="text-5xl !font-black [font-stretch:74%]" />
              <span className="text-stone">a month</span>
            </p>
            <p className="mt-3 max-w-xs text-stone">
              {gym.personalTraining.sessions} one-to-one sessions with a trainer, on top of your membership.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow text-stone">Day pass</p>
            <p className="mt-4 flex items-baseline gap-2">
              <Price amount={gym.dayPassPrice} className="text-5xl !font-black [font-stretch:74%]" />
              <span className="text-stone">a day</span>
            </p>
            <p className="mt-3 max-w-xs text-stone">
              One day on the floor, no plan needed. Your first one is{" "}
              <a href="#free-pass" className="font-semibold text-ember-deep underline underline-offset-4">
                free when you book online
              </a>
              .
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="eyebrow text-stone">Paying & refunds</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {gym.payments.map((m) => (
                <li key={m} className="rounded-sm border border-ink/25 px-3 py-1.5 text-sm font-semibold">
                  {m}
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-sm text-stone">
              Full refund within 3 days of joining if your membership is unused. No refunds after that.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

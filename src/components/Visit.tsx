import { motion } from "framer-motion";
import { DAY_NAMES, DAY_SHORT, gym, hours, WEEK_ORDER } from "../data/gym";
import { fmtRange } from "../lib/time";
import { cn } from "../utils/cn";
import { Arrow, EASE, Eyebrow, Reveal, StatusPill, useNow } from "./ui";

/* The hours chart runs 4 AM → 11 PM */
const FROM = 4 * 60;
const TO = 23 * 60;
const pct = (min: number) => ((min - FROM) / (TO - FROM)) * 100;
const ticks = [5 * 60, 11 * 60, 16 * 60, 22 * 60];
const tickLabels = ["5 AM", "11 AM", "4 PM", "10 PM"];

const contacts = [
  { label: "Call", value: gym.phone.label, href: gym.phone.href, external: false },
  { label: "WhatsApp", value: gym.whatsapp.label, href: gym.whatsapp.href, external: true },
  { label: "Email", value: gym.email.label, href: gym.email.href, external: false },
  { label: "Instagram", value: gym.instagram.label, href: gym.instagram.href, external: true },
  { label: "YouTube", value: gym.youtube.label, href: gym.youtube.href, external: true },
];

/** Opening hours drawn as a week of bars, with a live "now" marker. */
function HoursChart() {
  const now = useNow();
  const showNow = now.minutes >= FROM && now.minutes <= TO;

  return (
    <div className="rounded-md bg-coal p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="eyebrow text-mute">Opening hours</h3>
        <StatusPill className="text-bone" />
      </div>

      <div className="mt-7 grid grid-cols-[2.6rem_1fr] gap-x-4 sm:grid-cols-[2.6rem_1fr_11.5rem]" aria-hidden>
        <span />
        <div className="relative h-5">
          {ticks.map((t, i) => (
            <span
              key={t}
              className={cn(
                "absolute whitespace-nowrap font-mono text-[0.6rem] uppercase tracking-wider text-mute",
                i === ticks.length - 1 ? "-translate-x-full" : i > 0 && "-translate-x-1/2",
              )}
              style={{ left: `${pct(t)}%` }}
            >
              {tickLabels[i]}
            </span>
          ))}
        </div>
      </div>

      <ul>
        {WEEK_ORDER.map((d, row) => {
          const today = d === now.day;
          const windows = hours[d];
          return (
            <li
              key={d}
              className="grid grid-cols-[2.6rem_1fr] items-center gap-x-4 gap-y-1.5 border-t border-bone/10 py-3 sm:grid-cols-[2.6rem_1fr_11.5rem]"
            >
              <span className={cn("font-mono text-xs uppercase tracking-wider", today ? "font-bold text-ember" : "text-bone/80")}>
                <span aria-hidden>{DAY_SHORT[d]}</span>
                <span className="sr-only">{DAY_NAMES[d]}</span>
              </span>

              <div className="relative h-3.5 rounded-full bg-bone/[0.07]" aria-hidden>
                {windows.map((w, i) => (
                  <motion.span
                    key={w.label}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: row * 0.06 + i * 0.15, ease: EASE }}
                    className={cn("absolute inset-y-0 origin-left rounded-full", today ? "bg-ember" : "bg-ember/55")}
                    style={{ left: `${pct(w.start)}%`, width: `${pct(w.end) - pct(w.start)}%` }}
                  />
                ))}
                {today && showNow && (
                  <span
                    className="absolute -inset-y-2 w-0.5 -translate-x-1/2 rounded-full bg-bone"
                    style={{ left: `${pct(now.minutes)}%` }}
                  />
                )}
              </div>

              <span
                className={cn(
                  "col-start-2 font-mono text-[0.7rem] sm:col-start-3 sm:text-right",
                  today ? "text-bone" : "text-mute",
                )}
              >
                {windows.length > 0 ? windows.map((w) => fmtRange(w.start, w.end)).join(" · ") : "Closed"}
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-5 border-t border-bone/10 pt-5 text-xs leading-relaxed text-mute">{gym.hoursNote}</p>
    </div>
  );
}

export function Visit() {
  return (
    <section id="visit" className="relative bg-ink pb-24 pt-8 md:pb-36 md:pt-10">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="border-t border-bone/15 pt-20 md:pt-28">
          <Reveal>
            <Eyebrow className="text-mute">Find us</Eyebrow>
            <h2 className="display mt-5 text-[clamp(2.4rem,7.6vw,7.6rem)]">
              Ratanpur Rd,
              <br />
              <span className="text-ember">Begusarai.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
          <div>
            <Reveal className="grid gap-8 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-mute">Address</p>
                <address className="mt-3 text-xl not-italic leading-relaxed">
                  {gym.address.line1}
                  <br />
                  {gym.address.line2}
                  <br />
                  {gym.address.line3}
                </address>
                <p className="mt-2 font-mono text-xs text-mute">Plus code: {gym.address.plusCode}</p>
                <a
                  href={gym.address.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="link-line mt-4 inline-block text-sm text-ember"
                >
                  Open in Google Maps
                </a>
              </div>
              <div>
                <p className="eyebrow text-mute">Accessibility &amp; Owner</p>
                <p className="mt-3 text-xl leading-relaxed">
                  Wheelchair-accessible car parking.
                  <br />
                  <span className="text-base text-bone/70">Owner: {gym.owner}</span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-12 border-t border-bone/15">
                {contacts.map((c) => (
                  <li key={c.label} className="border-b border-bone/15">
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="group flex items-center justify-between gap-4 py-5 transition-[padding,color] duration-500 ease-out-expo hover:pl-3 hover:text-ember"
                    >
                      <span className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                        <span className="eyebrow w-24 shrink-0 text-mute">{c.label}</span>
                        <span className="break-words text-lg font-semibold sm:text-2xl">{c.value}</span>
                      </span>
                      <Arrow className="h-5 w-5 -rotate-45 text-ember transition-transform duration-500 ease-out-expo group-hover:rotate-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <HoursChart />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

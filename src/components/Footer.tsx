import { gym } from "../data/gym";
import { FlexText } from "./FlexText";
import { Arrow } from "./ui";

const links = [
  { href: "#story", label: "Story" },
  { href: "#spaces", label: "Spaces" },
  { href: "#classes", label: "Programs" },
  { href: "#pricing", label: "Membership" },
  { href: "#free-pass", label: "Plan a visit" },
  { href: "#faq", label: "Good to know" },
  { href: "#visit", label: "Visit" },
];

export function Footer() {
  return (
    <footer className="relative overflow-clip bg-coal">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="display max-w-[13ch] text-[clamp(2.3rem,6.4vw,6.4rem)]">
            Eat clean. <span className="text-ember">Train dirty.</span>
          </p>
          <a href="#free-pass" className="btn self-start md:self-auto">
            Plan a visit <Arrow />
          </a>
        </div>

        <nav aria-label="Footer" className="mt-14 border-t border-bone/15 pt-7">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-bone/75 transition-colors hover:text-ember">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <FlexText
          as="p"
          label={gym.short}
          base={66}
          wave={8}
          max={118}
          className="mt-10 text-center text-[20vw] leading-[0.82] text-bone md:mt-14 md:text-[20.5vw] min-[1600px]:text-[20.5rem]"
          lines={[[{ text: "Fit" }, { text: "Life", className: "text-ember" }]]}
        />

        <div className="flex flex-col gap-2 border-t border-bone/15 py-6 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-mute sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {gym.name} · {gym.hindiName}
          </span>
          <span className="text-bone">{gym.tagline}</span>
          <a href={gym.instagram.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-ember">
            Instagram {gym.instagram.label}
          </a>
        </div>
      </div>
    </footer>
  );
}

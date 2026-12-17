import { achievements } from "../data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

export default function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading title="Hackathons & achievements" />
      <div className="border-t border-white/10">
        {achievements.map((a, i) => (
          <Reveal key={a.event} delay={i * 0.08}>
            <article className="grid gap-6 border-b border-white/10 py-10 md:grid-cols-[1fr_1.2fr] md:gap-12">
              <div>
                <h3 className="text-2xl font-bold sm:text-3xl">{a.event}</h3>
                <p className="mt-3 font-display text-5xl font-extrabold text-lime sm:text-6xl">{a.result}</p>
              </div>
              <div>
                <p className="text-lg leading-relaxed">{a.summary}</p>
                <ul className="mt-5 space-y-2">
                  {a.facts.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-white/80">
                      <span aria-hidden className="h-2 w-2 shrink-0 rotate-45 bg-cobalt" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

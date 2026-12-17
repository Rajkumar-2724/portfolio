import { skills } from "../data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading title="Technical skills" lead="Tools and technologies I work with." />
      <div className="divide-y divide-white/10 border-y border-white/10">
        {skills.map((s, i) => (
          <Reveal key={s.category} delay={i * 0.05}>
            <div className="group grid gap-4 py-7 transition-colors hover:bg-white/[0.02] md:grid-cols-[18rem_1fr] md:items-center md:px-4">
              <h3 className={`text-xl font-bold sm:text-2xl ${s.highlight ? "text-lime" : ""}`}>{s.category}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {s.items.map((item) => (
                  <li key={item}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors sm:text-base ${
                      s.highlight ? "border-lime/50 text-lime hover:bg-lime hover:text-ink" : "border-cobalt/60 text-white hover:border-cobalt hover:bg-cobalt"
                    }`}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

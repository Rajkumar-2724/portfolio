import { GraduationCap } from "lucide-react";
import { about, education } from "../data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

export default function About() {
  return (
    <Section id="about">
      <SectionHeading title="About me" />
      <div className="grid gap-14 lg:grid-cols-2">
        <Reveal className="space-y-5 text-lg leading-relaxed">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <ul className="flex flex-wrap gap-2 pt-2">
            {about.focus.map((f) => (
              <li key={f} className="rounded-full border border-cobalt/60 px-3.5 py-1.5 text-sm text-white">{f}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="mb-6 text-2xl font-bold">Education</h3>
          <ol className="relative space-y-8 border-l border-white/15 pl-8">
            {education.map((e) => (
              <li key={e.institution} className="relative">
                <span aria-hidden className={`absolute -left-[2.45rem] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 ${e.current ? "border-lime bg-lime" : "border-cobalt bg-ink"}`} />
                <GraduationCap size={18} className="mb-2 text-cobalt" aria-hidden />
                <h4 className="font-display text-xl font-bold text-white">{e.institution}</h4>
                <p className="mt-1 text-white/80">{e.program}</p>
                {e.detail && <p className="mt-1 text-sm text-lime">{e.detail}</p>}
                {e.period && <p className="text-sm text-white/50">{e.period}</p>}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  );
}

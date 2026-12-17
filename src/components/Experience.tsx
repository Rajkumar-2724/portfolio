import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import { certifications, internships } from "../data/portfolio";
import { Placeholder, Reveal, Section, SectionHeading, Tag } from "./ui";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading title="Internships & certifications" lead="Hands-on experience and verified learning." />

      <h3 className="mb-6 text-2xl font-bold">Internships</h3>
      <ol className="mb-20 space-y-5">
        {internships.map((it, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <li className="grid gap-4 rounded-2xl border border-white/10 bg-ink-800 p-6 transition-colors hover:border-cobalt sm:p-8 md:grid-cols-[14rem_1fr]">
              <div>
                <p className="text-sm font-medium text-lime">{it.duration}</p>
                {it.placeholder && <div className="mt-2"><Placeholder /></div>}
              </div>
              <div>
                <h4 className="font-display text-xl font-bold text-white sm:text-2xl">{it.title}</h4>
                <p className="mb-3 text-white/60">{it.company}</p>
                <p className="mb-4 leading-relaxed">{it.description}</p>
                <ul className="mb-4 flex flex-wrap gap-2" aria-label="Skills learned">{it.skills.map((s) => <Tag key={s}>{s}</Tag>)}</ul>
                {it.certificate && (
                  <a href={it.certificate} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-lime hover:underline">
                    View certificate <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </li>
          </Reveal>
        ))}
      </ol>

      <h3 className="mb-6 text-2xl font-bold">Certifications</h3>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((c, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <li className="group h-full overflow-hidden rounded-xl border border-white/10 bg-ink-800 transition-colors hover:border-lime/60">
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-700">
                {c.image ? (
                  <img src={c.image} alt={`${c.name} certificate`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="stripe flex h-full w-full items-center justify-center" role="img" aria-label="Certificate image placeholder">
                    <Award size={36} className="text-white/25" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h4 className="font-display text-lg font-bold leading-snug text-white">{c.name}</h4>
                <p className="mt-1 text-sm text-white/60">{c.issuer}</p>
                <p className="text-sm text-white/40">{c.date}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {c.placeholder && <Placeholder />}
                  {c.verifyUrl && (
                    <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime hover:underline">
                      <ShieldCheck size={15} /> Verify
                    </a>
                  )}
                </div>
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects, type Project } from "../data/portfolio";
import { Placeholder, Reveal, Section, SectionHeading, Tag } from "./ui";

function LinkButton({ href, children, primary }: { href?: string; children: React.ReactNode; primary?: boolean }) {
  const base = "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all";
  if (!href)
    return <span aria-disabled="true" className={`${base} cursor-not-allowed border border-white/10 text-white/30`}>{children} (add link)</span>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className={`${base} ${primary ? "bg-lime text-ink hover:scale-105" : "border border-cobalt text-white hover:bg-cobalt"}`}>
      {children}
    </a>
  );
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const featured = !!p.featured;
  return (
    <Reveal delay={index * 0.08} className={featured ? "lg:col-span-2" : ""}>
      <motion.article whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className={`group h-full overflow-hidden rounded-2xl border border-white/10 bg-ink-800 transition-colors hover:border-cobalt ${featured ? "lg:grid lg:grid-cols-2" : ""}`}>
        <div className="relative aspect-[16/10] overflow-hidden bg-ink-700">
          {p.image ? (
            <img src={p.image} alt={`${p.name} preview`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          ) : (
            <div className="stripe flex h-full w-full items-center justify-center" role="img" aria-label="Project image placeholder">
              <span className="font-display text-6xl font-extrabold text-white/15 transition-colors group-hover:text-lime/40">{p.name.charAt(0)}</span>
            </div>
          )}
          {featured && <span className="absolute left-4 top-4 rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">Featured</span>}
        </div>
        <div className="flex flex-col p-6 sm:p-8">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <h3 className="text-2xl font-bold sm:text-3xl">{p.name}</h3>
            {p.placeholder && <Placeholder />}
          </div>
          <p className="mb-5 leading-relaxed text-white/65">{p.description}</p>
          <ul className="mb-7 flex flex-wrap gap-2" aria-label="Technologies used">
            {p.tech.map((t) => <Tag key={t}>{t}</Tag>)}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3">
            {(featured || p.live) && <LinkButton href={p.live} primary><ExternalLink size={16} /> Live demo</LinkButton>}
            <LinkButton href={p.github}><Github size={16} /> GitHub</LinkButton>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading title="Projects" lead="A selection of things I have built." />
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => <ProjectCard key={p.name + i} p={p} index={i} />)}
      </div>
    </Section>
  );
}

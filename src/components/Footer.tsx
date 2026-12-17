import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { personal } from "../data/portfolio";

export default function Footer() {
  const link = "flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-lime hover:text-lime";
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl font-extrabold text-white">{personal.name}</p>
          <p className="mt-2 text-white/55">{personal.tagline}</p>
          <p className="mt-6 text-sm text-white/40">&copy; {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-3">
          <a className={link} href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a className={link} href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a className={link} href={`mailto:${personal.email}`} aria-label="Email"><Mail size={18} /></a>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"
            className="ml-2 flex h-10 items-center gap-2 rounded-full bg-lime px-4 text-sm font-semibold text-ink transition-transform hover:scale-105">
            <ArrowUp size={16} /> Top
          </button>
        </div>
      </div>
    </footer>
  );
}

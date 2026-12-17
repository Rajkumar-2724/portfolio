import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { personal } from "../data/portfolio";
import ProfileFrame from "./ProfileFrame";

const words = personal.headline.split(" ");
const accent = "Intelligent";

const socials = [
  { href: personal.linkedin, label: "LinkedIn", icon: Linkedin, external: true },
  { href: personal.github, label: "GitHub", icon: Github, external: true },
  { href: `mailto:${personal.email}`, label: "Email", icon: Mail, external: false },
];

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -left-32 top-24 -z-10 h-96 w-96 animate-drift rounded-full bg-cobalt/25 blur-[110px]" />

      <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-5 pb-20 pt-28 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-white/70">
            <span className="h-2 w-2 rounded-full bg-lime" aria-hidden />
            3rd-year CSE student, SRM TRP Engineering College
          </motion.p>

          <h1 className="text-[2.75rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl xl:text-[5.25rem]" aria-label={personal.headline}>
            {words.map((w, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom" aria-hidden>
                <motion.span className={`inline-block ${w.startsWith(accent) ? "text-lime" : ""}`}
                  initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.2 + i * 0.09, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/65">
            {personal.intro}
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-3 text-sm text-white/45">
            B.E. Computer Science and Engineering, expected graduation {personal.graduation}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.6 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="group inline-flex items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95">
              Explore My Work
              <ArrowDown size={18} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a href={personal.resumePath} download className="inline-flex items-center justify-center gap-2 rounded-full border border-cobalt px-7 py-3.5 font-semibold text-white transition-colors hover:bg-cobalt active:scale-95">
              <Download size={18} /> Download Resume
            </a>
          </motion.div>

          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-9 flex gap-3">
            {socials.map(({ href, label, icon: Icon, external }) => (
              <li key={label}>
                <a href={href} aria-label={label} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-lime hover:text-lime">
                  <Icon size={19} />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div className="lg:col-span-5" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <ProfileFrame />
        </motion.div>
      </div>
    </section>
  );
}

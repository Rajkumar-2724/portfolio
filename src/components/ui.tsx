import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <div className="mb-5 h-1 w-12 bg-lime" aria-hidden />
      <h2 className="text-4xl font-extrabold sm:text-5xl">{title}</h2>
      {lead && <p className="mt-4 text-lg text-white/60">{lead}</p>}
    </Reveal>
  );
}

export function Placeholder() {
  return (
    <span className="rounded-full border border-lime/40 px-2.5 py-0.5 text-xs font-medium text-lime">
      Placeholder
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <li className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-sm text-white/70">{children}</li>;
}

export function Section({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32 ${className}`}>
      {children}
    </section>
  );
}

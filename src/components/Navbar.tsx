import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, personal } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "border-b border-white/10 bg-ink/85 backdrop-blur-md" : ""}`}>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="font-display text-xl font-extrabold text-white" aria-label={`${personal.name} – home`}>
          Raj<span className="text-lime">kumar</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} aria-current={active === l.id ? "page" : undefined}
                className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-white ${active === l.id ? "text-white" : "text-white/55"}`}>
                {l.label}
                {active === l.id && (
                  <motion.span layoutId="nav-indicator" className="absolute inset-x-3 -bottom-px h-0.5 bg-lime" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                )}
              </a>
            </li>
          ))}
        </ul>

        <button className="rounded-md p-2 text-white lg:hidden" onClick={() => setOpen((o) => !o)}
          aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-5 pb-6 lg:hidden">
            {navLinks.map((l) => (
              <li key={l.id} className="border-b border-white/10 last:border-0">
                <a href={`#${l.id}`} onClick={() => setOpen(false)}
                  className={`flex items-center justify-between py-4 font-display text-2xl font-bold ${active === l.id ? "text-lime" : "text-white"}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

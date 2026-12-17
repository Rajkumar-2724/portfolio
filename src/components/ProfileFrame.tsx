import { motion } from "framer-motion";

/**
 * Profile photo is auto-detected: drop  src/assets/profile.jpg  (or .jpeg/.png/.webp).
 * No code changes needed. The frame keeps a 4:5 ratio and crops your photo to fit.
 */
const found = import.meta.glob("../assets/profile.{jpg,jpeg,png,webp}", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const photo = Object.values(found)[0];

const chips = ["Python", "Java", "MySQL", "MongoDB"];

export default function ProfileFrame() {
  return (
    <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-sm">
      {/* floating geometry */}
      <div aria-hidden className="absolute -left-6 top-10 h-14 w-14 animate-float rounded-full border-2 border-cobalt" />
      <div aria-hidden className="absolute -right-5 bottom-24 h-10 w-10 rotate-12 animate-float bg-lime [animation-delay:-3s]" />
      <div aria-hidden className="absolute -right-8 top-1/3 h-24 w-24 rounded-full border border-dashed border-white/25 animate-spin-slow" />

      {/* animated border */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] p-[3px]">
        <div aria-hidden className="conic-border absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow" />
        <div className="relative h-full w-full overflow-hidden rounded-[calc(2rem-3px)] bg-ink-800">
          {photo ? (
            <img src={photo} alt="Portrait of Rajkumar" className="h-full w-full object-cover object-[center_30%]" width={800} height={1000} fetchPriority="high" />
          ) : (
            <div className="stripe flex h-full w-full flex-col items-center justify-center" role="img" aria-label="Profile photo placeholder">
              <span className="font-display text-[9rem] font-extrabold leading-none text-white/90">R</span>
              <span className="mt-2 rounded-full border border-lime/50 px-3 py-1 text-xs font-medium text-lime">Your photo goes here</span>
            </div>
          )}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 to-transparent" />
        </div>
      </div>

      {/* skill chips */}
      <motion.ul initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.6 }}
        className="absolute -bottom-5 left-4 right-4 flex flex-wrap justify-center gap-2" aria-label="Core tools">
        {chips.map((c) => (
          <li key={c} className="rounded-full border border-white/15 bg-ink/90 px-3 py-1 text-xs font-medium text-white backdrop-blur">{c}</li>
        ))}
      </motion.ul>
    </div>
  );
}

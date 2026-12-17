import { useEffect, useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { personal } from "../data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

/**
 * Contact form delivery — messages always land in the owner's inbox:
 *  1. Production: POST /api/contact -> Vercel serverless function that sends
 *     through the owner's SMTP account (see api/contact.ts).
 *  2. If SMTP fails (bad/expired password), fall back to FormSubmit.co so the
 *     message still reaches the owner's inbox. No error shown to the visitor.
 *  3. Local `npm run dev`: FormSubmit.co directly (no serverless function locally).
 *  4. Optional VITE_FORMSPREE_ENDPOINT override takes priority everywhere.
 */
const FORMSPREE = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
const FORMSUBMIT_ACTION = `https://formsubmit.co/${personal.email}`;
const THANKS_URL = `${window.location.origin}/?sent=1#contact`;
const USE_API = import.meta.env.PROD && !FORMSPREE;

/** Backup delivery: native browser POST to FormSubmit (no backend, no signup). */
function submitViaFormSubmit(form: HTMLFormElement, name: string, email: string) {
  const setHidden = (fieldName: string, value: string) => {
    let input = form.querySelector<HTMLInputElement>(`input[name="${fieldName}"]`);
    if (!input) {
      input = document.createElement("input");
      input.type = "hidden";
      input.name = fieldName;
      form.appendChild(input);
    }
    input.value = value;
  };
  setHidden("_subject", `Portfolio message from ${name}`);
  setHidden("_replyto", email);
  setHidden("_next", THANKS_URL);
  form.action = FORMSUBMIT_ACTION;
  form.method = "POST";
  form.submit(); // bypasses React handler and navigates to FormSubmit, then back to ?sent=1
}

const links = [
  { label: "Email", value: personal.email, href: `mailto:${personal.email}`, icon: Mail },
  { label: "Phone", value: personal.phone, href: `tel:${personal.phoneHref}`, icon: Phone },
  { label: "LinkedIn", value: "raj-kumar-0a6ba1322", href: personal.linkedin, icon: Linkedin, external: true },
  { label: "GitHub", value: "Rajkumar-2724", href: personal.github, icon: Github, external: true },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("sent") === "1") {
      setStatus("sent");
      window.history.replaceState({}, "", window.location.pathname + "#contact");
    }
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // honeypot for bots

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    setStatus("sending");
    try {
      if (FORMSPREE) {
        const res = await fetch(FORMSPREE, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("Delivery failed");
      } else if (USE_API) {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message, website: data.get("website") }),
        });
        if (res.ok) {
          // delivered through SMTP
        } else {
          // SMTP rejected the message (e.g. invalid app password) - use backup delivery
          submitViaFormSubmit(form, name, email);
          return;
        }
      } else {
        submitViaFormSubmit(form, name, email);
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const field = "w-full rounded-lg border border-white/15 bg-ink-800 px-4 py-3 text-white placeholder:text-white/30 transition-colors focus:border-lime focus:outline-none";

  return (
    <Section id="contact">
      <SectionHeading title="Let's connect" lead="I'm open to internships and opportunities, and happy to talk about AI and software projects." />
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <ul className="space-y-3">
            {links.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label}>
                <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-xl border border-white/10 p-4 transition-colors hover:border-cobalt hover:bg-cobalt/10">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cobalt/20 text-lime"><Icon size={20} /></span>
                  <span className="min-w-0">
                    <span className="block text-sm text-white/50">{label}</span>
                    <span className="block truncate font-semibold text-white">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="space-y-4" aria-label="Contact form">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-white">Name</label>
              <input id="name" name="name" required autoComplete="name" className={field} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-white">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-white">Message</label>
              <textarea id="message" name="message" required rows={5} className={field} placeholder="How can I help?" />
            </div>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <button type="submit" disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95 disabled:opacity-60">
              <Send size={18} /> {status === "sending" ? "Sending..." : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="min-h-6 text-sm">
              {status === "sent" && <span className="text-lime">Message sent. Thank you, I'll reply soon.</span>}
              {status === "error" && (
                <span className="text-white/80">
                  Couldn't send right now. Please email{" "}
                  <a className="underline text-lime" href={`mailto:${personal.email}`}>{personal.email}</a> directly.
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

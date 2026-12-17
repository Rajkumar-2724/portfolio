import { useEffect, useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { personal } from "../data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

/**
 * Contact form delivery: native browser POST to FormSubmit.co, which forwards
 * every message straight to personal.email. No backend, no SMTP, no signup.
 * The first submission triggers a one-time confirmation email to the owner.
 */
const FORMSUBMIT_ACTION = `https://formsubmit.co/${personal.email}`;
const THANKS_URL = `${window.location.origin}/?sent=1#contact`;

const links = [
  { label: "Email", value: personal.email, href: `mailto:${personal.email}`, icon: Mail },
  { label: "Phone", value: personal.phone, href: `tel:${personal.phoneHref}`, icon: Phone },
  { label: "LinkedIn", value: "raj-kumar-0a6ba1322", href: personal.linkedin, icon: Linkedin, external: true },
  { label: "GitHub", value: "Rajkumar-2724", href: personal.github, icon: Github, external: true },
];

type Status = "idle" | "sent";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("sent") === "1") {
      setStatus("sent");
      window.history.replaceState({}, "", window.location.pathname + "#contact");
    }
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // honeypot for bots

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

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
    form.submit(); // navigates to FormSubmit, then back to ?sent=1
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
            <button type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95">
              <Send size={18} /> Send message
            </button>
            <p role="status" aria-live="polite" className="min-h-6 text-sm">
              {status === "sent" && <span className="text-lime">Message sent. Thank you, I'll reply soon.</span>}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

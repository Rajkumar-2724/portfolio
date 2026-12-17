import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { personal } from "../data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

/**
 * Contact form: posts directly to Web3Forms from the browser (the method their
 * docs recommend). Messages are delivered straight to the owner's inbox with
 * no SMTP setup, no confirmation step, and no backend.
 */
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_KEY = "62ae035c-4e34-4ffe-8de8-5fe0d43dfb07";

const links = [
  { label: "Email", value: personal.email, href: `mailto:${personal.email}`, icon: Mail },
  { label: "Phone", value: personal.phone, href: `tel:${personal.phoneHref}`, icon: Phone },
  { label: "LinkedIn", value: "raj-kumar-0a6ba1322", href: personal.linkedin, icon: Linkedin, external: true },
  { label: "GitHub", value: "Rajkumar-2724", href: personal.github, icon: Github, external: true },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // honeypot for bots

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    setStatus("sending");
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name,
          email,
          message,
          subject: `Portfolio message from ${name}`,
          botcheck: "",
        }),
      });
      const result = (await res.json().catch(() => ({}))) as { success?: boolean | string };
      if (!res.ok || String(result.success) !== "true") throw new Error("Delivery failed");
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
            <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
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

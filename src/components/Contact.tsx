import { useEffect, useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { personal } from "../data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

/**
 * Contact form delivery: fast in-page AJAX POST to FormSubmit.co first (no page
 * reload, instant feedback), with a native form POST as fallback if AJAX fails.
 * Messages forward straight to personal.email. The very first submission needs
 * a one-time confirmation click in the owner's inbox.
 */
const FORMSUBMIT_AJAX = `https://formsubmit.co/ajax/${personal.email}`;
const FORMSUBMIT_ACTION = `https://formsubmit.co/${personal.email}`;
const THANKS_URL = `${window.location.origin}/?sent=1#contact`;
const AJAX_TIMEOUT_MS = 6000;

const links = [
  { label: "Email", value: personal.email, href: `mailto:${personal.email}`, icon: Mail },
  { label: "Phone", value: personal.phone, href: `tel:${personal.phoneHref}`, icon: Phone },
  { label: "LinkedIn", value: "raj-kumar-0a6ba1322", href: personal.linkedin, icon: Linkedin, external: true },
  { label: "GitHub", value: "Rajkumar-2724", href: personal.github, icon: Github, external: true },
];

type Status = "idle" | "sending" | "sent";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("sent") === "1") {
      setStatus("sent");
      window.history.replaceState({}, "", window.location.pathname + "#contact");
    }
  }, []);

  function prepareHiddenFields(form: HTMLFormElement, name: string, email: string) {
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
  }

  function submitNatively(form: HTMLFormElement) {
    form.action = FORMSUBMIT_ACTION;
    form.method = "POST";
    form.submit();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // honeypot for bots

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    prepareHiddenFields(form, name, email);

    setStatus("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), AJAX_TIMEOUT_MS);
    try {
      const res = await fetch(FORMSUBMIT_AJAX, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio message from ${name}`,
          _replyto: email,
          _captcha: "false", // skip captcha check to avoid extra delay
        }),
        signal: controller.signal,
      });
      const result = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      const ok = res.ok && String(result.success) === "true";
      window.clearTimeout(timer);
      if (ok) {
        form.reset();
        setStatus("sent");
        return;
      }
      submitNatively(form); // AJAX rejected - fall back
    } catch {
      window.clearTimeout(timer);
      submitNatively(form); // timeout / network error - fall back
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
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

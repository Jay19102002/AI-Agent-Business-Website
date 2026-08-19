import { useState } from "react";
import { Star, CheckCircle2, MessageCircle, Phone, Instagram, Linkedin, Youtube } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { GlowBackdrop, Reveal, SectionHeading, WHATSAPP_URL, PHONE_NUMBER } from "./primitives";

const TESTIMONIALS = [
  { quote: "We were missing dozens of leads every week because nobody could answer calls instantly. Our AI agent now responds 24/7 and automatically books appointments.", name: "Rahul Sharma", role: "Real Estate Business Owner, Mumbai" },
  { quote: "Our clinic used to lose patients to busy phone lines. The Hindi voice agent now confirms appointments and sends reminders without any staff effort.", name: "Dr. Neha Kulkarni", role: "Multi-speciality Clinic, Pune" },
  { quote: "Follow-up calls to coaching enquiries used to take two counsellors. The AI agent handles the first call and only sends us serious admissions.", name: "Amit Bansal", role: "Founder, Career Coaching Institute, Delhi" },
  { quote: "During sale season our support line was flooded. AI voice + WhatsApp automation cut our call-centre cost by nearly 40% in three months.", name: "Sindhu Rao", role: "E-commerce Operations Head, Bengaluru" },
];

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading eyebrow="Social proof" title="Trusted by Growing Indian Businesses" />
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <figure className="glass-card h-full rounded-3xl p-7">
                <div className="flex gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="bg-brand grid size-10 place-items-center rounded-full text-sm font-bold text-primary-foreground">
                    {t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  { q: "Can the AI speak Hindi?", a: "Yes. The AI voice agent can be configured for Hindi, English, Hinglish, and other supported languages, with a natural accent your customers are comfortable with." },
  { q: "Can I use my existing phone number?", a: "In most cases yes. Existing numbers can be connected depending on your telecom and voice setup — we review your current provider and recommend the cleanest routing option." },
  { q: "Can the AI transfer calls to my employees?", a: "Yes. You can configure rules for transferring important or complex calls to human team members, with full context passed along." },
  { q: "Can it book appointments?", a: "Yes. It connects with Google Calendar, Calendly, and most booking systems to schedule, reschedule, and confirm appointments automatically." },
  { q: "Can the AI call my leads automatically?", a: "Yes. You can configure outbound campaigns and automated follow-ups so every new lead is contacted within seconds." },
  { q: "Can I customize what the AI says?", a: "Yes. The AI is customized with your business information, tone, FAQs, scripts, and workflows before it ever speaks to a customer." },
  { q: "Are calls recorded?", a: "Recording depends on the configured setup and applicable consent and privacy requirements. We help you enable recording and disclosures correctly for your use case." },
  { q: "How much does it cost?", a: "Plans start at ₹4,999/month, with higher-volume Growth and Business plans and custom enterprise pricing available." },
];

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
        </Reveal>
        <Reveal delay={80}>
          <Accordion type="single" collapsible className="mx-auto mt-12 max-w-3xl">
            {FAQS.map((f) => (
              <AccordionItem
                key={f.q}
                value={f.q}
                className="glass-card mb-3 rounded-2xl border px-5"
              >
                <AccordionTrigger className="text-left text-base font-medium hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

const INDUSTRY_OPTIONS = ["Real Estate", "Healthcare", "Coaching & Education", "Restaurants", "E-commerce", "Financial Services", "Travel", "Home Services", "Other"];
const VOLUME_OPTIONS = ["Under 200 calls", "200–1,000 calls", "1,000–5,000 calls", "5,000+ calls"];

export function LeadForm() {
  const [sent, setSent] = useState(false);

  return (
    <section id="lead" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <GlowBackdrop />
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Get started"
              title="Get Your Custom AI Voice Agent Plan"
              subtitle="Tell us about your calls and we'll design an automation plan with pricing, workflows, and a live demo agent."
            />
            <ul className="mt-8 grid gap-3 text-sm text-muted-foreground">
              {["Free consultation call", "Custom agent script for your business", "Go live in under 7 days"].map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" /> {x}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="whatsapp" size="pill" asChild>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-4" /> Chat on WhatsApp
                </a>
              </Button>
              <Button variant="glass" size="pill" asChild>
                <a href="tel:+919876543210">
                  <Phone className="size-4" /> {PHONE_NUMBER}
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass-card glow-ring rounded-4xl p-7 sm:p-9">
              {sent ? (
                <div className="grid place-items-center py-16 text-center">
                  <CheckCircle2 className="size-12 text-[var(--success)]" />
                  <p className="font-display mt-5 text-xl font-bold">
                    Thanks! Our AI automation specialist will contact you shortly.
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Prefer instant replies? Message us on WhatsApp.
                  </p>
                  <Button variant="whatsapp" size="pill" className="mt-6" asChild>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                      Continue on WhatsApp
                    </a>
                  </Button>
                </div>
              ) : (
                <form
                  className="grid gap-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" required placeholder="Rahul Sharma" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="business">Business Name</Label>
                      <Input id="business" required placeholder="Sharma Realty" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" required type="tel" placeholder="+91 98765 43210" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" required type="email" placeholder="you@company.in" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="industry">Industry</Label>
                      <select
                        id="industry"
                        required
                        defaultValue=""
                        className="h-9 rounded-md border border-input bg-surface px-3 text-sm text-foreground"
                      >
                        <option value="" disabled>Select industry</option>
                        {INDUSTRY_OPTIONS.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="volume">Monthly Call Volume</Label>
                      <select
                        id="volume"
                        required
                        defaultValue=""
                        className="h-9 rounded-md border border-input bg-surface px-3 text-sm text-foreground"
                      >
                        <option value="" disabled>Select volume</option>
                        {VOLUME_OPTIONS.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="goal">What do you want to automate?</Label>
                    <Textarea
                      id="goal"
                      rows={4}
                      placeholder="e.g. Answer missed calls, follow up with website leads, book site visits"
                    />
                  </div>
                  <Button type="submit" variant="hero" size="xl" className="mt-2 w-full">
                    Get My AI Automation Plan
                  </Button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <GlowBackdrop />
      <div className="section-shell">
        <Reveal>
          <div className="glass-card glow-ring rounded-4xl px-6 py-16 text-center sm:px-16">
            <h2 className="text-3xl font-bold text-balance sm:text-5xl">
              Your Next Employee Could Be an <span className="text-gradient">AI Voice Agent.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Automate calls, capture more leads, book more appointments, and give your customers
              24/7 support.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button variant="hero" size="xl" asChild>
                <a href="#lead">Get Started for ₹4,999/month</a>
              </Button>
              <Button variant="glass" size="xl" asChild>
                <a href="#demo">Book a Free Demo</a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

interface FooterProps {
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

const FOOTER_LINKS: { title: string; items: { label: string; href: string; action?: "privacy" | "terms" }[] }[] = [
  {
    title: "Company",
    items: [
      { label: "About", href: "#about" },
      { label: "AI Voice Agents", href: "#services" },
      { label: "Services", href: "#services" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Explore",
    items: [
      { label: "Industries", href: "#industries" },
      { label: "Integrations", href: "#integrations" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#lead" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", href: "#privacy", action: "privacy" },
      { label: "Terms & Conditions", href: "#terms", action: "terms" },
      { label: "Refund Policy", href: "#lead" },
    ],
  },
];

export function Footer({ onOpenPrivacy, onOpenTerms }: FooterProps) {
  return (
    <footer className="border-t border-border py-14">
      <div className="section-shell grid gap-10 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <a href="#top" className="flex items-center gap-2.5">
            <span className="bg-brand grid size-9 place-items-center rounded-xl text-primary-foreground">
              <Phone className="size-4" />
            </span>
            <span className="font-display text-lg font-bold">
              AgentNova<span className="text-primary">AI</span>
            </span>
          </a>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            AI-powered voice & workflow automation for modern businesses.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
              { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
              { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
              { icon: MessageCircle, label: "WhatsApp", href: WHATSAPP_URL },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-10 place-items-center rounded-xl border border-border bg-surface text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <s.icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <p className="font-display text-sm font-semibold">{col.title}</p>
              <ul className="mt-4 grid gap-2.5">
                {col.items.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={(e) => {
                        if (l.action === "privacy" && onOpenPrivacy) {
                          e.preventDefault();
                          onOpenPrivacy();
                        } else if (l.action === "terms" && onOpenTerms) {
                          e.preventDefault();
                          onOpenTerms();
                        }
                      }}
                      className="text-sm text-muted-foreground hover:text-primary cursor-pointer"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="section-shell mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} AgentNova AI. All rights reserved.</p>
        <p>
          Developed by <span className="font-semibold text-primary">Jay Dewangan</span>
        </p>
      </div>
    </footer>
  );
}

export function StickyCTAs() {
  return (
    <>
      <a
        href="#lead"
        className="bg-brand fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 rounded-l-xl px-3 py-4 text-xs font-semibold tracking-wide text-primary-foreground shadow-[var(--shadow-glow)] [writing-mode:vertical-rl] lg:block"
      >
        Book a Free Demo
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background/90 p-3 backdrop-blur-xl lg:hidden">
        <Button variant="whatsapp" size="pill" asChild>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="size-4" /> WhatsApp
          </a>
        </Button>
        <Button variant="hero" size="pill" asChild>
          <a href="tel:+919876543210">
            <Phone className="size-4" /> Call Now
          </a>
        </Button>
      </div>
    </>
  );
}

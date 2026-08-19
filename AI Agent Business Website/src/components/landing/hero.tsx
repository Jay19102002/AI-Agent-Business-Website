import { useEffect, useState } from "react";
import {
  PhoneCall,
  Menu,
  X,
  CheckCircle2,
  Clock,
  Languages,
  Plug,
  Sparkles,
  CalendarCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlowBackdrop, Reveal, Waveform, WHATSAPP_URL } from "./primitives";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Demo", href: "#demo" },
  { label: "Industries", href: "#industries" },
  { label: "ROI", href: "#roi" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "border-b border-border bg-background/85 backdrop-blur-xl" : ""
      }`}
    >
      <nav className="section-shell flex h-18 items-center justify-between py-3">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="bg-brand grid size-9 place-items-center rounded-xl text-primary-foreground">
            <PhoneCall className="size-4" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            AgentNova<span className="text-primary">AI</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {n.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="glass" size="pill" asChild>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </Button>
          <Button variant="hero" size="pill" asChild>
            <a href="#lead">Book a Free Demo</a>
          </Button>
        </div>

        <button
          className="grid size-10 place-items-center rounded-xl border border-border lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-xl lg:hidden">
          <div className="section-shell grid gap-1 py-4">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 text-sm text-muted-foreground hover:bg-surface hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
            <Button variant="hero" size="pill" className="mt-2" asChild>
              <a href="#lead" onClick={() => setOpen(false)}>
                Book a Free Demo
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

const BADGES = [
  { icon: Clock, label: "24/7 Availability" },
  { icon: Sparkles, label: "Human-Like Conversations" },
  { icon: Languages, label: "Hindi + English" },
  { icon: Plug, label: "Easy Integration" },
];

function CallCard() {
  const [seconds, setSeconds] = useState(83);
  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="glass-card glow-ring rounded-4xl relative overflow-hidden p-5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--success)] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[var(--success)]" />
            </span>
            Incoming call
          </span>
          <span>{`${mm}:${ss}`}</span>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div className="bg-brand grid size-12 place-items-center rounded-2xl text-primary-foreground">
            <PhoneCall className="size-5" />
          </div>
          <div>
            <p className="font-display text-base font-semibold">Priya Mehta</p>
            <p className="text-xs text-muted-foreground">+91 98213 44210 • New Lead</p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-border bg-surface p-4">
          <p className="text-[11px] tracking-wide text-primary uppercase">AI Agent speaking</p>
          <p className="mt-1.5 text-sm text-foreground/90">
            “Namaste Priya ji! I can book a site visit for the 2BHK in Andheri. Would Saturday 11 AM
            work for you?”
          </p>
          <Waveform className="mt-3 h-10" bars={32} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-border bg-surface-2 p-3">
            <p className="text-muted-foreground">Intent</p>
            <p className="mt-1 font-semibold">Site visit booking</p>
          </div>
          <div className="rounded-xl border border-border bg-surface-2 p-3">
            <p className="text-muted-foreground">Language</p>
            <p className="mt-1 font-semibold">Hinglish</p>
          </div>
        </div>
      </div>

      <div className="glass-card animate-float absolute -right-3 -bottom-6 flex items-center gap-2.5 rounded-2xl px-4 py-3 sm:-right-8">
        <CalendarCheck className="size-4 text-[var(--success)]" />
        <div>
          <p className="text-xs font-semibold">Appointment Booked</p>
          <p className="text-[11px] text-muted-foreground">Sat, 11:00 AM • Andheri West</p>
        </div>
      </div>

      <div className="glass-card animate-float absolute -top-6 -left-3 flex items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:-left-8">
        <CheckCircle2 className="size-4 text-primary" />
        <p className="text-[11px] font-medium">Lead qualified in 42s</p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <GlowBackdrop />
      <div className="section-shell grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 animate-pulse rounded-full bg-primary" />
            AI Voice Automation Agency • Made in India
          </span>
          <h1 className="mt-6 text-4xl leading-[1.05] font-bold text-balance sm:text-5xl lg:text-6xl">
            AI Voice Agents That Work <span className="text-gradient">24/7</span> for Your Business.
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Automate customer calls, generate leads, qualify prospects, book appointments, and handle
            customer support with human-like AI voice agents.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="hero" size="xl" asChild>
              <a href="#lead">Get Your AI Voice Agent</a>
            </Button>
            <Button variant="glass" size="xl" asChild>
              <a href="#demo">Book a Free Demo</a>
            </Button>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {BADGES.map((b) => (
              <li key={b.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                <b.icon className="size-4 text-primary" />
                {b.label}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <CallCard />
        </Reveal>
      </div>
    </section>
  );
}

import {
  Headphones,
  PhoneOutgoing,
  LifeBuoy,
  CalendarClock,
  Repeat,
  Megaphone,
  MessageCircle,
  Wand2,
  Building2,
  HeartPulse,
  GraduationCap,
  UtensilsCrossed,
  ShoppingBag,
  Landmark,
  Plane,
  Wrench,
  Clock,
  Zap,
  IndianRupee,
  CalendarCheck,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";

const SERVICES = [
  { icon: Headphones, title: "AI Receptionist", desc: "Answers incoming calls, provides information, takes messages, and transfers calls to the right person." },
  { icon: PhoneOutgoing, title: "AI Sales Agent", desc: "Calls leads automatically, understands customer requirements, qualifies prospects, and schedules sales calls." },
  { icon: LifeBuoy, title: "AI Customer Support", desc: "Handles FAQs, order inquiries, complaints, service requests, and routine customer conversations." },
  { icon: CalendarClock, title: "AI Appointment Booking", desc: "Automatically schedules appointments through Google Calendar, Calendly, or your existing booking system." },
  { icon: Repeat, title: "AI Lead Follow-Up", desc: "Automatically calls new leads and follows up with prospects who haven't responded." },
  { icon: Megaphone, title: "AI Outbound Calling", desc: "Run automated campaigns for lead generation, surveys, reminders, confirmations, and customer reactivation." },
  { icon: MessageCircle, title: "AI WhatsApp + Voice", desc: "Connect voice calling with WhatsApp workflows for a complete customer communication system." },
  { icon: Wand2, title: "Custom AI Voice Agent", desc: "A fully customized agent trained on your products, services, FAQs, policies, and workflows." },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title={<>AI Voice Automation Built for Your Business</>}
            subtitle="Done-for-you voice agents, built, trained and managed by our team — not another tool you have to figure out."
          />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <article className="glass-card group h-full rounded-3xl p-6 transition-all hover:-translate-y-1 hover:border-primary/40">
                <span className="grid size-11 place-items-center rounded-2xl border border-border bg-surface-2 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <s.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "01", title: "Tell Us Your Business", desc: "We understand your business, customers, services, FAQs, and call requirements." },
  { n: "02", title: "We Build Your AI Agent", desc: "We create and train a customized AI voice agent around your business." },
  { n: "03", title: "Connect Your Systems", desc: "Integrate your CRM, calendar, website, WhatsApp, phone number, and other business tools." },
  { n: "04", title: "Launch & Automate", desc: "Your AI agent handles calls 24/7 while you monitor conversations and results." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading eyebrow="Process" title="Live in days, not months" subtitle="A simple four-step rollout handled end-to-end by our automation team." />
        </Reveal>
        <div className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute top-14 right-0 left-0 hidden h-px bg-linear-to-r from-transparent via-primary/40 to-transparent lg:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="glass-card relative h-full rounded-3xl p-6">
                <span className="text-gradient font-display text-3xl font-bold">{s.n}</span>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const INDUSTRIES = [
  { icon: Building2, title: "Real Estate", desc: "Automatically qualify property buyers and sellers and schedule site visits." },
  { icon: HeartPulse, title: "Healthcare", desc: "Handle appointment booking, reminders, confirmations, and basic patient queries." },
  { icon: GraduationCap, title: "Coaching & Education", desc: "Follow up with leads, answer course questions, and schedule counseling calls." },
  { icon: UtensilsCrossed, title: "Restaurants", desc: "Handle reservations, customer questions, and order-related calls." },
  { icon: ShoppingBag, title: "E-commerce", desc: "Handle order status, customer support, returns, and product inquiries." },
  { icon: Landmark, title: "Financial Services", desc: "Automate lead qualification, customer callbacks, and appointment scheduling." },
  { icon: Plane, title: "Travel", desc: "Handle inquiries, bookings, follow-ups, and customer support." },
  { icon: Wrench, title: "Home Services", desc: "Capture leads and automatically schedule service appointments." },
];

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading eyebrow="Industries" title="Industries We Serve" subtitle="Voice agents trained on the conversations that actually happen in your business." />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((s, i) => (
            <Reveal key={s.title} delay={i * 50}>
              <article className="glass-card h-full rounded-3xl p-6 transition-all hover:-translate-y-1 hover:border-accent/40">
                <s.icon className="size-6 text-accent" />
                <h3 className="mt-4 text-base font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const BENEFITS = [
  { icon: Clock, title: "24/7 Availability", desc: "Never miss a customer call." },
  { icon: Zap, title: "Instant Lead Response", desc: "Contact new leads within seconds." },
  { icon: IndianRupee, title: "Lower Operating Costs", desc: "Automate repetitive phone work." },
  { icon: CalendarCheck, title: "More Appointments", desc: "Automatically qualify and schedule customers." },
  { icon: ShieldCheck, title: "Consistent Conversations", desc: "Every customer receives the same professional experience." },
  { icon: TrendingUp, title: "Scalable Calling", desc: "Handle hundreds or thousands of calls without hiring more staff." },
];

export function Benefits() {
  return (
    <section id="benefits" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading eyebrow="Benefits" title="Why Businesses Choose AI Voice Agents" />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i * 70}>
              <div className="glass-card relative h-full overflow-hidden rounded-3xl p-7">
                <div className="bg-brand absolute inset-x-0 top-0 h-px opacity-60" />
                <b.icon className="size-6 text-primary" />
                <h3 className="mt-4 text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const CAPABILITIES = [
  "Natural conversations", "Hindi voice agents", "English voice agents", "Multilingual support",
  "Lead qualification", "Appointment booking", "Customer support", "Call transfers",
  "Call recording", "Call transcription", "CRM updates", "Automated follow-ups",
  "Outbound campaigns", "FAQ knowledge base", "Custom business knowledge", "Real-time analytics",
];

export function Capabilities() {
  return (
    <section className="py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading eyebrow="Capabilities" title="Everything Your AI Agent Can Do" subtitle="Sixteen production-ready capabilities, switched on based on what your business needs." />
        </Reveal>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {CAPABILITIES.map((c, i) => (
            <Reveal key={c} delay={i * 25}>
              <span className="glass-card inline-flex cursor-default items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                {c}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const INTEGRATIONS = [
  "Google Calendar", "HubSpot", "Salesforce", "Zoho CRM", "WhatsApp", "Slack", "Zapier",
  "Make", "Twilio", "AirTable", "Google Drive", "Website forms", "Custom APIs",
];

export function Integrations() {
  return (
    <section id="integrations" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading eyebrow="Integrations" title="Works With Your Existing Tools." subtitle="Your AI agent writes into the systems your team already uses." />
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {INTEGRATIONS.map((n, i) => (
            <Reveal key={n} delay={i * 40}>
              <div className="glass-card flex h-full items-center gap-3 rounded-2xl px-4 py-4 transition-all hover:-translate-y-1 hover:border-primary/40">
                <span className="bg-brand grid size-9 shrink-0 place-items-center rounded-xl text-xs font-bold text-primary-foreground">
                  {n.slice(0, 2).toUpperCase()}
                </span>
                <span className="text-sm font-medium">{n}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

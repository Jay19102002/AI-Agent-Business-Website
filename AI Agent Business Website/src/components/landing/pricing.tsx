import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHeading } from "./primitives";

const PLANS = [
  {
    name: "Starter",
    price: "₹4,999",
    period: "/month",
    tagline: "Perfect for small businesses.",
    cta: "Start with Starter",
    features: ["1 AI Voice Agent", "Up to 500 minutes/month", "Inbound calls", "Basic outbound calling", "Lead qualification", "FAQ handling", "Appointment booking", "Call transcripts", "Basic analytics", "Hindi + English", "Email support"],
  },
  {
    name: "Growth",
    price: "₹9,999",
    period: "/month",
    tagline: "For growing businesses that want serious call automation.",
    cta: "Choose Growth",
    popular: true,
    features: ["1–2 AI Voice Agents", "Up to 1,500 minutes/month", "Inbound + outbound calls", "Lead qualification", "Automated follow-ups", "Appointment scheduling", "CRM integration", "Call recordings", "Call transcripts", "Advanced analytics", "Hindi + English + additional languages", "Human call transfer", "Priority support"],
  },
  {
    name: "Business",
    price: "₹19,999",
    period: "/month",
    tagline: "For businesses with high call volume.",
    cta: "Choose Business",
    features: ["Up to 5 AI Voice Agents", "Up to 4,000 minutes/month", "Advanced inbound/outbound automation", "Multiple campaigns", "CRM + API integrations", "Advanced lead qualification", "Custom workflows", "Custom AI personality", "Advanced analytics", "Multiple languages", "Human handoff", "Dedicated support"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: " pricing",
    tagline: "For large organizations and high-volume call operations.",
    cta: "Talk to Our Team",
    features: ["Unlimited/custom AI agents", "Custom call volume", "Dedicated AI workflows", "Custom integrations", "Enterprise CRM integration", "API access", "Advanced reporting", "Dedicated account manager", "Priority support", "Custom deployment"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading eyebrow="Pricing" title="Simple AI Voice Agent Pricing" subtitle="Transparent monthly plans in ₹ INR. No long lock-ins, cancel or upgrade anytime." />
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-4">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 70}>
              <div
                className={`glass-card relative flex h-full flex-col rounded-3xl p-7 ${
                  p.popular ? "glow-ring border-primary/50" : ""
                }`}
              >
                {p.popular && (
                  <span className="bg-brand absolute -top-3 left-7 rounded-full px-3 py-1 text-[10px] font-bold tracking-wider text-primary-foreground uppercase">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-4 flex items-end gap-1">
                  <span className="font-display text-4xl font-bold">{p.price}</span>
                  <span className="pb-1 text-sm text-muted-foreground">{p.period}</span>
                </p>
                <p className="mt-3 text-sm text-muted-foreground">{p.tagline}</p>
                <ul className="mt-6 grid gap-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm text-foreground/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={p.popular ? "hero" : "glass"}
                  size="pill"
                  className="mt-7 w-full"
                  asChild
                >
                  <a href="#lead">{p.cta}</a>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-muted-foreground">
          Voice usage, telecom charges, and certain third-party integrations may be billed
          separately depending on your requirements.
        </p>
      </div>
    </section>
  );
}

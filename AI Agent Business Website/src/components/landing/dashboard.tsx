import { Activity, PhoneIncoming, PhoneMissed, Users, CalendarCheck, Timer, Percent, PhoneCall } from "lucide-react";
import { Reveal, SectionHeading, Waveform } from "./primitives";

const KPIS = [
  { icon: PhoneCall, label: "Calls today", value: "184", delta: "+12%" },
  { icon: Activity, label: "Total calls", value: "5,412", delta: "+8%" },
  { icon: PhoneIncoming, label: "Answered calls", value: "5,287", delta: "97.6%" },
  { icon: PhoneMissed, label: "Missed calls", value: "125", delta: "-31%" },
  { icon: Users, label: "Leads qualified", value: "1,043", delta: "+19%" },
  { icon: CalendarCheck, label: "Appointments booked", value: "486", delta: "+24%" },
  { icon: Percent, label: "Conversion rate", value: "19.7%", delta: "+3.1%" },
  { icon: Timer, label: "Avg. call duration", value: "2m 48s", delta: "-14s" },
];

const CONVERSATIONS = [
  { name: "Ankit Verma", number: "+91 99876 21340", tag: "Site visit booked", city: "Pune", value: "₹85,00,000", time: "2 min ago" },
  { name: "Sneha Iyer", number: "+91 98450 77112", tag: "Lead qualified", city: "Bengaluru", value: "₹12,500", time: "9 min ago" },
  { name: "Mohd. Faizan", number: "+91 90123 48876", tag: "Support resolved", city: "Lucknow", value: "₹3,299", time: "21 min ago" },
  { name: "Kavya Reddy", number: "+91 96543 11220", tag: "Callback scheduled", city: "Hyderabad", value: "₹48,000", time: "37 min ago" },
];

export function DashboardPreview() {
  return (
    <section className="py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading eyebrow="Dashboard" title="Every Call, Measured in Real Time" subtitle="Track calls, leads, appointments and transcripts from one clean control room." />
        </Reveal>

        <Reveal delay={100}>
          <div className="glass-card mt-14 rounded-4xl p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="bg-brand grid size-10 place-items-center rounded-2xl text-primary-foreground">
                  <Activity className="size-5" />
                </span>
                <div>
                  <p className="font-display font-semibold">Sharma Realty • AI Agent “Aarohi”</p>
                  <p className="text-xs text-muted-foreground">Hindi + English • Inbound & Outbound</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-[var(--success)]">
                <span className="size-2 animate-pulse rounded-full bg-[var(--success)]" /> Agent online
              </span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {KPIS.map((k) => (
                <div key={k.label} className="rounded-2xl border border-border bg-surface p-4">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <k.icon className="size-4" />
                    <span className="text-[11px] text-primary">{k.delta}</span>
                  </div>
                  <p className="font-display mt-3 text-2xl font-bold">{k.value}</p>
                  <p className="text-xs text-muted-foreground">{k.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="rounded-2xl border border-border bg-surface p-5">
                <p className="text-sm font-semibold">Recent conversations</p>
                <div className="mt-4 grid gap-2">
                  {CONVERSATIONS.map((c) => (
                    <div
                      key={c.number}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-medium">{c.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {c.number} • {c.city}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="rounded-full border border-primary/40 px-3 py-1 text-primary">
                          {c.tag}
                        </span>
                        <span className="font-medium">{c.value}</span>
                        <span className="text-muted-foreground">{c.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-5">
                <p className="text-sm font-semibold">Live transcript</p>
                <Waveform className="mt-3 h-10" bars={26} />
                <div className="mt-4 grid gap-3 text-xs">
                  <p className="rounded-xl bg-surface-2 px-3 py-2 text-muted-foreground">
                    <span className="text-primary">AI:</span> Namaste! Sharma Realty se Aarohi bol
                    rahi hoon. Aap 2BHK ke liye enquiry kar rahe the?
                  </p>
                  <p className="rounded-xl bg-surface-2 px-3 py-2 text-muted-foreground">
                    <span className="text-accent">Customer:</span> Haan, budget around ₹85 lakh hai.
                  </p>
                  <p className="rounded-xl bg-surface-2 px-3 py-2 text-muted-foreground">
                    <span className="text-primary">AI:</span> Perfect. Main Saturday 11 AM ka site
                    visit book kar deti hoon.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

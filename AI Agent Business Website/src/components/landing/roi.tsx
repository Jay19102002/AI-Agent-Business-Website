import { useMemo, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Reveal, SectionHeading, inr } from "./primitives";

function Field({
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label className="text-sm text-muted-foreground">{label}</label>
        <span className="font-display text-sm font-semibold text-primary">
          {suffix === "₹" ? inr(value) : `${value.toLocaleString("en-IN")}${suffix}`}
        </span>
      </div>
      <Slider
        className="mt-3"
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={([v]) => onChange(v ?? value)}
      />
    </div>
  );
}

export function RoiCalculator() {
  const [calls, setCalls] = useState(1200);
  const [duration, setDuration] = useState(3);
  const [staffCost, setStaffCost] = useState(60000);
  const [leads, setLeads] = useState(400);
  const [conversion, setConversion] = useState(12);

  const r = useMemo(() => {
    const minutes = calls * duration;
    const plan = minutes <= 500 ? 4999 : minutes <= 1500 ? 9999 : minutes <= 4000 ? 19999 : 19999;
    const usage = Math.max(0, minutes - 4000) * 4;
    const monthlyCost = plan + usage;
    const savings = Math.max(0, staffCost - monthlyCost);
    const extraLeads = Math.round(leads * 0.35);
    const appointments = Math.round((leads + extraLeads) * (conversion / 100) * 1.4);
    const roi = monthlyCost > 0 ? ((savings + extraLeads * 350) / monthlyCost) * 100 : 0;
    return { monthlyCost, savings, extraLeads, appointments, roi };
  }, [calls, duration, staffCost, leads, conversion]);

  const stats = [
    { label: "Monthly automation cost", value: inr(r.monthlyCost) },
    { label: "Potential monthly savings", value: inr(r.savings) },
    { label: "Additional leads handled", value: `+${r.extraLeads}` },
    { label: "Potential appointments", value: `${r.appointments}/mo` },
    { label: "Estimated ROI", value: `${Math.round(r.roi)}%`, highlight: true },
  ];

  return (
    <section id="roi" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="ROI calculator"
            title="See How Much You Can Save With AI Voice Automation."
            subtitle="Move the sliders to match your business and see your estimated monthly impact."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="glass-card grid gap-7 rounded-3xl p-7 sm:p-9">
              <Field label="Monthly calls" value={calls} min={100} max={10000} step={100} suffix=" calls" onChange={setCalls} />
              <Field label="Average call duration" value={duration} min={1} max={15} step={1} suffix=" min" onChange={setDuration} />
              <Field label="Current employee / call-centre cost" value={staffCost} min={10000} max={500000} step={5000} suffix="₹" onChange={setStaffCost} />
              <Field label="Monthly leads" value={leads} min={20} max={5000} step={20} suffix=" leads" onChange={setLeads} />
              <Field label="Average conversion rate" value={conversion} min={1} max={60} step={1} suffix="%" onChange={setConversion} />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass-card glow-ring grid h-full content-start gap-3 rounded-3xl p-7 sm:p-9">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className={`flex items-center justify-between rounded-2xl border border-border px-5 py-4 ${
                    s.highlight ? "bg-brand text-primary-foreground" : "bg-surface"
                  }`}
                >
                  <span className={`text-sm ${s.highlight ? "" : "text-muted-foreground"}`}>
                    {s.label}
                  </span>
                  <span className="font-display text-xl font-bold">{s.value}</span>
                </div>
              ))}
              <p className="mt-2 text-xs text-muted-foreground">
                Estimates only. Actual results depend on your call volume, offer, and telecom setup.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

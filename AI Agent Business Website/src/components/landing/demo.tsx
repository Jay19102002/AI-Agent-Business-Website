import { useEffect, useRef, useState } from "react";
import { Phone, PhoneOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlowBackdrop, Reveal, SectionHeading, Waveform } from "./primitives";

type State = "idle" | "connecting" | "live";

const LINES = [
  "Namaste! You've reached AgentNova AI. How can I help you today?",
  "We build AI voice agents that answer and make calls for your business, 24/7.",
  "Plans start at ₹4,999 per month with Hindi and English support.",
  "Would you like me to book a free demo with our automation specialist?",
];

export function DemoSection() {
  const [state, setState] = useState<State>("idle");
  const [seconds, setSeconds] = useState(0);
  const [line, setLine] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    if (state !== "live") return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    const l = setInterval(() => setLine((i) => (i + 1) % LINES.length), 4200);
    return () => {
      clearInterval(t);
      clearInterval(l);
    };
  }, [state]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const start = () => {
    setState("connecting");
    setSeconds(0);
    setLine(0);
    timers.current.push(setTimeout(() => setState("live"), 1800));
  };
  const end = () => setState("idle");

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <section id="demo" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <GlowBackdrop />
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Live demo"
            title="Experience Your AI Agent Before You Buy."
            subtitle="Ask anything about our services — the agent answers like a trained team member."
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="glass-card glow-ring mx-auto mt-14 max-w-3xl rounded-4xl p-8 sm:p-12">
            <div className="flex flex-col items-center text-center">
              <div className="relative grid size-28 place-items-center">
                {state === "live" && (
                  <>
                    <span className="animate-pulse-ring absolute inset-0 rounded-full border border-primary/60" />
                    <span
                      className="animate-pulse-ring absolute inset-0 rounded-full border border-primary/40"
                      style={{ animationDelay: "0.8s" }}
                    />
                  </>
                )}
                <span className="bg-brand grid size-20 place-items-center rounded-full text-primary-foreground">
                  {state === "connecting" ? (
                    <Loader2 className="size-8 animate-spin" />
                  ) : (
                    <Phone className="size-8" />
                  )}
                </span>
              </div>

              <p className="mt-6 text-sm tracking-wide text-muted-foreground uppercase">
                {state === "idle" && "AI Agent ready"}
                {state === "connecting" && "Connecting..."}
                {state === "live" && (
                  <span className="text-[var(--success)]">AI Agent Online</span>
                )}
              </p>

              {state === "live" ? (
                <>
                  <p className="font-display mt-2 text-3xl font-bold tabular-nums">{`${mm}:${ss}`}</p>
                  <Waveform className="mt-5 h-16 w-full max-w-md" bars={44} />
                  <div className="mt-6 min-h-16 max-w-lg rounded-2xl border border-border bg-surface px-5 py-4 text-sm text-foreground/90">
                    “{LINES[line]}”
                  </div>
                  <Button variant="destructive" size="xl" className="mt-8 rounded-full" onClick={end}>
                    <PhoneOff className="size-4" /> End Call
                  </Button>
                </>
              ) : (
                <>
                  <h3 className="mt-3 text-2xl font-bold">Call Our AI Agent</h3>
                  <p className="mt-2 max-w-md text-sm text-muted-foreground">
                    Ask anything about our services.
                  </p>
                  <Button
                    variant="hero"
                    size="xl"
                    className="mt-8"
                    onClick={start}
                    disabled={state === "connecting"}
                  >
                    <Phone className="size-4" />
                    {state === "connecting" ? "Connecting..." : "Call Our AI Agent"}
                  </Button>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

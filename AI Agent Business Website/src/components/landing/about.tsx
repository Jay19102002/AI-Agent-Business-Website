import {
  Brain,
  Code2,
  Cpu,
  Database,
  Layout,
  LineChart,
  Mic,
  Workflow,
  Sparkles,
  ArrowRight,
  Terminal,
  Layers,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlowBackdrop, Reveal, SectionHeading } from "./primitives";

const TECH_STACK = [
  {
    category: "AI & LLM Orchestration",
    icon: Brain,
    items: [
      "Autonomous Agents",
      "Advanced RAG",
      "Pinecone",
      "Cohere",
      "ElevenLabs Voice AI",
      "n8n Workflow Automation",
    ],
  },
  {
    category: "Languages & Core Development",
    icon: Code2,
    items: [
      "Python",
      "SQL",
      "Predictive Modeling",
      "Algorithmic Workflows",
    ],
  },
  {
    category: "Data & Analytics",
    icon: LineChart,
    items: [
      "Power BI",
      "Statistical Analysis",
      "Data Intelligence Pipelines",
    ],
  },
  {
    category: "Web & Design Tools",
    icon: Layout,
    items: ["Figma", "Webflow"],
  },
];

const PROJECTS = [
  {
    icon: Cpu,
    title: "Autonomous Recommendation Engines",
    description:
      "Engineered intelligent pipelines designed to automate business insights and deliver precise predictive modeling (such as customer churn forecasting).",
    badge: "Predictive Analytics",
  },
  {
    icon: Mic,
    title: "Voice AI & Custom RAG Integration",
    description:
      "Developed interactive voice assistant capabilities combining ElevenLabs with real-time, context-aware RAG databases.",
    badge: "Voice & Vector AI",
  },
  {
    icon: Database,
    title: "End-to-End Data Pipelines",
    description:
      "Created streamlined data architectures to ingest, transform, and visualize business intelligence using modern analytical frameworks.",
    badge: "Data Intelligence",
  },
];

export function AboutMe() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <GlowBackdrop />
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title={<>Engineering the Next Wave of Autonomous AI</>}
            subtitle="Bridging software engineering and intelligent agent automation."
          />
        </Reveal>

        {/* Intro & Bio Card */}
        <Reveal delay={100}>
          <div className="glass-card glow-ring mt-14 rounded-4xl p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
                  <GraduationCap className="size-4" />
                  Postgraduate Computer Applications (MCA) Candidate
                </div>
                <h3 className="font-display text-2xl font-bold sm:text-3xl text-balance">
                  Hi, I’m <span className="text-gradient">Jay Dewangan</span>
                </h3>
                <p className="text-base text-foreground/90 leading-relaxed">
                  Welcome! If you are exploring the cutting edge of AI agent automation, intelligent workflows, and next-generation language model architectures, you are in the right place.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  I’m Jay Dewangan, an AI Agent Developer and Postgraduate Computer Applications (MCA) candidate. My work sits at the intersection of robust software engineering and autonomous AI—designing intelligent systems that don't just process data, but actively reason, automate, and execute complex tasks.
                </p>
              </div>

              {/* Highlighting Card */}
              <div className="rounded-3xl border border-border bg-surface/80 p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="bg-brand grid size-10 place-items-center rounded-2xl text-primary-foreground">
                    <Terminal className="size-5" />
                  </span>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">AI Agent Developer</h4>
                    <p className="text-xs text-muted-foreground">Jay Dewangan • MCA Candidate</p>
                  </div>
                </div>
                <div className="border-t border-border pt-4 text-xs space-y-2.5 text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span>Core Focus</span>
                    <span className="font-medium text-foreground">Autonomous Agents & RAG</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Workflow Engine</span>
                    <span className="font-medium text-primary">n8n + Pinecone</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Voice Integration</span>
                    <span className="font-medium text-foreground">ElevenLabs Voice AI</span>
                  </div>
                </div>
              </div>
            </div>

            {/* What I Do Sub-section */}
            <div className="mt-12 border-t border-border pt-10">
              <div className="flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider">
                <Workflow className="size-4" />
                <span>What I Do: Bridging AI and Automation</span>
              </div>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
                The modern technological landscape is shifting rapidly from static software to dynamic, autonomous agents. My core focus is building intelligent automation pipelines and Advanced Retrieval-Augmented Generation (RAG) architectures that empower systems to think contextually and act efficiently.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
                Whether it's orchestrating multi-step workflows with tools like n8n, integrating vector databases like Pinecone, or deploying voice-enabled AI assistants via ElevenLabs, I specialize in turning complex AI concepts into production-ready solutions.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Core Technical Stack */}
        <div className="mt-16">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-primary uppercase tracking-wide">
                <Layers className="size-3.5" /> Core Technical Stack
              </span>
              <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
                Toolkit & Daily Technologies
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Building reliable AI systems requires a diverse and modern toolkit. Here is a snapshot of the technologies I work with daily:
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((group, idx) => (
              <Reveal key={group.category} delay={idx * 60}>
                <div className="glass-card h-full rounded-3xl p-6 transition-all hover:-translate-y-1 hover:border-primary/40">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-2xl border border-border bg-surface-2 text-primary">
                      <group.icon className="size-5" />
                    </span>
                    <h4 className="font-semibold text-sm text-foreground">{group.category}</h4>
                  </div>
                  <ul className="mt-5 space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="size-1.5 rounded-full bg-primary/70" />
                        <span className="font-medium text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Featured Projects & Innovations */}
        <div className="mt-20">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-accent uppercase tracking-wide">
                <Sparkles className="size-3.5" /> Portfolio
              </span>
              <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
                Featured Projects & Innovations
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                My journey in software engineering and AI has led to the development of several high-impact solutions:
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PROJECTS.map((proj, idx) => (
              <Reveal key={proj.title} delay={idx * 80}>
                <div className="glass-card h-full rounded-3xl p-7 flex flex-col justify-between transition-all hover:-translate-y-1 hover:border-accent/40">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-2xl border border-border bg-surface text-accent">
                        <proj.icon className="size-5" />
                      </span>
                      <span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-[11px] font-semibold text-accent">
                        {proj.badge}
                      </span>
                    </div>
                    <h4 className="mt-6 text-lg font-bold text-foreground">{proj.title}</h4>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Let's Build Something Intelligent CTA */}
        <Reveal delay={120}>
          <div className="glass-card glow-ring mt-16 rounded-4xl p-8 text-center sm:p-12">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Let's Build Something <span className="text-gradient">Intelligent</span>
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
              The future belongs to automated, adaptive systems. If you're looking to collaborate on advanced AI agent architectures, automate complex business workflows, or push the boundaries of what LLMs can achieve, let's connect and build the next wave of intelligent software together!
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button variant="hero" size="xl" asChild>
                <a href="#lead">
                  Connect & Collaborate <ArrowRight className="size-4 ml-1" />
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

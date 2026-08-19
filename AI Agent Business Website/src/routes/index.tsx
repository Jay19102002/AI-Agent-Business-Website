import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Hero, Navbar } from "@/components/landing/hero";
import { AboutMe } from "@/components/landing/about";
import { PrivacyPolicyModal, TermsModal } from "@/components/landing/legal";
import {
  Benefits,
  Capabilities,
  HowItWorks,
  Industries,
  Integrations,
  Services,
} from "@/components/landing/sections";
import { Pricing } from "@/components/landing/pricing";
import { DemoSection } from "@/components/landing/demo";
import { RoiCalculator } from "@/components/landing/roi";
import { DashboardPreview } from "@/components/landing/dashboard";
import {
  FAQ,
  FinalCTA,
  Footer,
  LeadForm,
  StickyCTAs,
  Testimonials,
} from "@/components/landing/closing";

const TITLE = "AgentNova AI | AI Voice Agents & Autonomous Workflows";
const DESC =
  "Human-like AI voice agents and autonomous workflows that answer calls, qualify leads, and book appointments 24/7. Developed by Jay Dewangan.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <Navbar />
      <main>
        <Hero />
        <AboutMe />
        <Services />
        <HowItWorks />
        <Pricing />
        <DemoSection />
        <Industries />
        <Benefits />
        <Capabilities />
        <Integrations />
        <RoiCalculator />
        <DashboardPreview />
        <Testimonials />
        <FAQ />
        <LeadForm />
        <FinalCTA />
      </main>
      <Footer
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenTerms={() => setTermsOpen(true)}
      />
      <StickyCTAs />

      <PrivacyPolicyModal open={privacyOpen} onOpenChange={setPrivacyOpen} />
      <TermsModal open={termsOpen} onOpenChange={setTermsOpen} />
    </div>
  );
}


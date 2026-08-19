import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface LegalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PrivacyPolicyModal({ open, onOpenChange }: LegalModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-3xl overflow-y-auto rounded-3xl border-border bg-background/95 p-6 backdrop-blur-xl sm:p-8">
        <DialogHeader className="border-b border-border pb-4">
          <DialogTitle className="text-2xl font-bold">Privacy Policy</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Last updated: August 17, 2026 • AgentNova AI
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-6 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h3 className="text-base font-semibold text-foreground mb-2">1. Overview</h3>
            <p>
              AgentNova AI (“we”, “our”, or “us”) respects your privacy and is committed to protecting the personal data of our website visitors, clients, and end-users. This Privacy Policy outlines how we collect, use, store, and safeguard information when you use our website, AI voice agents, and automation services.
            </p>
          </section>

          <section>
            <h3 className="text-base font-semibold text-foreground mb-2">2. Information We Collect</h3>
            <p>We may collect the following categories of information:</p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li><strong className="text-foreground">Contact & Lead Details:</strong> Name, business name, phone number, email address, monthly call volume, and automation goals submitted via lead forms or WhatsApp.</li>
              <li><strong className="text-foreground">Voice Data & Transcripts:</strong> Audio recordings, call metadata (duration, caller ID, timestamp), and conversation transcripts processed by our AI voice agents to fulfill inquiries, qualify leads, and schedule appointments.</li>
              <li><strong className="text-foreground">Technical & Usage Data:</strong> IP address, browser type, device information, operating system, and interaction analytics collected through log files and performance tracking tools.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-base font-semibold text-foreground mb-2">3. How We Use Your Information</h3>
            <p>Information collected is used strictly to:</p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li>Configure, train, and deploy customized AI agents tailored to your business operations.</li>
              <li>Execute inbound/outbound calls, schedule appointments, and connect integrations (CRMs, Calendars, WhatsApp).</li>
              <li>Improve voice recognition accuracy, multi-turn reasoning, and system latency.</li>
              <li>Respond to inquiries, send service notifications, and deliver customer support.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-base font-semibold text-foreground mb-2">4. Data Storage & Security</h3>
            <p>
              We enforce enterprise-grade security protocols, including AES-256 encryption at rest and TLS 1.3 encryption in transit. Voice recordings and transcripts are processed through secured vector databases and cloud infrastructure with strict access controls.
            </p>
          </section>

          <section>
            <h3 className="text-base font-semibold text-foreground mb-2">5. Third-Party Services</h3>
            <p>
              To deliver seamless AI voice and workflow automation, we integrate with trusted third-party service providers (e.g. ElevenLabs, Pinecone, Cohere, n8n, Twilio, and CRM providers). These providers process data solely on our behalf under strict confidentiality agreements.
            </p>
          </section>

          <section>
            <h3 className="text-base font-semibold text-foreground mb-2">6. Your Rights & Choices</h3>
            <p>
              You have the right to request access to, correction of, or deletion of your personal data or call recordings at any time. To exercise your privacy rights, please contact us at <a href="mailto:privacy@agentnova.ai" className="text-primary hover:underline">privacy@agentnova.ai</a>.
            </p>
          </section>

          <section className="border-t border-border pt-4 text-xs">
            <p>For any privacy-related queries, reach out to Jay Dewangan, AI Agent Developer & Founder at AgentNova AI.</p>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function TermsModal({ open, onOpenChange }: LegalModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-3xl overflow-y-auto rounded-3xl border-border bg-background/95 p-6 backdrop-blur-xl sm:p-8">
        <DialogHeader className="border-b border-border pb-4">
          <DialogTitle className="text-2xl font-bold">Terms & Conditions</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Last updated: August 17, 2026 • AgentNova AI
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-6 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h3 className="text-base font-semibold text-foreground mb-2">1. Acceptance of Terms</h3>
            <p>
              By accessing or using the AgentNova AI platform, website, or voice automation services, you agree to be bound by these Terms & Conditions. If you do not agree to these terms, you may not access or use our services.
            </p>
          </section>

          <section>
            <h3 className="text-base font-semibold text-foreground mb-2">2. Services Provided</h3>
            <p>
              AgentNova AI provides AI-powered voice agent development, custom RAG architecture implementation, multi-step workflow automation (via n8n), and smart lead generation integration for businesses.
            </p>
          </section>

          <section>
            <h3 className="text-base font-semibold text-foreground mb-2">3. User Obligations & Compliance</h3>
            <p>When utilizing our AI calling services, you agree to:</p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li>Comply with all local telecom, privacy, and consumer protection laws (including caller consent disclosures where applicable).</li>
              <li>Provide accurate business information and knowledge base materials for agent training.</li>
              <li>Refrain from using AI agents for deceptive, harassing, unlawful, or spam operations.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-base font-semibold text-foreground mb-2">4. AI Performance & Disclaimers</h3>
            <p>
              Our AI voice agents are engineered using state-of-the-art language models and RAG database architectures. While we strive for optimal accuracy and human-like natural conversation, autonomous agents may occasionally produce unexpected responses. Clients maintain final responsibility for reviewing agent scripts and routing rules.
            </p>
          </section>

          <section>
            <h3 className="text-base font-semibold text-foreground mb-2">5. Intellectual Property</h3>
            <p>
              All proprietary code, voice agent architectures, custom prompt engineering, software designs, trademarks, and branding associated with AgentNova AI remain the exclusive intellectual property of AgentNova AI and Jay Dewangan.
            </p>
          </section>

          <section>
            <h3 className="text-base font-semibold text-foreground mb-2">6. Limitation of Liability</h3>
            <p>
              AgentNova AI shall not be liable for any indirect, incidental, or consequential damages resulting from downtime, network outages, third-party API disruptions, or improper configuration outside our direct control.
            </p>
          </section>

          <section className="border-t border-border pt-4 text-xs">
            <p>Questions regarding these terms? Contact us at <a href="mailto:support@agentnova.ai" className="text-primary hover:underline">support@agentnova.ai</a>.</p>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}

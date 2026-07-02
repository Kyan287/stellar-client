import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Stellar Client Privacy Policy — how we collect, use, and protect your data.',
}

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="January 15, 2024">
      <Section title="1. Information We Collect">
        <p>We collect information you provide directly: account credentials, usage data (mod preferences, game performance metrics), and diagnostic logs (crash reports, error traces).</p>
        <p>Automatically collected: client version, operating system, Minecraft version, FPS data, and mod usage statistics.</p>
      </Section>

      <Section title="2. How We Use Your Information">
        <p>To operate and improve Stellar Client — optimize performance, detect crashes, prioritize feature development.</p>
        <p>To authenticate your account and deliver updates.</p>
        <p>To analyze aggregate usage patterns (never individual gameplay data).</p>
      </Section>

      <Section title="3. Data Sharing">
        <p>We do not sell your personal data. We may share anonymized, aggregate statistics with partners (e.g., "500K active users").</p>
        <p>We may disclose data if required by law or to protect our rights.</p>
      </Section>

      <Section title="4. Data Retention">
        <p>Account data: retained until you delete your account. Usage analytics: retained for 24 months. Crash logs: retained for 90 days.</p>
      </Section>

      <Section title="5. Your Rights">
        <p>You may request access, correction, or deletion of your data at any time by contacting <a href="mailto:privacy@stellarclient.dev" className="text-stellar-400 hover:underline">privacy@stellarclient.dev</a>.</p>
        <p>You may opt out of analytics collection in Settings → Privacy.</p>
      </Section>

      <Section title="6. Third-Party Services">
        <p>Stellar Client integrates with Discord (community), GitHub (open-source repository), and Sentry (error tracking). Each service has its own privacy policy.</p>
      </Section>

      <Section title="7. Security">
        <p>We use industry-standard encryption (TLS 1.3) for all data in transit. Account credentials are hashed and salted. We conduct regular security audits.</p>
      </Section>

      <Section title="8. Children">
        <p>Stellar Client is not intended for users under 13. We do not knowingly collect data from children.</p>
      </Section>

      <Section title="9. Changes to This Policy">
        <p>We will notify users of material changes via the client update channel and email (if provided). Continued use after changes constitutes acceptance.</p>
      </Section>

      <Section title="10. Contact">
        <p>Privacy inquiries: <a href="mailto:privacy@stellarclient.dev" className="text-stellar-400 hover:underline">privacy@stellarclient.dev</a></p>
        <p>Data Protection Officer: <a href="mailto:dpo@stellarclient.dev" className="text-stellar-400 hover:underline">dpo@stellarclient.dev</a></p>
      </Section>
    </LegalLayout>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-display font-bold text-foreground mb-4">{title}</h2>
      <div className="space-y-3 text-muted-foreground leading-relaxed">
        {children}
      </div>
    </div>
  )
}

function LegalLayout({ title, lastUpdated, children }: { title: string; lastUpdated: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <span className="text-sm font-display font-bold text-foreground">Stellar Client</span>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">{title}</h1>
            <p className="text-muted-foreground">Last updated: {lastUpdated}</p>
          </div>
          {children}
        </div>
      </main>
    </div>
  )
}
import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Stellar Client Terms of Service — rules and guidelines for using Stellar Client.',
}

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" lastUpdated="January 15, 2024">
      <Section title="1. Acceptance">
        <p>By downloading, installing, or using Stellar Client, you agree to these Terms. If you do not agree, do not use the software.</p>
      </Section>

      <Section title="2. License">
        <p>Stellar Client is provided under the MIT License. You may use, modify, and distribute the software in accordance with that license.</p>
        <p>You may not use Stellar Client for any illegal activity or to violate Minecraft's Terms of Service.</p>
      </Section>

      <Section title="3. Accounts">
        <p>Creating an account is optional but required for cosmetic features (capes, emotes). You are responsible for maintaining the security of your account.</p>
        <p>We reserve the right to suspend accounts that violate these Terms.</p>
      </Section>

      <Section title="4. Acceptable Use">
        <p>You agree not to:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Use Stellar Client to develop or distribute cheats for multiplayer servers</li>
          <li>Reverse-engineer the client for malicious purposes</li>
          <li>Impersonate Stellar Client staff</li>
          <li>Use the client to harass other players</li>
          <li>Distribute modified versions that mislead users about their origin</li>
        </ul>
      </Section>

      <Section title="5. Intellectual Property">
        <p>Stellar Client is open source (MIT). The Stellar Client name, logo, and branding are trademarks. Cosmetics and in-client content are property of their respective creators.</p>
        <p>Minecraft is property of Mojang AB. Stellar Client is not affiliated with or endorsed by Mojang or Microsoft.</p>
      </Section>

      <Section title="6. Disclaimer of Warranty">
        <p>Stellar Client is provided "as is" without warranty of any kind. Use at your own risk. We are not responsible for any damage to your system or Minecraft account.</p>
      </Section>

      <Section title="7. Limitation of Liability">
        <p>In no event shall the Stellar Client team be liable for any indirect, incidental, or consequential damages arising from the use of this software.</p>
      </Section>

      <Section title="8. Termination">
        <p>We may terminate your access to Stellar Client services (account, cosmetics) at any time for violation of these Terms. The MIT license grant for the software itself is perpetual and irrevocable.</p>
      </Section>

      <Section title="9. Changes">
        <p>We may update these Terms. Material changes will be announced via the client. Continued use after changes constitutes acceptance.</p>
      </Section>

      <Section title="10. Contact">
        <p>For questions about these Terms: <a href="mailto:legal@stellarclient.dev" className="text-stellar-400 hover:underline">legal@stellarclient.dev</a></p>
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
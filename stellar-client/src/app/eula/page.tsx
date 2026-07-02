import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'End User License Agreement',
  description: 'Stellar Client End User License Agreement (EULA).',
}

export default function EULAPage() {
  return (
    <LegalLayout title="End User License Agreement" lastUpdated="January 15, 2024">
      <Section title="1. Grant of License">
        <p>Subject to the terms of the MIT License and this EULA, Stellar Client grants you a non-exclusive, non-transferable license to install and use the software for personal, non-commercial purposes.</p>
      </Section>

      <Section title="2. Open Source">
        <p>Stellar Client is open source software released under the MIT License. You may view, fork, and modify the source code at <a href="https://github.com/stellar-client/stellar-client" className="text-stellar-400 hover:underline">github.com/stellar-client/stellar-client</a>.</p>
        <p>Modifications redistributed must preserve the MIT license notice and must not misrepresent their origin.</p>
      </Section>

      <Section title="3. Restrictions">
        <p>You may not:</p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>Sell Stellar Client or charge for access</li>
          <li>Use Stellar Client to develop or distribute cheating tools</li>
          <li>Remove or alter copyright notices</li>
          <li>Use the software in violation of applicable law</li>
        </ul>
      </Section>

      <Section title="4. Intellectual Property">
        <p>Stellar Client (the software) is MIT-licensed. The Stellar Client name, logo, and branding are trademarks of the Stellar Client project. Cosmetics and visual assets are licensed separately for use within Stellar Client.</p>
        <p>Minecraft is copyright Mojang AB. This project is not affiliated with Mojang or Microsoft.</p>
      </Section>

      <Section title="5. Disclaimer">
        <p>THE SOFTWARE IS PROVIDED &ldquo;AS IS&rdquo;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.</p>
      </Section>

      <Section title="6. Limitation of Liability">
        <p>IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.</p>
      </Section>

      <Section title="7. Automatic Updates">
        <p>Stellar Client may automatically download and install updates. These updates are necessary for security, performance, and compatibility. You may disable auto-updates in settings.</p>
      </Section>

      <Section title="8. Contact">
        <p>For licensing inquiries: <a href="mailto:legal@stellarclient.dev" className="text-stellar-400 hover:underline">legal@stellarclient.dev</a></p>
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
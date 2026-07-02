import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ChevronDown } from 'lucide-react'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about Stellar Client — installation, mods, performance, and more.',
}

const faqs = [
  {
    category: 'Getting Started',
    questions: [
      {
        q: 'What is Stellar Client?',
        a: 'Stellar Client is a high-performance Minecraft PvP client with 100+ built-in mods, cosmetic capes, FPS optimization, and a fully customizable HUD. It supports versions 1.8.9 through 1.21.1.',
      },
      {
        q: 'Is Stellar Client free?',
        a: 'Yes! Stellar Client is completely free and open source (MIT License). Cosmetics (capes, emotes) are optional and some may be available through community events or supporter programs.',
      },
      {
        q: 'Is Stellar Client a virus/malware?',
        a: 'No. Stellar Client is open source — you can inspect every line of code on GitHub. All releases are signed and SHA-256 verified. We recommend downloading only from the official website or GitHub releases.',
      },
      {
        q: 'Does Stellar Client work on macOS/Linux?',
        a: 'Yes. Stellar Client supports Windows (exe), macOS (dmg), and Linux (AppImage). Linux users can also install via Flatpak.',
      },
    ],
  },
  {
    category: 'Installation & Setup',
    questions: [
      {
        q: 'How do I install Stellar Client?',
        a: 'Download the installer for your platform from our website. Run it — it will automatically detect your Minecraft installation and set up everything. No manual config needed.',
      },
      {
        q: 'Can I use Stellar Client with other mods?',
        a: 'Stellar Client is a standalone client, not a Fabric/Forge mod. However, it includes its own mod loading system and supports most common PvP mods out of the box.',
      },
      {
        q: 'Does Stellar Client work with OptiFine?',
        a: 'Stellar Client includes Sodium for performance (which is incompatible with OptiFine). For shaders, we include Iris. You do not need OptiFine — Stellar provides better performance on its own.',
      },
      {
        q: 'How do I update Stellar Client?',
        a: 'Stellar Client updates automatically in the background. When a new version is available, you will see a notification on the next launch. You can also download the latest version manually.',
      },
    ],
  },
  {
    category: 'Mods & Features',
    questions: [
      {
        q: 'What mods are included?',
        a: '100+ mods including: Keystrokes, CPS Counter, Reach Display, Hitboxes, ToggleSneak, AutoGG, Minimap, Waypoints, Inventory HUD, Potion Status, Armor HUD, Coordinates, FPS Display, Ping Display, and many more.',
      },
      {
        q: 'How do I enable/disable mods?',
        a: 'Press Right Shift (default) to open the mod menu. Toggle any mod on/off. Drag to reposition. Most mods have per-mod settings accessible from the same menu.',
      },
      {
        q: 'Can I get banned for using Stellar Client?',
        a: 'Stellar Client is a PvP client, not a cheating client. It does not include unfair advantages like auto-aim, auto-clicker, or X-ray. It is safe to use on most servers. Some servers may flag certain mods (like minimap entity radar) — disable those if needed.',
      },
    ],
  },
  {
    category: 'Performance',
    questions: [
      {
        q: 'How much FPS will I gain?',
        a: 'Most users see 2-3x FPS improvement over vanilla Minecraft. On a mid-range system (i5, GTX 1660), expect 200-400 FPS. Results vary by hardware and settings.',
      },
      {
        q: 'Why is my FPS lower than expected?',
        a: 'Check that: (1) you are using the correct graphics driver, (2) Minecraft is using your dedicated GPU (not integrated), (3) you have allocated enough RAM (Settings → Allocations → 2-4GB), (4) no background processes are consuming resources.',
      },
      {
        q: 'Does Stellar Client support shaders?',
        a: 'Yes. Iris is built-in for shader support. Compatible with most popular shader packs (BSL, Complementary, SEUS, etc.). Enable in Settings → Video → Shaders.',
      },
    ],
  },
  {
    category: 'Cosmetics',
    questions: [
      {
        q: 'How do I get capes?',
        a: 'Some capes are free for all users. Others are available through events, giveaways, or supporter tiers. Check the Cosmetics tab in the client.',
      },
      {
        q: 'Can other players see my cosmetics?',
        a: 'Cosmetics are visible to all Stellar Client users. Players using vanilla Minecraft or other clients will see your default Minecraft skin.',
      },
    ],
  },
  {
    category: 'Technical Support',
    questions: [
      {
        q: 'Stellar Client crashes on launch. What do I do?',
        a: 'Try: (1) Reinstall the client, (2) Update your graphics drivers, (3) Allocate more RAM, (4) Disable conflicting software (Razer Cortex, MSI Afterburner). If it persists, join our Discord for help.',
      },
      {
        q: 'How do I report a bug?',
        a: 'Report bugs on our GitHub Issues page. Include: client version, Minecraft version, OS, what you were doing, and any error logs. Crash logs are automatically saved to `.stellar/crash-reports/`.',
      },
      {
        q: 'I forgot my account password.',
        a: 'Accounts are optional. If you created one, use the "Forgot Password" link on the login screen. If you did not create an account, cosmetics are tied to your hardware ID — contact support for migration.',
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to know about Stellar Client. Can&apos;t find what you&apos;re looking for? Join our Discord.
            </p>
          </div>

          <div className="space-y-12">
            {faqs.map((category) => (
              <div key={category.category}>
                <h2 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-8 rounded-full bg-stellar-500" />
                  {category.category}
                </h2>
                <div className="space-y-3">
                  {category.questions.map((faq) => (
                    <details key={faq.q} className="group glass rounded-xl border border-white/10 overflow-hidden">
                      <summary className="flex items-center justify-between p-5 cursor-pointer text-foreground font-medium hover:bg-white/5 transition-colors list-none">
                        <span>{faq.q}</span>
                        <ChevronDown className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform flex-shrink-0" />
                      </summary>
                      <div className="px-5 pb-5 text-muted-foreground leading-relaxed border-t border-white/10 pt-4">
                        {faq.a}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

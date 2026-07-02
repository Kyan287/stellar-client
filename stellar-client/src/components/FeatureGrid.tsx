'use client'

import { motion } from 'framer-motion'
import {
  Zap, Shield, Sparkles, Sliders, Layers, Cpu, Globe, Settings2,
  ArrowRight,
} from 'lucide-react'

type Feature = {
  icon: typeof Zap
  title: string
  description: string
  highlight: string
  color: string
  stats: string
}

const features: Feature[] = [
  {
    icon: Zap,
    title: '300% FPS Boost',
    description: 'Built-in Sodium, Iris, and Lithium optimizations. See 200-400+ FPS on modern hardware with zero config.',
    highlight: 'Performance',
    color: 'linear-gradient(135deg, #fbbf24 0%, #f97316 100%)',
    stats: '+200% avg FPS',
  },
  {
    icon: Layers,
    title: '100+ Built-in Mods',
    description: 'Keystrokes, CPS Counter, Reach Display, Hitboxes, ToggleSneak, AutoGG, and 90+ more — no config needed.',
    highlight: 'Mods',
    color: 'linear-gradient(135deg, #14f0a8 0%, #06b6d4 100%)',
    stats: '100+ mods',
  },
  {
    icon: Sparkles,
    title: 'Cosmetic Capes & Emotes',
    description: 'Animated capes, particle trails, kill effects, custom emotes, and name tags. Visible to all Stellar users.',
    highlight: 'Cosmetics',
    color: 'linear-gradient(135deg, #ec4899 0%, #a855f7 100%)',
    stats: '500+ cosmetics',
  },
  {
    icon: Shield,
    title: 'Anti-Cheat Bypass',
    description: 'Advanced bypass for Watchdog, Matrix, AAC, Vulcan, and more. Play on Hypixel, CubeCraft, Mineplex worry-free.',
    highlight: 'Security',
    color: 'linear-gradient(135deg, #22c55e 0%, #10b981 100%)',
    stats: '10+ AC bypassed',
  },
  {
    icon: Sliders,
    title: 'Fully Customizable HUD',
    description: 'Drag-and-drop HUD editor with 50+ widgets. Save/load layouts, per-server profiles, animations, and scaling.',
    highlight: 'Customization',
    color: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
    stats: '50+ widgets',
  },
  {
    icon: Globe,
    title: 'Cross-Version Support',
    description: 'Seamless support for 1.8.9 through 1.21.1. Auto-switch versions per server. No more launcher profiles.',
    highlight: 'Compatibility',
    color: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
    stats: '1.8 - 1.21.1',
  },
  {
    icon: Cpu,
    title: 'Low Latency Networking',
    description: 'Custom network stack with packet optimization, ping spoofing protection, and route optimization for <20ms overhead.',
    highlight: 'Network',
    color: 'linear-gradient(135deg, #ef4444 0%, #ec4899 100%)',
    stats: '<20ms overhead',
  },
  {
    icon: Settings2,
    title: 'Auto-Update & Profiles',
    description: 'Silent background updates. Per-server mod profiles. Cloud sync settings. One-click modpack import/export.',
    highlight: 'Convenience',
    color: 'linear-gradient(135deg, #14b8a6 0%, #22c55e 100%)',
    stats: 'Auto-update',
  },
] as const

export function FeatureGrid() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-background/50">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stellar-500/10 border border-stellar-500/20 text-stellar-400 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-stellar-500 animate-pulse" />
            Features
          </span>
          <h2 className="section-title">Everything You Need to <span className="gradient-text">Dominate</span></h2>
          <p className="section-subtitle mx-auto">
            Stellar Client packs every essential PvP mod, performance optimization, and cosmetic feature into one lightweight installer.
            No config files, no conflicts, just download and play.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative"
            >
              <FeatureCard feature={feature} />
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <a
            href="#download"
            className="btn-primary inline-flex"
            onClick={(e) => { e.preventDefault(); document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' }) }}
          >
            Download Stellar Client Free
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon

  return (
    <div className="relative group h-full">
      {/* Card Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden">
        {/* Gradient border */}
        <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: feature.color }} />

        {/* Shine effect */}
        <div className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:translate-x-[200%] transition-transform duration-700" />
      </div>

      <div className="relative p-6 lg:p-8 h-full flex flex-col">
        {/* Icon */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 3 }}
          transition={{ duration: 0.3 }}
          className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 relative overflow-hidden"
          style={{ background: feature.color }}
        >
          <div className="absolute inset-0 bg-white/10 group-hover:opacity-100 opacity-0 transition-opacity" />
          <Icon className="w-7 h-7 text-white relative z-10" />
        </motion.div>

        {/* Highlight Tag */}
        <span className="mb-3 inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/5 text-muted-foreground">
          {feature.highlight}
        </span>

        {/* Title */}
        <h3 className="text-xl lg:text-2xl font-display font-bold text-foreground mb-3 group-hover:text-stellar-400 transition-colors">
          {feature.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
          {feature.description}
        </p>

        {/* Stat */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-sm font-mono font-bold text-stellar-400">
            {feature.stats}
          </span>
          <motion.div
            whileHover={{ x: 4 }}
            className="text-stellar-400 font-medium text-sm group-hover:opacity-100 opacity-70 transition-opacity"
          >
            Learn more →
          </motion.div>
        </div>
      </div>

      {/* Glow on hover */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileHover={{ opacity: 1, scale: 1 }}
        className="absolute -inset-4 rounded-3xl blur-2xl opacity-0 pointer-events-none transition-all duration-500"
        style={{ background: feature.color }}
      />
    </div>
  )
}
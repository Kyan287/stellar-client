'use client'

import { motion } from 'framer-motion'
import {
  MessageCircle, Github, Youtube, Twitter, Twitch, Mail, ArrowRight,
  Shield, Zap, Sparkles, Globe, Settings2, Layers,
  ChevronUp, Heart, Star, CheckCircle,
} from 'lucide-react'
import { useState, useEffect } from 'react'

type FooterLink = {
  label: string
  href: string
  external?: boolean
}

const footerLinks: Record<string, FooterLink[]> = {
  product: [
    { label: 'Features', href: '#features' },
    { label: 'Mods', href: '#mods' },
    { label: 'Performance', href: '#performance' },
    { label: 'Cosmetics', href: '#mods?category=cosmetics' },
    { label: 'Screenshots', href: '#performance' },
    { label: 'Changelog', href: '#download' },
  ],
  download: [
    { label: 'Windows', href: '#download?platform=windows' },
    { label: 'macOS', href: '#download?platform=macos' },
    { label: 'Linux', href: '#download?platform=linux' },
    { label: 'Fabric Mod', href: 'https://modrinth.com/mod/stellar-client' },
    { label: 'Portable', href: 'https://github.com/stellar-client/stellar-client/releases/latest/download/Stellar-Portable.zip' },
    { label: 'Old Versions', href: 'https://github.com/stellar-client/stellar-client/releases' },
  ],
  community: [
    { label: 'Discord', href: 'https://discord.gg/stellar-client', external: true },
    { label: 'GitHub', href: 'https://github.com/stellar-client', external: true },
    { label: 'YouTube', href: 'https://youtube.com/@stellarclient', external: true },
    { label: 'Twitter/X', href: 'https://twitter.com/stellarclient', external: true },
    { label: 'Twitch', href: 'https://twitch.tv/stellarclient', external: true },
    { label: 'Reddit', href: 'https://reddit.com/r/StellarClient', external: true },
  ],
  support: [
    { label: 'Documentation', href: 'https://docs.stellarclient.dev' },
    { label: 'Wiki', href: 'https://wiki.stellarclient.dev' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Bug Reports', href: 'https://github.com/stellar-client/stellar-client/issues' },
    { label: 'Feature Requests', href: 'https://github.com/stellar-client/stellar-client/discussions' },
    { label: 'Contact', href: 'mailto:support@stellarclient.dev' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'EULA', href: '/eula' },
    { label: 'FAQ', href: '/faq' },
  ],
}

const socialLinks = [
  { name: 'Discord', icon: MessageCircle, href: 'https://discord.gg/stellar-client', color: '#5865F2', count: '85K+ members' },
  { name: 'GitHub', icon: Github, href: 'https://github.com/stellar-client', color: '#24292e', count: '12.4K stars' },
  { name: 'YouTube', icon: Youtube, href: 'https://youtube.com/@stellarclient', color: '#FF0000', count: '245K subs' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/stellarclient', color: '#1DA1F2', count: '67K followers' },
  { name: 'Twitch', icon: Twitch, href: 'https://twitch.tv/stellarclient', color: '#9146FF', count: '12K followers' },
]

const features = [
  { icon: Zap, label: '300% FPS Boost', desc: 'Sodium + Lithium + Starlight' },
  { icon: Shield, label: 'Anti-Cheat Bypass', desc: 'Watchdog, Matrix, Vulcan, AAC' },
  { icon: Sparkles, label: '500+ Cosmetics', desc: 'Animated capes & emotes' },
  { icon: Layers, label: 'Customizable HUD', desc: 'Drag & drop editor' },
  { icon: Globe, label: '1.8 - 1.21.1', desc: 'Cross-version support' },
  { icon: Settings2, label: 'Auto-Update', desc: 'Silent background updates' },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)

  // Track scroll for back to top
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && email.includes('@')) {
      setSubscribed(true)
      setEmail('')
      // In production, send to API
      console.log('Subscribed:', email)
    }
  }

  return (
    <footer className="relative bg-background/50 border-t border-white/10">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-stellar-500/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-cosmic-500/5 blur-3xl" />
        <div className="absolute inset-0 grid-pattern" />
      </div>

      {/* Main Footer Content */}
      <div className="section-container py-16 lg:py-24 relative z-10">
        {/* Top Section - Brand & Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-16 pb-16 border-b border-white/10"
        >
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-md">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 relative"
              style={{ background: 'linear-gradient(135deg, #14f0a8, #06b6d4)' }}
            >
              <StarIcon className="w-9 h-9 text-white" />
              <motion.div
                animate={{ scale: [1, 1.05, 1], boxShadow: ['0 0 20px rgba(90,111,255,0.3)', '0 0 40px rgba(90,111,255,0.5)', '0 0 20px rgba(90,111,255,0.3)'] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-stellar-500 to-cosmic-500 opacity-30 blur-xl" />
            </motion.div>
            <h2 className="text-3xl font-display font-bold text-foreground mb-2">Stellar Client</h2>
            <p className="text-muted-foreground text-lg">PvP.Redefined — The ultimate Minecraft PvP client with 100+ mods, cosmetics, and maximum FPS.</p>
          </div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-full lg:w-96"
          >
            <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10">
              <h3 className="text-xl font-display font-bold text-foreground mb-2">Stay Updated</h3>
              <p className="text-muted-foreground mb-6">Get the latest updates, changelogs, and exclusive cosmetics delivered to your inbox.</p>
              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 pl-12 pr-12 rounded-xl bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-stellar-500 focus:ring-2 focus:ring-stellar-500/20 transition-all"
                    disabled={subscribed}
                    aria-label="Email address"
                  />
                  {subscribed ? (
                    <CheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
                  ) : (
                    <button
                      type="submit"
                      className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 rounded-lg bg-stellar-500 text-white text-sm font-medium hover:bg-stellar-600 transition-colors"
                    >
                      Subscribe
                    </button>
                  )}
                </div>
                {subscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-green-500 text-center"
                  >
                    Thanks for subscribing! 🎉
                  </motion.p>
                )}
                <p className="text-xs text-muted-foreground/50 text-center">
                  No spam. Unsubscribe anytime.{' '}
                  <a href="/privacy" className="underline hover:text-stellar-400">Privacy Policy</a>
                </p>
              </form>
            </div>
          </motion.div>
        </motion.div>

        {/* Links Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 mb-16"
        >
          {Object.entries(footerLinks).map(([category, links], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="space-y-4"
            >
              <h4 className="font-display font-bold text-foreground capitalize">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="text-sm text-muted-foreground hover:text-stellar-400 transition-colors flex items-center gap-2 group"
                    >
                      {link.label}
                      {link.external && (
                        <motion.span
                          whileHover={{ x: 2 }}
                          className="text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </motion.span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mb-16 pb-16 border-b border-white/10"
        >
          <h3 className="text-2xl font-display font-bold text-center mb-10">Why Stellar Client?</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="text-center group"
                >
                  <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center relative overflow-hidden transition-all duration-300 group-hover:scale-110"
                    style={{ background: 'linear-gradient(135deg, #14f0a8, #06b6d4)' }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h5 className="font-semibold text-foreground mb-1">{feature.label}</h5>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h4 className="font-display font-bold text-center mb-8">Follow Us</h4>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {socialLinks.map((social, i) => {
              const Icon = social.icon
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  whileHover={{ y: -4, scale: 1.05 }}
                  className="group flex items-center gap-3 px-4 py-3 glass rounded-xl border border-white/10 hover:border-stellar-500/30 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center relative overflow-hidden"
                    style={{ background: `linear-gradient(135deg, ${social.color}, ${social.color}dd)` }}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="font-medium text-foreground text-sm">{social.name}</div>
                    <div className="text-xs text-muted-foreground">{social.count}</div>
                  </div>
                </motion.a>
              )
            })}
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted-foreground">
            <p>© 2024 Stellar Client. Not affiliated with Mojang or Microsoft.</p>
            <div className="flex items-center gap-4">
              <a href="/privacy" className="hover:text-stellar-400 transition-colors">Privacy</a>
              <a href="/terms" className="hover:text-stellar-400 transition-colors">Terms</a>
              <a href="/eula" className="hover:text-stellar-400 transition-colors">EULA</a>
              <a href="/licenses" className="hover:text-stellar-400 transition-colors">Licenses</a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Heart className="w-3.5 h-3.5 text-pink-500" />
              <span>Made with Stellar</span>
            </div>
            <a
              href="https://github.com/stellar-client"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 glass rounded-xl border border-white/10 text-sm text-muted-foreground hover:text-stellar-400 hover:border-stellar-500/30 transition-all"
            >
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">Open Source</span>
            </a>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showBackToTop ? 1 : 0, y: showBackToTop ? 0 : 20 }}
        transition={{ duration: 0.3 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-xl glass border border-white/10 flex items-center justify-center hover:border-stellar-500/30 hover:shadow-[0_0_30px_rgba(90,111,255,0.2)] transition-all"
        aria-label="Back to top"
      >
        <ChevronUp className="w-6 h-6 text-foreground" />
      </motion.button>
    </footer>
  )
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}
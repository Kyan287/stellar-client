'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Download, Zap, Shield, Sparkles, Github, MessageCircle, ArrowRight } from 'lucide-react'

const FPS_VALUES = [
  { vanilla: 120, optifine: 180, stellar: 340 },
  { vanilla: 95, optifine: 145, stellar: 290 },
  { vanilla: 145, optifine: 210, stellar: 380 },
  { vanilla: 80, optifine: 125, stellar: 260 },
  { vanilla: 110, optifine: 165, stellar: 320 },
]

export function Hero() {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [displayFps, setDisplayFps] = React.useState(FPS_VALUES[0])

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % FPS_VALUES.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  React.useEffect(() => {
    const target = FPS_VALUES[currentIndex]
    const duration = 800
    const startTime = Date.now()
    const startValues = { ...displayFps }

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)

      setDisplayFps({
        vanilla: Math.round(startValues.vanilla + (target.vanilla - startValues.vanilla) * eased),
        optifine: Math.round(startValues.optifine + (target.optifine - startValues.optifine) * eased),
        stellar: Math.round(startValues.stellar + (target.stellar - startValues.stellar) * eased),
      })

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    animate()
  }, [currentIndex])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Aurora Gradient - animated sweeping gradient */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent via-30% via-cyan-500/5 via-60% to-transparent animate-aurora"
          style={{ backgroundSize: '200% 200%' }}
        />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `
            linear-gradient(rgba(6, 182, 212, 0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }} />
        {/* Second diagonal grid */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `
            linear-gradient(rgba(20, 240, 168, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(20, 240, 168, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          transform: 'rotate(15deg) scale(1.5)',
        }} />
        {/* Large radial glows */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px] animate-float" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] rounded-full bg-emerald-400/5 blur-[100px] animate-float" style={{ animationDelay: '-1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-emerald-500/5 blur-[150px]" />
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Floating Particles */}
      <ParticleField count={30} />

      <div className="section-container relative z-10 py-20 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto text-center"
        >
          {/* Logo & Badge */}
          <div className="flex flex-col items-center gap-4 mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-[0_0_60px_rgba(20,240,168,0.5)] animate-pulse-glow">
                <StarIcon className="w-12 h-12 text-white" />
              </div>
              <motion.div
                animate={{ scale: [1, 1.05, 1], boxShadow: ['0 0 20px rgba(20,240,168,0.3)', '0 0 40px rgba(20,240,168,0.5)', '0 0 20px rgba(20,240,168,0.3)'] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 opacity-30 blur-xl" />
            </motion.div>

            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Version 2.4.1 • Updated 3 days ago
            </motion.span>
          </div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="section-title"
          >
            <span className="block text-foreground">PvP.</span>
            <span className="block gradient-text text-gradient-animate">Redefined</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="section-subtitle mx-auto"
          >
            The ultimate Minecraft PvP client with 100+ built-in mods, cosmetic capes, 300% FPS boost,
            and a fully customizable HUD. Join 500,000+ players dominating the competition.
          </motion.p>

          {/* FPS Counter Demo */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-12 relative"
          >
            <FPSDisplay
              vanilla={displayFps.vanilla}
              optifine={displayFps.optifine}
              stellar={displayFps.stellar}
            />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#download"
              className="btn-primary group w-full sm:w-auto"
              onClick={(e) => { e.preventDefault(); document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' }) }}
            >
              <Download className="w-5 h-5" />
              Download Free
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="https://github.com/stellar-client"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full sm:w-auto"
            >
              <Github className="w-5 h-5" />
              View Source
            </a>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-500" />
              <span>Open Source</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span>300% FPS Boost</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-pink-500" />
              <span>100+ Mods</span>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-blue-500" />
              <span>50K+ Members</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            className="flex flex-col items-center gap-2 text-muted-foreground/50"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function FPSDisplay({ vanilla, optifine, stellar }: { vanilla: number; optifine: number; stellar: number }) {
  return (
    <div className="relative glass rounded-3xl p-6 lg:p-8 max-w-2xl mx-auto border-emerald-500/20">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-cyan-500/5 rounded-3xl" />

      <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Labels */}
        <div className="flex flex-col items-center gap-4 lg:w-32">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Vanilla</div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">OptiFine</div>
          <div className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">Stellar</div>
        </div>

        {/* Bars */}
        <div className="flex-1 space-y-4 lg:w-full">
          <FPSBar value={vanilla} max={400} color="from-gray-500 to-gray-600" />
          <FPSBar value={optifine} max={400} color="from-orange-500 to-amber-500" />
          <FPSBar value={stellar} max={400} color="from-emerald-400 via-cyan-500 to-emerald-400" highlight />
        </div>

        {/* Values */}
        <div className="flex flex-col items-end gap-4 lg:w-24 text-right font-mono">
          <AnimatePresence mode="wait">
            <motion.span
              key={vanilla}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-2xl font-bold text-gray-400"
            >
              {vanilla} FPS
            </motion.span>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.span
              key={optifine}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-2xl font-bold text-orange-400"
            >
              {optifine} FPS
            </motion.span>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.span
              key={stellar}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-3xl font-bold gradient-text"
            >
              {stellar} FPS
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Improvement badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute -top-3 right-6 lg:right-8 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-sm font-semibold"
      >
        +{Math.round(((stellar - vanilla) / vanilla) * 100)}% FPS
      </motion.div>
    </div>
  )
}

function FPSBar({ value, max, color, highlight }: { value: number; max: number; color: string; highlight?: boolean }) {
  const percentage = Math.min((value / max) * 100, 100)

  return (
    <div className="relative h-3 lg:h-4 rounded-full bg-white/5 overflow-hidden" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: highlight ? 0.3 : 0 }}
        className="h-full rounded-full bg-gradient-to-r relative overflow-hidden"
        style={{ background: `linear-gradient(90deg, ${color.replace('from-', '').replace(' to-', ', ').replace(' via-', ', ')})` }}
      >
        {highlight && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" style={{ backgroundSize: '200% 100%' }} />
        )}
      </motion.div>
      {/* Tick marks */}
      <div className="absolute inset-0 flex justify-between px-1 pointer-events-none">
        {[25, 50, 75].map((p) => (
          <div key={p} className="w-px h-full bg-white/10" style={{ left: `${p}%` }} />
        ))}
      </div>
    </div>
  )
}

function ParticleField({ count }: { count: number }) {
  const particles = React.useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.1,
    })), [count])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            y: [-20, 120],
            x: [p.x, p.x + (Math.random() - 0.5) * 20],
            opacity: [0, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute rounded-full bg-emerald-400/40"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
        />
      ))}
    </div>
  )
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

import * as React from 'react'
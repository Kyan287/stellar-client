'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Shield, Sparkles, Palette, Activity, Keyboard, Target, Layers, Play, MousePointer2, Monitor, Eye } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'
import { useState, useCallback, useEffect } from 'react'
import { cn } from '@/lib/utils'

const mods = [
  {
    id: 'keystrokes',
    name: 'Keystrokes Display',
    category: 'PvP Utility',
    icon: Keyboard,
    description: 'Real-time WASD + Space/Shift visualization with customizable position, size, opacity, and animation styles.',
    features: ['WASD + Mouse buttons', 'CPS counter integration', 'Per-key press animations', '5+ visual styles'],
    screenshot: '/mods/keystrokes.jpg',
    popular: true,
  },
  {
    id: 'cps-counter',
    name: 'CPS Counter',
    category: 'PvP Utility',
    icon: MousePointer2,
    description: 'Track your clicks per second with live graph, butterfly/jitter/drag detection, and personal best records.',
    features: ['Live CPS graph', 'Click type detection', 'Personal best tracking', 'Right/Left click separate'],
    screenshot: '/mods/cps-counter.jpg',
    popular: true,
  },
  {
    id: 'reach-display',
    name: 'Reach Display',
    category: 'PvP Utility',
    icon: Target,
    description: 'Shows your exact reach distance in real-time. Configurable alerts when reaching suspicious distances.',
    features: ['Real-time distance', 'Configurable alerts', 'Per-server profiles', 'Hitbox visualization'],
    screenshot: '/mods/reach-display.jpg',
    popular: false,
  },
  {
    id: 'hitboxes',
    name: 'Hitboxes',
    category: 'PvP Utility',
    icon: Shield,
    description: 'Visualize entity hitboxes with color coding for players, mobs, and projectiles. Essential for combo practice.',
    features: ['Player/Mob/Projectile', 'Color customization', 'Wireframe/Solid modes', 'Range indicators'],
    screenshot: '/mods/hitboxes.jpg',
    popular: true,
  },
  {
    id: 'toggle-sneak',
    name: 'ToggleSneak',
    category: 'Movement',
    icon: Activity,
    description: 'Toggle sneak, sprint, and auto-jump. Fully configurable with per-mode settings and keybinds.',
    features: ['Toggle sneak/sprint', 'Auto-jump', 'Elytra fly assist', 'Per-mode config'],
    screenshot: '/mods/toggle-sneak.jpg',
    popular: false,
  },
  {
    id: 'capes',
    name: 'Cosmetic Capes',
    category: 'Cosmetics',
    icon: Sparkles,
    description: 'Animated capes, particle trails, and custom designs. 500+ capes including exclusive partnered creator capes.',
    features: ['500+ animated capes', 'Particle trails', 'Custom cape upload', 'Visible to Stellar users'],
    screenshot: '/mods/capes.jpg',
    popular: true,
  },
  {
    id: 'emotes',
    name: 'Emotes & Animations',
    category: 'Cosmetics',
    icon: Palette,
    description: 'Express yourself with 50+ emotes: dances, gestures, sit/lay poses, and custom animation packs.',
    features: ['50+ built-in emotes', 'Custom animations', 'Emote wheel', 'Keybind support'],
    screenshot: '/mods/emotes.jpg',
    popular: false,
  },
  {
    id: 'hud-editor',
    name: 'HUD Editor',
    category: 'Customization',
    icon: Layers,
    description: 'Drag-and-drop HUD editor with 50+ widgets. Save/load layouts, per-server profiles, animations, and scaling.',
    features: ['Drag & drop', '50+ widgets', 'Layout profiles', 'Animations & scaling'],
    screenshot: '/mods/hud-editor.jpg',
    popular: true,
  },
  {
    id: 'waypoints',
    name: 'Waypoints & Minimap',
    category: 'Utility',
    icon: Monitor,
    description: 'Full-featured minimap with waypoints, death markers, cave mode, entity radar, and chunk borders.',
    features: ['Waypoints/Death markers', 'Entity radar', 'Cave mode', 'Chunk borders'],
    screenshot: '/mods/waypoints.jpg',
    popular: false,
  },
  {
    id: 'auto-gg',
    name: 'AutoGG & Chat Macros',
    category: 'Chat',
    icon: Eye,
    description: 'Auto-GG on game end, custom chat macros, spam protection, and chat formatting with placeholders.',
    features: ['Auto-GG/GL/HF', 'Custom macros', 'Spam protection', 'Placeholders support'],
    screenshot: '/mods/auto-gg.jpg',
    popular: false,
  },
  {
    id: 'fps-boost',
    name: 'FPS Boost Suite',
    category: 'Performance',
    icon: Activity,
    description: 'Sodium, Lithium, Starlight, and Iris built-in. One-click optimization profiles for any hardware.',
    features: ['Sodium + Lithium', 'Iris shaders support', 'One-click profiles', 'Memory optimization'],
    screenshot: '/mods/fps-boost.jpg',
    popular: true,
  },
  {
    id: 'inventory-hud',
    name: 'Inventory HUD',
    category: 'Utility',
    icon: Layers,
    description: 'See your inventory, armor durability, potion effects, and coordinates without opening inventory.',
    features: ['Armor HUD', 'Potion timers', 'Coordinates', 'Hotbar preview'],
    screenshot: '/mods/inventory-hud.jpg',
    popular: false,
  },
]

export function ModShowcase() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    slidesToScroll: 1,
    breakpoints: {
      640: { slidesToScroll: 1, align: 'start' },
      1024: { slidesToScroll: 2, align: 'start' },
      1440: { slidesToScroll: 3, align: 'start' },
    },
  })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index)
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return

    const onInit = () => setScrollSnaps(emblaApi.scrollSnapList())
    const onReInit = () => setScrollSnaps(emblaApi.scrollSnapList())
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())

    emblaApi.on('init', onInit)
    emblaApi.on('reInit', onReInit)
    emblaApi.on('select', onSelect)

    onInit()

    return () => {
      emblaApi.off('init', onInit)
      emblaApi.off('reInit', onReInit)
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  return (
    <section id="mods" className="py-20 lg:py-32 bg-background">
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
            Mods Showcase
          </span>
          <h2 className="section-title">100+ Built-in Mods.<br /> <span className="gradient-text">Zero Configuration.</span></h2>
          <p className="section-subtitle mx-auto">
            Every essential PvP mod pre-installed and optimized. Enable/disable with one click. No config files, no conflicts, no crashes.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-7xl mx-auto">
          {/* Viewport */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex" style={{ transform: emblaApi ? `translateX(-${emblaApi.scrollProgress() * 100}%)` : 'translateX(0)' } as React.CSSProperties}>
              {mods.map((mod, index) => (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex-[0_0_100%] min-w-0 px-3"
                  style={{ width: '100%' }}
                >
                  <ModCard mod={mod} isActive={index === selectedIndex} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollPrev}
              disabled={!emblaApi || !emblaApi.canScrollPrev()}
              className={cn('btn-ghost', 'p-3 rounded-xl disabled:opacity-30 disabled:pointer-events-none')}
              aria-label="Previous mod"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            {/* Dots */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Mod selection">
              {scrollSnaps.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => scrollTo(index)}
                  className={cn(
                    'w-2.5 h-2.5 rounded-full transition-all duration-300',
                    index === selectedIndex
                      ? 'bg-stellar-500 w-8 shadow-[0_0_15px_rgba(90,111,255,0.6)]'
                      : 'bg-white/20 hover:bg-white/40'
                  )}
                  role="tab"
                  aria-selected={index === selectedIndex}
                  aria-label={`View ${mods[index]?.name || `mod ${index + 1}`}`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollNext}
              disabled={!emblaApi || !emblaApi.canScrollNext()}
              className={cn('btn-ghost', 'p-3 rounded-xl disabled:opacity-30 disabled:pointer-events-none')}
              aria-label="Next mod"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Keyboard Navigation Hint */}
          <p className="text-center text-sm text-muted-foreground/50 mt-4 hidden md:block">
            Use ← → arrow keys to navigate • {mods.length} mods available
          </p>
        </div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16"
        >
          <ModCategories />
        </motion.div>
      </div>
    </section>
  )
}

function ModCard({ mod, isActive }: { mod: typeof mods[0]; isActive: boolean }) {
  const Icon = mod.icon

  return (
    <div className={cn(
      'relative glass rounded-2xl p-6 lg:p-8 h-full transition-all duration-500',
      isActive
        ? 'border-stellar-500/30 shadow-[0_0_40px_rgba(90,111,255,0.15)] scale-[1.02]'
        : 'border-white/10 hover:border-stellar-500/20 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]'
    )}>
      {/* Popular Badge */}
      {mod.popular && (
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -top-3 -right-3 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold shadow-[0_0_15px_rgba(251,191,36,0.5)]"
        >
          ⭐ Popular
        </motion.div>
      )}

      {/* Category */}
      <span className="inline-block px-3 py-1 rounded-full bg-stellar-500/10 text-stellar-400 text-xs font-medium mb-4">
        {mod.category}
      </span>

      {/* Icon & Name */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${mod.popular ? '#fbbf24' : '#14f0a8'}, ${mod.popular ? '#f97316' : '#06b6d4'})` }}
        >
          <div className="absolute inset-0 bg-white/10 group-hover:opacity-100 opacity-0 transition-opacity" />
          <Icon className="w-7 h-7 text-white relative z-10" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-xl lg:text-2xl font-display font-bold text-foreground truncate">
            {mod.name}
          </h3>
        </div>
      </div>

      {/* Description */}
      <p className="text-muted-foreground leading-relaxed mb-6">
        {mod.description}
      </p>

      {/* Features */}
      <div className="space-y-2 mb-6">
        {mod.features.map((feature, i) => (
          <motion.div
            key={feature}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="flex items-center gap-2 text-sm text-muted-foreground/80"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-stellar-500 flex-shrink-0" />
            <span>{feature}</span>
          </motion.div>
        ))}
      </div>

      {/* Mod Preview Mockup */}
      <ModPreview name={mod.name} icon={Icon} />
    </div>
  )
}

function ModCategories() {
  const categories = [
    { name: 'PvP Utility', count: 25, icon: Shield, color: 'from-red-500 to-orange-500' },
    { name: 'Movement', count: 12, icon: Activity, color: 'from-blue-500 to-cyan-500' },
    { name: 'Cosmetics', count: 18, icon: Sparkles, color: 'from-pink-500 to-purple-500' },
    { name: 'Customization', count: 15, icon: Palette, color: 'from-indigo-500 to-purple-500' },
    { name: 'Performance', count: 8, icon: Activity, color: 'from-green-500 to-emerald-500' },
    { name: 'Chat & Social', count: 10, icon: Eye, color: 'from-teal-500 to-cyan-500' },
    { name: 'Utility', count: 22, icon: Layers, color: 'from-amber-500 to-orange-500' },
    { name: 'World & Map', count: 6, icon: Monitor, color: 'from-violet-500 to-purple-500' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
      {categories.map((cat, i) => {
        const Icon = cat.icon
        return (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group glass rounded-xl p-4 text-center transition-all duration-300 hover:border-stellar-500/30 hover:shadow-[0_0_30px_rgba(90,111,255,0.1)]"
          >
            <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center relative overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${cat.color.replace('from-', '').replace(' to-', ', ')})` }}
            >
              <Icon className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-semibold text-foreground">{cat.name}</h4>
            <p className="text-sm text-muted-foreground">{cat.count} mods</p>
          </motion.div>
        )
      })}
    </div>
  )
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function ModPreview({ name, icon: Icon }: { name: string; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-emerald-950/60 via-cyan-950/50 to-background border border-white/10 group/preview">
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'linear-gradient(rgba(20,240,168,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(20,240,168,0.1) 1px, transparent 1px)',
        backgroundSize: '20px 20px'
      }} />
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl" />
      <div className="relative h-full flex flex-col items-center justify-center">
        <motion.div
          animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400/30 to-cyan-400/30 border border-emerald-400/20 flex items-center justify-center backdrop-blur-sm">
            <Icon className="w-8 h-8 text-emerald-400" />
          </div>
        </motion.div>
        <p className="mt-3 text-xs text-muted-foreground/50 font-mono tracking-wider uppercase">{name} — Preview</p>
      </div>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover/preview:opacity-100 transition-opacity duration-300">
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center shadow-[0_0_30px_rgba(20,240,168,0.5)]"
        >
          <Play className="w-6 h-6 text-white ml-0.5" />
        </motion.div>
      </div>
    </div>
  )
}
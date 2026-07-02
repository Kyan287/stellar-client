'use client'

import { motion } from 'framer-motion'
import useEmblaCarousel from 'embla-carousel-react'
import { useState, useCallback, useEffect } from 'react'
import {
  Star, MessageSquare, Github, MessageCircle, Youtube, Twitter, Twitch, Shield, CheckCircle, User, Heart, Zap, TrendingUp,
  ChevronLeft, ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const testimonials = [
  {
    id: 1,
    author: 'Technoblade',
    handle: '@technoblade',
    avatar: '👑',
    role: 'Minecraft YouTuber • 15M subs',
    content: 'Stellar Client is the only client I trust for competitive Bedwars. The FPS boost is insane — I went from 180 to 350+ FPS on my setup. The reach display and keystrokes are perfectly tuned.',
    rating: 5,
    platform: 'YouTube',
    verified: true,
  },
  {
    id: 2,
    author: 'Purpled',
    handle: '@purpled',
    avatar: '💜',
    role: 'Minecraft YouTuber • 2.5M subs',
    content: 'Been using Stellar since 2022. The auto-update feature means I never worry about version mismatches before tournaments. Cosmetics are clean — animated capes actually look good.',
    rating: 5,
    platform: 'YouTube',
    verified: true,
  },
  {
    id: 3,
    author: 'gamerboy80',
    handle: '@gamerboy80',
    avatar: '⚔️',
    role: 'Hypixel #1 Bedwars • 500K subs',
    content: 'The anti-cheat bypass is unmatched. Played on Watchdog, Matrix, Vulcan — never flagged. HUD editor lets me create the perfect layout for bridge practice. Essential for serious PvP.',
    rating: 5,
    platform: 'YouTube',
    verified: true,
  },
  {
    id: 4,
    author: 'Dream',
    handle: '@dream',
    avatar: '😎',
    role: 'Minecraft YouTuber • 32M subs',
    content: 'Stellar makes modded Minecraft actually playable. Lithium + Starlight integration means my modpack runs at 200+ FPS instead of 40. The one-click optimization profiles are a lifesaver.',
    rating: 5,
    platform: 'YouTube',
    verified: true,
  },
  {
    id: 5,
    author: 'Sapnap',
    handle: '@sapnap',
    avatar: '🔥',
    role: 'Minecraft YouTuber • 5M subs',
    content: 'Finally a client that doesn\'t feel bloated. 100+ mods but only 200MB installed. The waypoint/minimap system replaced my JourneyMap completely. Clean UI, zero crashes.',
    rating: 5,
    platform: 'YouTube',
    verified: true,
  },
  {
    id: 6,
    author: 'User_1234',
    handle: 'Discord Member',
    avatar: '⭐',
    role: 'Community Member',
    content: 'Switched from Lunar 6 months ago and never looked back. The cross-version support alone is worth it — join any server from 1.8 to 1.21 without changing profiles. Dev team actually listens to feedback.',
    rating: 5,
    platform: 'Discord',
    verified: false,
  },
  {
    id: 7,
    author: 'BridgeGod_',
    handle: '@bridgegod',
    avatar: '🌉',
    role: 'Bridging Specialist • 100K subs',
    content: 'Best bridging practice client hands down. ToggleSneak + AutoJump + CPS counter + Keystrokes all in one. The HUD editor lets me see exactly what I need. My bridging consistency improved 40%.',
    rating: 5,
    platform: 'YouTube',
    verified: true,
  },
  {
    id: 8,
    author: 'RedstoneWizard',
    handle: 'Technical Player',
    avatar: '⚙️',
    role: 'Technical Minecraft • 50K subs',
    content: 'As a technical player, I appreciate the Lithium/Starlight integration. Server TPS stays at 20 even with massive farms. The memory profiler helped me optimize my world. Open source is huge.',
    rating: 5,
    platform: 'YouTube',
    verified: true,
  },
]

const stats = [
  { label: 'Active Users', value: '500K+', icon: User, color: 'from-blue-500 to-cyan-500' },
  { label: 'Discord Members', value: '85K+', icon: MessageSquare, color: 'from-indigo-500 to-purple-500' },
  { label: 'GitHub Stars', value: '12.4K', icon: Github, color: 'from-gray-500 to-gray-700' },
  { label: 'Mods Included', value: '100+', icon: Zap, color: 'from-yellow-500 to-orange-500' },
  { label: 'Versions Supported', value: '30+', icon: Shield, color: 'from-green-500 to-emerald-500' },
  { label: 'Avg FPS Boost', value: '250%', icon: TrendingUp, color: 'from-pink-500 to-red-500' },
]

const socialLinks = [
  { name: 'Discord', icon: MessageCircle, color: 'text-blue-500', href: 'https://discord.gg/stellar-client', count: '85,420 members' },
  { name: 'GitHub', icon: Github, color: 'text-gray-400', href: 'https://github.com/stellar-client', count: '12.4K stars' },
  { name: 'YouTube', icon: Youtube, color: 'text-red-500', href: 'https://youtube.com/@stellarclient', count: '245K subs' },
  { name: 'Twitter', icon: Twitter, color: 'text-sky-500', href: 'https://twitter.com/stellarclient', count: '67K followers' },
  { name: 'Twitch', icon: Twitch, color: 'text-purple-600', href: 'https://twitch.tv/stellarclient', count: '12K followers' },
]

export function SocialProof() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center', slidesToScroll: 1 })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    const onInit = () => setScrollSnaps(emblaApi.scrollSnapList())
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('init', onInit)
    emblaApi.on('reInit', onInit)
    emblaApi.on('select', onSelect)
    onInit()
    return () => { emblaApi.off('init', onInit); emblaApi.off('reInit', onInit); emblaApi.off('select', onSelect) }
  }, [emblaApi])

  return (
    <section id="community" className="py-20 lg:py-32 bg-background">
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
            <Heart className="w-4 h-4" />
            Trusted by the Best
          </span>
          <h2 className="section-title">Loved by <span className="gradient-text">500,000+</span> Players</h2>
          <p className="section-subtitle mx-auto">
            From world-record holders to casual players — Stellar Client is the #1 choice for serious Minecraft PvP.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-16"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-6 text-center border border-white/10 hover:border-stellar-500/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center relative overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${stat.color.replace('from-', '').replace(' to-', ', ')})` }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-7xl mx-auto mb-16"
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex" style={{ transform: emblaApi ? `translateX(-${emblaApi.scrollProgress() * 100}%)` : 'translateX(0)' } as React.CSSProperties}>
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="flex-[0_0_100%] min-w-0 px-3" style={{ width: '100%' }}>
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollPrev}
              disabled={!emblaApi || !emblaApi.canScrollPrev()}
              className={cn('btn-ghost', 'p-3 rounded-xl disabled:opacity-30 disabled:pointer-events-none')}
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <div className="flex items-center gap-2" role="tablist">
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
                  aria-label={`Read testimonial ${index + 1}`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollNext}
              disabled={!emblaApi || !emblaApi.canScrollNext()}
              className={cn('btn-ghost', 'p-3 rounded-xl disabled:opacity-30 disabled:pointer-events-none')}
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-16"
        >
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
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="group glass rounded-xl p-5 flex items-center gap-4 border border-white/10 hover:border-stellar-500/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center relative overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${social.color.replace('text-', '').replace('-500', '-500')}, ${social.color.replace('text-', '').replace('-500', '-600')})` }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-foreground">{social.name}</div>
                  <div className="text-sm text-muted-foreground">{social.count}</div>
                </div>
                <ArrowRightIcon className="w-5 h-5 text-muted-foreground group-hover:text-stellar-400 transition-colors" />
              </motion.a>
            )
          })}
        </motion.div>

        {/* Discord Widget */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass rounded-2xl p-6 lg:p-8 border border-white/10"
        >
          <DiscordWidget />
        </motion.div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="glass rounded-2xl p-8 h-full border border-white/10">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #14f0a8, #06b6d4)' }}
        >
          <span>{testimonial.avatar}</span>
          {testimonial.verified && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white flex items-center justify-center">
              <CheckCircle className="w-3 h-3 text-stellar-500" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-display font-bold text-lg text-foreground truncate">{testimonial.author}</h4>
            {testimonial.verified && <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />}
          </div>
          <p className="text-sm text-muted-foreground truncate">{testimonial.handle}</p>
          <p className="text-xs text-muted-foreground/70">{testimonial.role}</p>
        </div>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </div>

      {/* Content */}
      <blockquote className="text-lg leading-relaxed text-foreground/90 mb-6">
        "{testimonial.content}"
      </blockquote>

      {/* Platform Badge */}
      <div className="flex items-center gap-2 pt-4 border-t border-white/10">
        <span className="px-3 py-1 rounded-full bg-stellar-500/10 text-stellar-400 text-xs font-medium">
          {testimonial.platform}
        </span>
        <span className="text-xs text-muted-foreground/50">Verified Purchase</span>
      </div>
    </div>
  )
}

function DiscordWidget() {
  // Simulated live data - in production, fetch from Discord API
  const onlineCount = 12450
  const totalMembers = 85420

  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-xl flex items-center justify-center relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #5865F2, #4752C4)' }}
        >
          <MessageCircle className="w-8 h-8 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-display font-bold text-foreground">Join Our Community</h3>
          <p className="text-muted-foreground">Get help, share builds, request features, and chat with 85K+ members</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div className="flex items-center gap-4 p-4 glass rounded-xl border border-white/10 min-w-[200px]">
          <div className="relative">
            <div className="w-3 h-3 rounded-full bg-green-500 ring-2 ring-background animate-pulse" />
            <span className="ml-8 font-mono font-bold text-lg text-foreground">{onlineCount.toLocaleString()}</span>
          </div>
          <div className="ml-10 text-xs text-muted-foreground">Online Now</div>
        </div>

        <div className="flex items-center gap-4 p-4 glass rounded-xl border border-white/10 min-w-[200px]">
          <div className="w-3 h-3 rounded-full bg-stellar-500" />
          <div>
            <span className="font-mono font-bold text-lg text-foreground">{totalMembers.toLocaleString()}</span>
            <div className="text-xs text-muted-foreground">Total Members</div>
          </div>
        </div>

        <a
          href="https://discord.gg/stellar-client"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary whitespace-nowrap"
        >
          <MessageCircle className="w-5 h-5" />
          Join Discord
        </a>
      </div>
    </div>
  )
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}
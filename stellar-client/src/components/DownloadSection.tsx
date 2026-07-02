'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import {
  Download, Monitor, Apple, Terminal, ChevronDown, ChevronUp, CheckCircle, FileText, Clock, Hash,
  Github, ExternalLink, AlertCircle, Info,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const versions = [
  {
    version: '2.4.1',
    date: '2024-01-15',
    minecraft: '1.21.1, 1.20.4, 1.19.4, 1.18.2, 1.16.5, 1.12.2, 1.8.9',
    type: 'Stable',
    size: { windows: '184 MB', macos: '201 MB', linux: '178 MB' },
    checksums: {
      windows: 'sha256:a1b2c3d4e5f6...',
      macos: 'sha256:f6e5d4c3b2a1...',
      linux: 'sha256:1a2b3c4d5e6f...',
    },
    changelog: [
      { type: 'Added', items: ['Support for Minecraft 1.21.1', 'New "Phantom" animated cape', 'HUD layout cloud sync', 'Auto-jump configurable per mode'] },
      { type: 'Fixed', items: ['Crash on macOS Sonoma 14.2', 'Memory leak in waypoint rendering', 'CPS counter desync on high ping', 'Shader compatibility with Iris 1.7'] },
      { type: 'Changed', items: ['Updated Sodium to 0.5.12', 'Updated Lithium to 0.11.3', 'Improved anti-cheat bypass for Vulcan', 'Reduced installer size by 15%'] },
      { type: 'Removed', items: ['Legacy 1.7.10 support (use 2.3.x)'] },
    ],
  },
  {
    version: '2.4.0',
    date: '2023-12-01',
    minecraft: '1.20.4, 1.19.4, 1.18.2, 1.16.5, 1.12.2, 1.8.9',
    type: 'Major',
    size: { windows: '182 MB', macos: '199 MB', linux: '176 MB' },
    checksums: {
      windows: 'sha256:b2c3d4e5f6a7...',
      macos: 'sha256:7a6b5c4d3e2f...',
      linux: 'sha256:2b3c4d5e6f7a...',
    },
    changelog: [
      { type: 'Added', items: ['Complete HUD Editor rewrite', '50+ new HUD widgets', 'Drag-and-drop layout builder', 'Per-server HUD profiles', 'Animated cape particles'] },
      { type: 'Fixed', items: ['ToggleSneak conflict with Elytra', 'Reach display false positives', 'Minimap cave mode rendering'] },
      { type: 'Changed', items: ['New installer UI', 'Updated to Fabric 0.16', 'Performance improvements'] },
    ],
  },
  {
    version: '2.3.5',
    date: '2023-10-15',
    minecraft: '1.20.2, 1.19.4, 1.18.2, 1.16.5, 1.12.2, 1.8.9, 1.7.10',
    type: 'Patch',
    size: { windows: '178 MB', macos: '195 MB', linux: '172 MB' },
    checksums: {
      windows: 'sha256:c3d4e5f6a7b8...',
      macos: 'sha256:8b7c6d5e4f3a...',
      linux: 'sha256:3c4d5e6f7a8b...',
    },
    changelog: [
      { type: 'Fixed', items: ['Critical crash on 1.8.9 servers', 'Memory leak in particle system', 'Auto-update failing on Linux'] },
      { type: 'Changed', items: ['Updated Sodium to 0.5.10'] },
    ],
  },
]

const platforms = [
  { id: 'windows', name: 'Windows', icon: Monitor, color: 'text-blue-400', bg: 'from-blue-500 to-blue-600', file: '.exe', recommended: true },
  { id: 'macos', name: 'macOS', icon: Apple, color: 'text-gray-400', bg: 'from-gray-500 to-gray-600', file: '.dmg', recommended: false },
  { id: 'linux', name: 'Linux', icon: Terminal, color: 'text-orange-400', bg: 'from-orange-500 to-orange-600', file: '.AppImage', recommended: false },
]

export function DownloadSection() {
  const [selectedVersion, setSelectedVersion] = useState(versions[0])
  const [selectedPlatform, setSelectedPlatform] = useState('windows')
  const [showChangelog, setShowChangelog] = useState<string | null>(null)

  const getDownloadUrl = (platform: string, version: string) => {
    const base = 'https://github.com/stellar-client/stellar-client/releases/download'
    const ext = platform === 'windows' ? 'exe' : platform === 'macos' ? 'dmg' : 'AppImage'
    return `${base}/v${version}/Stellar-Client-${version}-${platform}.${ext}`
  }

  const currentPlatform = platforms.find(p => p.id === selectedPlatform)!
  const downloadUrl = getDownloadUrl(selectedPlatform, selectedVersion.version)

  return (
    <section id="download" className="py-20 lg:py-32 bg-background/50">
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
            <Download className="w-4 h-4" />
            Download Stellar Client
          </span>
          <h2 className="section-title">Get Started in <span className="gradient-text">Seconds</span></h2>
          <p className="section-subtitle mx-auto">
            One installer, all versions. Automatic updates. No account required. Open source and verified.
          </p>
        </motion.div>

        {/* Main Download Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <DownloadCard
            version={selectedVersion}
            platform={selectedPlatform}
            platforms={platforms}
            onPlatformChange={setSelectedPlatform}
            downloadUrl={downloadUrl}
          />
        </motion.div>

        {/* Version Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <VersionSelector
            versions={versions}
            selectedVersion={selectedVersion}
            onVersionChange={setSelectedVersion}
            showChangelog={showChangelog}
            onChangelogToggle={setShowChangelog}
          />
        </motion.div>

        {/* Changelog */}
        <AnimatePresence>
          {showChangelog && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="max-w-4xl mx-auto"
            >
              <Changelog version={versions.find(v => v.version === showChangelog)!} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Alternative Downloads */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-4xl mx-auto mt-16"
        >
          <AlternativeDownloads />
        </motion.div>
      </div>
    </section>
  )
}

function DownloadCard({ version, platform, platforms, onPlatformChange, downloadUrl }: {
  version: typeof versions[0]
  platform: string
  platforms: Array<{ id: string; name: string; icon: any; color: string; bg: string; file: string; recommended: boolean }>
  onPlatformChange: (p: string) => void
  downloadUrl: string
}) {
  const currentPlatform = platforms.find(p => p.id === platform)!

  return (
    <div className="glass rounded-3xl p-6 lg:p-8 border border-white/10 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-stellar-500/5 via-transparent to-cosmic-500/5" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-stellar-500/10 rounded-full blur-3xl" />

      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        {/* Version Info */}
        <div className="flex-1 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-stellar-500/20 text-stellar-400 text-sm font-semibold">
              v{version.version} • {version.type}
            </span>
            <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium">
              Stable Release
            </span>
          </div>

          <h3 className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-2">
            Stellar Client v{version.version}
          </h3>

          <p className="text-muted-foreground mb-4">
            Released {new Date(version.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            • Minecraft {version.minecraft}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Hash className="w-4 h-4" />
              <span>SHA-256 Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Auto-updates enabled</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Open Source (MIT)</span>
            </div>
          </div>
        </div>

        {/* Platform Selector & Download */}
        <div className="flex flex-col items-center lg:items-end gap-4 w-full lg:w-auto">
          {/* Platform Tabs */}
          <div className="flex items-center gap-2 bg-white/5 rounded-xl p-1 w-full lg:w-auto">
            {platforms.map((p) => {
              const Icon = p.icon
              const isActive = p.id === platform
              return (
                <button
                  key={p.id}
                  onClick={() => onPlatformChange(p.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300',
                    isActive
                      ? `text-white shadow-lg ${p.bg.replace('from-', 'bg-gradient-to-r from-')}`
                      : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  )}
                  aria-selected={isActive}
                  role="tab"
                >
                  <Icon className="w-4 h-4" />
                  {p.name}
                </button>
              )
            })}
          </div>

          {/* Download Button */}
          <a
            href={downloadUrl}
            className="btn-primary w-full lg:w-auto group"
            download
          >
            <Download className="w-5 h-5" />
            <span>Download for {currentPlatform.name}</span>
            <span className="text-sm font-mono opacity-70">({version.size[platform as keyof typeof version.size]})</span>
            <ExternalLink className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>

          {/* Checksum */}
          <details className="w-full lg:w-auto">
            <summary className="flex items-center justify-between text-sm text-muted-foreground cursor-pointer p-2 rounded-lg hover:bg-white/5">
              <span>Verify SHA-256 Checksum</span>
              <ChevronDown className="w-4 h-4 transition-transform" />
            </summary>
            <div className="mt-2 p-3 bg-white/5 rounded-lg font-mono text-xs text-muted-foreground/80 break-all">
              {version.checksums[platform as keyof typeof version.checksums]}
            </div>
          </details>
        </div>
      </div>
    </div>
  )
}

function VersionSelector({ versions, selectedVersion, onVersionChange, showChangelog, onChangelogToggle }: {
  versions: Array<{
    version: string
    date: string
    minecraft: string
    type: string
    size: { windows: string; macos: string; linux: string }
    checksums: { windows: string; macos: string; linux: string }
    changelog: Array<{ type: string; items: string[] }>
  }>
  selectedVersion: { version: string; date: string; minecraft: string; type: string; size: { windows: string; macos: string; linux: string }; checksums: { windows: string; macos: string; linux: string }; changelog: Array<{ type: string; items: string[] }> }
  onVersionChange: (v: any) => void
  showChangelog: string | null
  onChangelogToggle: (v: string | null) => void
}) {
  return (
    <div className="glass rounded-2xl border border-white/10 overflow-hidden">
      <div className="p-4 lg:p-6 border-b border-white/10">
        <h3 className="text-xl font-display font-bold text-foreground">All Releases</h3>
      </div>

      <div className="divide-y divide-white/10">
        {versions.map((version, index) => (
          <motion.div
            key={version.version}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              'p-4 lg:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4',
              version.version === selectedVersion.version && 'bg-stellar-500/5'
            )}
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className={cn(
                'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0',
                version.type === 'Major' ? 'bg-gradient-to-br from-yellow-500 to-orange-500' :
                version.type === 'Stable' ? 'bg-gradient-to-br from-green-500 to-emerald-500' :
                'bg-gradient-to-br from-blue-500 to-cyan-500'
              )}>
                <span className="text-white font-bold text-sm">v{version.version}</span>
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-foreground">v{version.version}</span>
                  <span className="px-2 py-0.5 rounded text-xs font-medium text-muted-foreground bg-white/5">
                    {version.type}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {new Date(version.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  • MC: {version.minecraft.split(', ').slice(0, 3).join(', ')}{version.minecraft.split(', ').length > 3 ? '...' : ''}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 lg:ml-auto">
              <button
                onClick={() => onVersionChange(version)}
                className={cn(
                  'btn-secondary text-sm px-4 py-2',
                  version.version === selectedVersion.version && 'bg-stellar-500/20 border-stellar-500/30 text-stellar-400'
                )}
                disabled={version.version === selectedVersion.version}
              >
                {version.version === selectedVersion.version ? 'Selected' : 'Select'}
              </button>

              <button
                onClick={() => onChangelogToggle(showChangelog === version.version ? null : version.version)}
                className="btn-ghost text-sm px-4 py-2"
              >
                <FileText className="w-4 h-4 mr-2" />
                Changelog
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function Changelog({ version }: { version: typeof versions[0] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6 lg:p-8 mt-6 border border-white/10"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-display font-bold text-foreground">Changelog v{version.version}</h3>
          <p className="text-muted-foreground mt-1">{version.type} Release • {new Date(version.date).toLocaleDateString()}</p>
        </div>
        <button
          onClick={() => window.history.pushState(null, '', '#download')}
          className="btn-ghost p-2"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-6">
        {version.changelog.map((section, i) => {
          const colors = {
            Added: 'text-green-400',
            Fixed: 'text-red-400',
            Changed: 'text-blue-400',
            Removed: 'text-orange-400',
          }
          const icons = {
            Added: CheckCircle,
            Fixed: AlertCircle,
            Changed: Info,
            Removed: AlertCircle,
          }
          const Icon = icons[section.type as keyof typeof icons] || Info

          return (
            <motion.div
              key={section.type}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${colors[section.type as keyof typeof colors].replace('text-', 'bg-')}/20` }}>
                  <Icon className={cn('w-4 h-4', colors[section.type as keyof typeof colors])} />
                </div>
                <h4 className={cn('font-display font-bold text-lg', colors[section.type as keyof typeof colors])}>
                  {section.type}
                </h4>
              </div>
              <ul className="space-y-2 ml-11">
                {section.items.map((item, j) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: j * 0.03 }}
                    className="text-sm text-muted-foreground/80 flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: colors[section.type as keyof typeof colors] }} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

function AlternativeDownloads() {
  const alternatives = [
    {
      title: 'GitHub Releases',
      description: 'All versions, checksums, and source code',
      icon: Github,
      href: 'https://github.com/stellar-client/stellar-client/releases',
      color: 'from-gray-500 to-gray-700',
    },
    {
      title: 'Fabric Mod',
      description: 'Install as a Fabric mod on any launcher',
      icon: FileText,
      href: 'https://modrinth.com/mod/stellar-client',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      title: 'Flatpak (Linux)',
      description: 'Sandboxed installation for Linux',
      icon: Terminal,
      href: 'https://flathub.org/apps/dev.stellar.Client',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Portable Version',
      description: 'No-install ZIP for USB/portable use',
      icon: Monitor,
      href: 'https://github.com/stellar-client/stellar-client/releases/latest/download/Stellar-Portable.zip',
      color: 'from-teal-500 to-green-500',
    },
  ]

  return (
    <div className="glass rounded-2xl p-6 lg:p-8 border border-white/10">
      <h3 className="text-xl font-display font-bold text-foreground mb-6">Alternative Downloads</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {alternatives.map((alt, i) => {
          const Icon = alt.icon
          return (
            <motion.a
              key={alt.title}
              href={alt.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group glass rounded-xl p-5 border border-white/10 hover:border-stellar-500/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${alt.color.replace('from-', '').replace(' to-', ', ')})` }}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-foreground mb-1">{alt.title}</h4>
              <p className="text-sm text-muted-foreground">{alt.description}</p>
              <ExternalLink className="w-5 h-5 text-muted-foreground/50 group-hover:text-stellar-400 transition-colors mt-4 block" />
            </motion.a>
          )
        })}
      </div>
    </div>
  )
}
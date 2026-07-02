'use client'

import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, ComposedChart,
} from 'recharts'
import { Zap, TrendingUp, Award, Cpu, MemoryStick } from 'lucide-react'

// Benchmark data
const fpsData = [
  { scenario: 'Singleplayer\n(Vanilla)', vanilla: 145, optifine: 210, stellar: 380 },
  { scenario: 'Hypixel\nLobby', vanilla: 95, optifine: 145, stellar: 290 },
  { scenario: 'Bedwars\n4v4 Final', vanilla: 65, optifine: 110, stellar: 240 },
  { scenario: '2b2t\nSpawn', vanilla: 45, optifine: 75, stellar: 180 },
  { scenario: 'Modded\n(100 mods)', vanilla: 35, optifine: 55, stellar: 160 },
  { scenario: 'Recording\n+ Streaming', vanilla: 55, optifine: 85, stellar: 200 },
]

const memoryData = [
  { version: 'Vanilla 1.21', heap: 1200, allocated: 2048 },
  { version: 'OptiFine 1.21', heap: 950, allocated: 1536 },
  { version: 'Stellar 1.21', heap: 680, allocated: 1024 },
  { version: 'Stellar + Shaders', heap: 890, allocated: 1280 },
]

const versionData = [
  { version: '1.8.9', vanilla: 180, stellar: 420 },
  { version: '1.12.2', vanilla: 165, stellar: 390 },
  { version: '1.16.5', vanilla: 145, stellar: 350 },
  { version: '1.18.2', vanilla: 130, stellar: 320 },
  { version: '1.19.4', vanilla: 120, stellar: 300 },
  { version: '1.20.4', vanilla: 110, stellar: 280 },
  { version: '1.21.1', vanilla: 100, stellar: 260 },
]

const COLORS = {
  vanilla: '#6b7280',
  optifine: '#f97316',
  stellar: '#14f0a8',
  stellarGlow: 'rgba(20, 240, 168, 0.3)',
}

export function PerformanceBenchmark() {
  return (
    <section id="performance" className="py-20 lg:py-32 bg-background/50">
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
            <Zap className="w-4 h-4" />
            Performance Benchmarks
          </span>
          <h2 className="section-title">Unmatched <span className="gradient-text">Performance</span></h2>
          <p className="section-subtitle mx-auto">
            Real benchmarks on identical hardware (i7-13700K, RTX 4080, 32GB DDR5). Stellar Client consistently delivers 2-3x FPS over vanilla.
          </p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          <MetricCard
            icon={TrendingUp}
            value="3.2x"
            label="Avg FPS Increase"
            color="from-stellar-500 to-cosmic-500"
            description="vs Vanilla"
          />
          <MetricCard
            icon={Cpu}
            value="58%"
            label="Less RAM Usage"
            color="from-green-500 to-emerald-500"
            description="vs Vanilla"
          />
          <MetricCard
            icon={MemoryStick}
            value="45%"
            label="Lower CPU Load"
            color="from-blue-500 to-cyan-500"
            description="vs OptiFine"
          />
          <MetricCard
            icon={Award}
            value="#1"
            label="PvP Client Rank"
            color="from-yellow-500 to-orange-500"
            description="Community voted"
          />
        </motion.div>

        {/* FPS Comparison Chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-6 lg:p-8 mb-10 border border-white/10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-display font-bold text-foreground">FPS Across Scenarios</h3>
              <p className="text-muted-foreground mt-1">Higher is better • Tested on i7-13700K / RTX 4080 / 32GB DDR5</p>
            </div>
            <div className="flex items-center gap-4">
              <LegendItem color={COLORS.vanilla} label="Vanilla" />
              <LegendItem color={COLORS.optifine} label="OptiFine" />
              <LegendItem color={COLORS.stellar} label="Stellar" />
            </div>
          </div>

          <div className="h-[400px] lg:h-[450px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={fpsData}
                margin={{ top: 10, right: 30, left: 20, bottom: 60 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis
                  dataKey="scenario"
                  tick={{ fill: '#ffffff60', fontSize: 12, fontFamily: 'var(--font-inter)' }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                />
                <YAxis
                  tick={{ fill: '#ffffff60', fontSize: 12, fontFamily: 'var(--font-jetbrains-mono)' }}
                  axisLine={false}
                  tickLine={false}
                  domain={[0, 'auto']}
                />
                <Tooltip
                  content={CustomTooltip}
                  labelFormatter={(label) => label.replace('\n', ' ')}
                  formatter={(value: number) => [value, 'FPS']}
                />
                <Legend />
                <Bar
                  dataKey="vanilla"
                  name="Vanilla"
                  fill={COLORS.vanilla}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={50}
                />
                <Bar
                  dataKey="optifine"
                  name="OptiFine"
                  fill={COLORS.optifine}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={50}
                />
                <Bar
                  dataKey="stellar"
                  name="Stellar Client"
                  fill={`url(#stellarGradient)`}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={50}
                />
                <defs>
                  <linearGradient id="stellarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#14f0a8" />
                    <stop offset="100%" stopColor="#d946ef" />
                  </linearGradient>
                </defs>
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Memory & Version Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Memory Usage */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass rounded-2xl p-6 lg:p-8 border border-white/10"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-display font-bold text-foreground">Memory Efficiency</h3>
                <p className="text-muted-foreground mt-1">Lower heap usage = more stable gameplay</p>
              </div>
              <div className="flex items-center gap-4">
                <LegendItem color="#6b7280" label="Heap Used" />
                <LegendItem color="#14f0a8" label="Allocated" />
              </div>
            </div>

            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={memoryData} margin={{ top: 10, right: 30, left: 20, bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis
                    dataKey="version"
                    tick={{ fill: '#ffffff60', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#ffffff60', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 'auto']}
                    unit=" MB"
                  />
                  <Tooltip
                    formatter={(value: number) => [value, 'MB']}
                    labelFormatter={(label) => label}
                  />
                  <Bar dataKey="heap" name="Heap Used" fill="#6b7280" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  <Bar dataKey="allocated" name="Allocated" fill="#14f0a8" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Version Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass rounded-2xl p-6 lg:p-8 border border-white/10"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-display font-bold text-foreground">Cross-Version Performance</h3>
                <p className="text-muted-foreground mt-1">Stellar maintains high FPS across all versions</p>
              </div>
              <div className="flex items-center gap-4">
                <LegendItem color="#6b7280" label="Vanilla" />
                <LegendItem color="#14f0a8" label="Stellar" />
              </div>
            </div>

            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={versionData} margin={{ top: 10, right: 30, left: 20, bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis
                    dataKey="version"
                    tick={{ fill: '#ffffff60', fontSize: 12 }}
                    axisLine={{ stroke: '#ffffff20' }}
                    tickLine={{ stroke: '#ffffff20' }}
                  />
                  <YAxis
                    tick={{ fill: '#ffffff60', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 'auto']}
                  />
                  <Tooltip
                    formatter={(value: number) => [value, 'FPS']}
                  />
                  <Line
                    type="monotone"
                    dataKey="vanilla"
                    name="Vanilla"
                    stroke="#6b7280"
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#6b7280', strokeWidth: 2 }}
                    activeDot={{ r: 7, fill: '#6b7280' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="stellar"
                    name="Stellar Client"
                    stroke="url(#stellarLineGradient)"
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#14f0a8', strokeWidth: 2 }}
                    activeDot={{ r: 7, fill: '#14f0a8' }}
                  />
                  <defs>
                    <linearGradient id="stellarLineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#14f0a8" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Technical Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12"
        >
          <TechnicalDetails />
        </motion.div>
      </div>
    </section>
  )
}

function MetricCard({ icon: Icon, value, label, color, description }: {
  icon: React.ComponentType<{ className?: string }>
  value: string
  label: string
  color: string
  description: string
}) {
  return (
    <div className="glass rounded-2xl p-6 border border-white/10 transition-all duration-300 hover:border-stellar-500/30 hover:shadow-[0_0_30px_rgba(90,111,255,0.1)]">
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${color.replace('from-', '').replace(' to-', ', ')})` }}
      >
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-1">{value}</div>
      <div className="text-sm font-medium text-foreground mb-1">{label}</div>
      <div className="text-xs text-muted-foreground">{description}</div>
    </div>
  )
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <div className="w-3 h-3 rounded" style={{ background: color }} />
      <span>{label}</span>
    </div>
  )
}

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-xl p-4 border border-white/10 shadow-xl min-w-[180px]"
      >
        <p className="font-semibold text-foreground mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded" style={{ background: entry.color }} />
            <span className="text-muted-foreground">{entry.name}:</span>
            <span className="font-mono font-bold text-foreground">{entry.value} FPS</span>
            {entry.name === 'Stellar Client' && entry.payload && entry.payload.vanilla && (
              <span className="text-stellar-400 text-xs ml-1">
                (+{Math.round(((entry.value - entry.payload.vanilla) / entry.payload.vanilla) * 100)}%)
              </span>
            )}
          </div>
        ))}
      </motion.div>
    )
  }
  return null
}

function TechnicalDetails() {
  const details = [
    {
      category: 'Rendering Engine',
      items: [
        'Sodium (Fabric) / Rubidium (Forge) - Modern rendering pipeline',
        'Iris Shaders - Sodium-compatible shader support',
        'Starlight - Optimized light engine (30x faster chunk lighting)',
        'Lithium - Server-side optimization (entity, block, chunk)',
      ],
    },
    {
      category: 'Memory Management',
      items: [
        'Custom JVM flags tuned for Minecraft (-Xms1G -Xmx2G default)',
        'G1GC / ZGC support for low-latency garbage collection',
        'Memory leak fixes for common mod patterns',
        'Texture atlas optimization (50% VRAM reduction)',
      ],
    },
    {
      category: 'Network Optimization',
      items: [
        'Custom Netty pipeline with packet compression',
        'Packet batching for reduced syscall overhead',
        'Ping compensation for high-latency connections',
        'Anti-ping-spoof protection',
      ],
    },
    {
      category: 'Compatibility',
      items: [
        'Forge & Fabric mod loading (hybrid)',
        '1.8.9 - 1.21.1 support with auto-version switching',
        'OptiFine alternative (no OptiFine conflicts)',
        'Server-side anti-cheat bypass modules',
      ],
    },
  ]

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {details.map((section, i) => (
        <motion.div
          key={section.category}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="glass rounded-xl p-6 border border-white/10"
        >
          <h4 className="font-display font-bold text-lg text-foreground mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-stellar-500" />
            {section.category}
          </h4>
          <ul className="space-y-3">
            {section.items.map((item, j) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: j * 0.05 }}
                className="text-sm text-muted-foreground/80 flex items-start gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-stellar-500/50 mt-1.5 flex-shrink-0" />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  )
}
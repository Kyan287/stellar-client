import { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { Hero } from '@/components/Hero'
import { FeatureGrid } from '@/components/FeatureGrid'
import { Navigation } from '@/components/Navigation'

// Lazy load heavy components below the fold
const ModShowcase = dynamic(() => import('@/components/ModShowcase').then(m => m.ModShowcase), {
  loading: () => <SectionSkeleton />,
})
const PerformanceBenchmark = dynamic(() => import('@/components/PerformanceBenchmark').then(m => m.PerformanceBenchmark), {
  loading: () => <SectionSkeleton />,
})
const SocialProof = dynamic(() => import('@/components/SocialProof').then(m => m.SocialProof), {
  loading: () => <SectionSkeleton />,
})
const DownloadSection = dynamic(() => import('@/components/DownloadSection').then(m => m.DownloadSection), {
  loading: () => <SectionSkeleton />,
})
const Footer = dynamic(() => import('@/components/Footer').then(m => m.Footer), {
  loading: () => <div className="h-96" />,
})

export const metadata: Metadata = {
  title: 'Stellar Client — PvP.Redefined | Best Minecraft PvP Client',
  description: 'Stellar Client is a high-performance Minecraft PvP client with built-in mods, cosmetics, FPS boost, and customizable HUD. Join 500,000+ players dominating the competition.',
  openGraph: {
    title: 'Stellar Client — PvP.Redefined',
    description: 'The ultimate Minecraft PvP client with built-in mods, cosmetics, and maximum FPS.',
    images: ['/og-image.png'],
  },
}

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="pt-16 lg:pt-20">
        <Hero />
        <FeatureGrid />
        <ModShowcase />
        <PerformanceBenchmark />
        <SocialProof />
        <DownloadSection />
      </main>
      <Footer />
    </>
  )
}

function SectionSkeleton() {
  return (
    <div className="py-20 lg:py-32">
      <div className="section-container">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-48 mx-auto rounded-lg bg-white/5" />
          <div className="h-4 w-96 mx-auto rounded bg-white/5" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-64 rounded-2xl bg-white/5" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
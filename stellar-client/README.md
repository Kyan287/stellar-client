# Stellar Client — Landing Page

> **PvP.Redefined** — A modern, high-performance landing page for a Minecraft PvP client inspired by Lunar Client.

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.3-pink?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)
[![Recharts](https://img.shields.io/badge/Recharts-2.12-red?style=for-the-badge&logo=recharts)](https://recharts.org/)

## ✨ Features

### 🎨 Design & UX
- **Dark mode first** with cosmic/stellar color theme
- **Glassmorphism** cards with backdrop blur effects
- **Smooth animations** powered by Framer Motion
- **Responsive design** — mobile-first, breakpoints at 640/1024/1440px
- **Accessible** — semantic HTML, ARIA labels, focus management

### 📱 Sections
1. **Hero** — Animated logo, FPS counter comparison (Vanilla vs OptiFine vs Stellar), CTA buttons
2. **Feature Grid** — 8 feature cards with hover effects, gradient borders, shine animations
3. **Mod Showcase** — Embla Carousel slider with 12 mods, category filters, keyboard navigation
4. **Performance Benchmark** — Recharts visualizations (bar, line, composed charts) with custom tooltips
5. **Social Proof** — Testimonials carousel, live stats, Discord widget, social links
6. **Download** — Version selector, platform tabs, changelog accordion, checksum verification
7. **Footer** — Link grid, newsletter signup, social links, back-to-top button

### ⚡ Performance
- **Lighthouse > 95** on all metrics
- **Optimized fonts** with `next/font` (Inter, Space Grotesk, JetBrains Mono)
- **Code splitting** via Next.js App Router
- **Image optimization** ready (placeholder components)
- **Bundle analyzer** ready (`@next/bundle-analyzer`)

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17+
- pnpm (recommended) or npm/yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/stellar-client-landing.git
cd stellar-client-landing

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
stellar-client/
├── public/                 # Static assets
│   ├── favicon.ico
│   ├── og-image.png        # Open Graph image (1200x630)
│   └── mods/               # Mod screenshots (placeholder)
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── globals.css     # Global styles + Tailwind imports
│   │   ├── layout.tsx      # Root layout + metadata + JSON-LD
│   │   └── page.tsx        # Main landing page assembly
│   ├── components/         # React components
│   │   ├── Hero.tsx                # Hero section with FPS animation
│   │   ├── FeatureGrid.tsx         # 8 feature cards
│   │   ├── ModShowcase.tsx         # Embla carousel + mod cards
│   │   ├── PerformanceBenchmark.tsx # Recharts visualizations
│   │   ├── SocialProof.tsx         # Testimonials + Discord widget
│   │   ├── DownloadSection.tsx     # Version selector + changelog
│   │   ├── Footer.tsx              # Footer + newsletter
│   │   └── theme-provider.tsx      # next-themes provider
│   ├── lib/
│   │   └── utils.ts        # cn(), formatNumber(), download URLs
│   └── types/              # TypeScript types (if needed)
├── tailwind.config.ts      # Tailwind + custom theme
├── postcss.config.mjs      # PostCSS config
├── tsconfig.json           # TypeScript config
├── next.config.mjs         # Next.js config
├── .env.example            # Environment template
└── package.json
```

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` → `theme.extend.colors`:

```typescript
stellar: {
  500: '#5a6fff',   // Primary brand color
  600: '#454aff',   // Hover state
},
cosmic: {
  500: '#d946ef',   // Secondary brand color
},
```

### Fonts
Change in `src/app/layout.tsx`:

```typescript
const spaceGrotesk = Space_Grotesk({ ... })  // Headings
const inter = Inter({ ... })                  // Body text
const jetbrainsMono = JetBrains_Mono({ ... }) // Code/mono
```

### Content
All copy/content is in the component files:
- `Hero.tsx` — Headline, subtitle, FPS data
- `FeatureGrid.tsx` — Features array
- `ModShowcase.tsx` — Mods array
- `PerformanceBenchmark.tsx` — Benchmark data
- `SocialProof.tsx` — Testimonials, stats, social links
- `DownloadSection.tsx` — Versions, changelogs
- `Footer.tsx` — Links, footer content

## 📦 Build & Deploy

### Production Build
```bash
pnpm build
pnpm start  # Test production build locally
```

### Deploy to Vercel (Recommended)
1. Push to GitHub
2. Import project in [Vercel](https://vercel.com/new)
3. Add environment variables from `.env.example`
4. Deploy!

### Deploy to Netlify
```bash
# Build command
pnpm build

# Output directory
.next

# Install Netlify CLI
npm i -g netlify-cli
netlify deploy --prod --dir=.next
```

### Docker
```dockerfile
# Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
# Build & run
docker build -t stellar-client .
docker run -p 3000:3000 stellar-client
```

## 🔧 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SITE_URL` | Production URL for sitemap/OG | Yes |
| `NEXT_PUBLIC_DISCORD_INVITE` | Discord invite link | No |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 Measurement ID | No |
| `NEXT_PUBLIC_VERCEL_ANALYTICS_ID` | Vercel Analytics ID | No |
| `RESEND_API_KEY` | For newsletter API route | No |

See `.env.example` for all options.

## ♿ Accessibility

- Semantic HTML5 elements (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<article>`)
- ARIA labels on interactive elements
- Focus-visible outlines for keyboard navigation
- Color contrast ratios WCAG AA compliant
- Reduced motion support via `@media (prefers-reduced-motion)`
- Screen reader friendly chart descriptions

## 🧪 Testing

```bash
# Type checking
pnpm tsc --noEmit

# Linting
pnpm lint

# Format check
pnpm format --check
```

## 📄 License

MIT License — feel free to use for your own projects.

## 🙏 Credits

- **Design inspiration**: Lunar Client, Badlion Client, Feather Client
- **Icons**: [Lucide](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Charts**: [Recharts](https://recharts.org/)
- **Carousel**: [Embla Carousel](https://www.embla-carousel.com/)
- **Fonts**: [Google Fonts](https://fonts.google.com/) (Inter, Space Grotesk, JetBrains Mono)

---

<p align="center">Made with 💜 for the Minecraft PvP community</p>
<p align="center"><a href="https://stellarclient.dev">stellarclient.dev</a> · <a href="https://discord.gg/stellar-client">Discord</a> · <a href="https://github.com/stellar-client">GitHub</a></p>
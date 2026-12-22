# Jejak — Souvenir Rute 3D Cetak

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://jejak-website.vercel.app)

Abadikan jejakmu. Website resmi Jejak, souvenir unik 3D cetak dari rute lari, gowes, dan mendaki.

**Live:** [jejak-website.vercel.app](https://jejak-website.vercel.app)

---

## Apa itu Jejak?

Jejak ("trace" dalam bahasa Indonesia) mengubah data GPS dari rute lari, gowes, atau hiking kamu jadi souvenir 3D yang bisa dipajang atau dibawa ke mana-mana.

### Produk

| Produk | Deskripsi |
|--------|-----------|
| **Plakat** | Relief 3D rute, bisa digantung atau berdiri |
| **Terrain** | Peta topografi 3D dengan elevasi asli |
| **Gantungan Kunci** | Token rute dalam model kartu atau lingkaran |

### Cara Pesan

1. Chat via WhatsApp
2. Kirim file GPX atau share profil Strava
3. Kami desain dan kirim preview (~1 hari)
4. Kami cetak (~1 hari)
5. Kami kirim ke alamat kamu (tergantung jarak)

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, static export)
- **Styling:** Tailwind CSS v4
- **Font:** Plus Jakarta Sans
- **Language:** TypeScript
- **Deployment:** Vercel (static hosting)
- **i18n:** Client-side EN/ID toggle (default: Indonesian)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
git clone https://github.com/jpliem/jejak-website.git
cd jejak-website
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
```

Output goes to `./out` (static HTML).

### Lint

```bash
npm run lint
```

---

## Project Structure

```
jejak-website/
├── public/
│   ├── favicon.ico          # Site favicon
│   ├── logo.png             # Jejak logo (transparent PNG)
│   ├── sitemap.xml          # Static sitemap
│   ├── robots.txt           # Robots config
│   └── products/            # Product photos
│       ├── plaque.jpeg
│       ├── terrain-front.jpeg
│       ├── terrain-iso.jpeg
│       ├── keychain-black.jpeg
│       └── keychain-brown.jpeg
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout, metadata, JSON-LD, analytics
│   │   ├── page.tsx         # Main page (composes all sections)
│   │   └── globals.css      # Tailwind config, design tokens, animations
│   ├── components/
│   │   ├── Navbar.tsx       # Fixed navbar with logo, nav links, WA button
│   │   ├── Hero.tsx         # Hero section with parallax
│   │   ├── Showcase.tsx     # "Crafted With Care" with image grid
│   │   ├── Products.tsx     # Product cards (Plaque, Terrain, Keychain)
│   │   ├── HowItWorks.tsx   # 5-step process timeline
│   │   ├── Timeline.tsx     # Estimated delivery timeline
│   │   ├── Footer.tsx       # Footer with CTA and branding
│   │   └── LanguageToggle.tsx # EN/ID language switcher
│   └── lib/
│       ├── i18n.ts          # All translations (ID + EN)
│       ├── LanguageContext.tsx # React context for language state
│       └── analytics.ts     # Google Analytics config
├── vercel.json              # Vercel config (clean URLs)
├── next.config.ts           # Next.js config (static export)
└── package.json
```

## Design System

### Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `cream` | `#FAF6F0` | Background |
| `bark` | `#2C2420` | Primary text |
| `terracotta` | `#C4654A` | Accent, CTA buttons |
| `sage` | `#8B9D77` | Secondary accent |
| `sand` | `#E8DDD0` | Borders, subtle backgrounds |
| `clay` | `#D4A574` | Warm highlight |

### Fonts

- **Heading/Body:** Plus Jakarta Sans (400-800)

---

## SEO

- JSON-LD structured data (LocalBusiness schema)
- Open Graph + Twitter Card metadata
- Static `sitemap.xml` and `robots.txt`
- Keyword-optimized title for Indonesian market
- Semantic HTML with proper heading hierarchy

## Analytics

Google Analytics / Google Ads integration is built in. To enable:

1. Create a property in [Google Analytics](https://analytics.google.com) or [Google Ads](https://ads.google.com)
2. Get your Measurement ID (format: `G-XXXXXXXXXX` or `AW-XXXXXXXXX`)
3. Add to Vercel environment variables:
   ```
   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```
4. Redeploy

---

## License

Private. All rights reserved.

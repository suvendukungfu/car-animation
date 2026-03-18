<p align="center">
  <img src="public/images/car-sequence/1.jpg" alt="ITZ FIZZ — LaFerrari" width="280" />
</p>

<h1 align="center">🏎️ ITZ FIZZ — THE HURACÁN EXPERIENCE</h1>

<p align="center">
  <strong>A cinematic, scroll-driven car showcase built with Next.js, GSAP & Canvas</strong>
</p>

<p align="center">
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" alt="Next.js" /></a>
  <a href="https://gsap.com"><img src="https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock" alt="GSAP" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss" alt="Tailwind" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript" alt="TypeScript" /></a>
</p>

---

## ✨ Overview

**ITZ FIZZ** is a premium, Awwwards-inspired web experience that showcases a supercar through scroll-bound canvas animation. Every scroll event drives a 31-frame image sequence rendered at 60FPS on an HTML5 Canvas, creating a smooth, cinematic rotation of the vehicle.

Built as a portfolio showpiece demonstrating expertise in **scroll-driven storytelling**, **high-performance canvas rendering**, and **luxury UI/UX design**.

---

## 🎬 Features

| Feature | Description |
|---------|-------------|
| **60FPS Canvas Engine** | Physics-based spring interpolation renders 31 frames with sub-pixel smoothness |
| **Full-Screen Cover Fit** | Car fills 100% of the viewport — no black bars, no cropping artifacts |
| **Scroll-Bound Animation** | GSAP ScrollTrigger + Lenis smooth scroll for buttery frame transitions |
| **Cinematic HUD** | Technical telemetry overlay with live phase readouts and frequency visualizers |
| **Luxury Floating Navbar** | Glassmorphism pill with magnetic hover effects and staggered reveal |
| **3D Hero Reveal** | Character-staggered headline with scramble effects and rotationX parallax |
| **Stats Grid** | Scroll-triggered counters with 3D perspective reveals and gold glow effects |
| **Cinema Letterboxing** | Animated widescreen bars during the scroll experience |
| **Film Grain + Vignette** | Fixed cinematic overlays for depth and atmosphere |
| **Custom Loading Screen** | Branded frame-loading progress with technical boot sequence UI |

---

## 🛠️ Tech Stack

- **Framework** — [Next.js 15](https://nextjs.org/) (App Router + TypeScript)
- **Animation** — [GSAP](https://gsap.com/) (ScrollTrigger, Timeline, Ticker)
- **Smooth Scroll** — [Lenis](https://lenis.darkroom.engineering/) (synced with GSAP ticker)
- **Styling** — [Tailwind CSS](https://tailwindcss.com/) (custom design tokens)
- **Canvas** — Native HTML5 Canvas 2D with DPR-aware rendering
- **Deployment** — [Netlify](https://www.netlify.com/) with `@netlify/plugin-nextjs`

---

## 📁 Project Structure

```
itfzzzz/
├── public/
│   └── images/car-sequence/     # 31 high-res car frames (464×688 JPG)
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout with fonts & metadata
│   │   ├── page.tsx             # Main page orchestrator
│   │   └── globals.css          # Design system: grain, vignette, glass
│   ├── components/
│   │   ├── Navbar.tsx           # Floating luxury navigation
│   │   └── sections/
│   │       ├── Hero.tsx         # 3D stagger headline + stats HUD
│   │       ├── ScrollScene.tsx  # ★ Core canvas animation engine
│   │       └── Stats.tsx        # Scroll-triggered metric counters
│   ├── components/ui/
│   │   ├── Magnetic.tsx         # Magnetic hover interaction
│   │   ├── SmoothScroll.tsx     # Lenis ↔ GSAP sync bridge
│   │   ├── ValueCounter.tsx     # Animated number counter
│   │   └── CustomCursor.tsx     # Custom cursor (optional)
│   └── lib/
│       ├── constants.ts         # Frame config, stats data, colors
│       └── utils.ts             # Utility functions (cn, etc.)
├── netlify.toml                 # Deployment configuration
├── tailwind.config.ts           # Custom tokens: obsidian, gold, luxury easing
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
git clone https://github.com/suvendukungfu/car-animation.git
cd car-animation
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm start
```

---

## 🌐 Deployment

This project is pre-configured for **Netlify** deployment.

### Option 1: Netlify Dashboard
1. Push code to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import from Git**
3. Select this repository — build settings are auto-detected from `netlify.toml`
4. Click **Deploy**

### Option 2: Netlify CLI
```bash
npx -y netlify-cli deploy --prod --build
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `obsidian` | `#050505` | Deep black backgrounds |
| `gold` | `#D4AF37` | Primary accent, highlights |
| `gold-muted` | `#B8972E` | Subtle gold for secondary elements |
| `carbon-gray` | `#1a1a1a` | Card backgrounds, borders |
| `luxury` easing | `cubic-bezier(0.65, 0, 0.35, 1)` | Premium motion curves |

---

## ⚡ Canvas Engine — How It Works

The heart of the project is the **ScrollScene** canvas engine:

```
Scroll Input → Lenis (smooth) → GSAP ScrollTrigger → Target Frame
                                                          ↓
                                              Spring Physics Loop
                                              (stiffness: 0.12, damping: 0.88)
                                                          ↓
                                              Canvas 2D Render
                                              (cover-fit, DPR-aware, color grading)
```

1. **Lenis** captures scroll events and smooths them via momentum physics
2. **GSAP ScrollTrigger** maps scroll progress (0→1) to target frame (0→30)
3. A **spring physics loop** (`requestAnimationFrame`) interpolates between the current and target frame with natural deceleration
4. The **Canvas 2D renderer** draws each frame with cover-fit scaling, ensuring the car fills the entire viewport

---

## 👤 Author

**Suvendu Sahoo** ([@suvendukungfu](https://github.com/suvendukungfu))

---

<p align="center">
  <sub>Crafted with precision. Designed for impact.</sub><br/>
  <sub>© 2026 ITZ FIZZ — All Rights Reserved</sub>
</p>

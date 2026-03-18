# 🏎️ ITZ FIZZ // THE HURACÁN EXPERIENCE

A high-fidelity, scroll-bound cinematic showcase of the **Lamborghini Huracán**, engineered to elite motion standards. This project serves as an industry-leading example of **scrollytelling architecture**, utilizing a high-performance **GSAP Canvas Engine** and **Lenis 60FPS physics**.

---

## 💎 Elite Engineering Details

### 🎞️ Cinematic Canvas Animation Engine
- **Interpreted Frame Stepping**: Optimized for sparse 31-frame sequences with sub-pixel interpolation to handle high-scroll velocity.
- **Dynamic Post-Processing**: Real-time sharpening pass, velocity-based motion blur, and color grading filters (contrast, brightness, saturation) applied directly to each canvas frame.
- **Aspect-Ratio Correction**: Intelligent `contain-fit` scaling logic ensuring the 464x688 portrait image sequence is perfectly framed and centered on all landscape viewports without cropping.
- **Grounding Physics**: Real-time radial floor shadows and camera drift (y-drift + scale drift) synchronized to scroll progress.

### 🏛️ Luxury UI/UX Design System
- **Floating Pill Navbar**: Glassmorphism-based navigation with staggered reveal animations and technical magnetic hover zones.
- **Hero Reveal Pipeline**: Multi-stagger character entrance with scramble effects and 3D rotation (`rotationX`) parallax.
- **Telemetry HUD**: High-fidelity data overlays featuring live frequency visualizers, GPS coordinates, and technical phase readouts.
- **Custom Design Tokens**: A curated palette of **Obsidian (#050505)** and **Luxury Gold (#D4AF37)** with custom luxury easing curves.

---

## 🛠️ Technology Stack (Senior Suite)

- **Framework**: [Next.js](https://nextjs.org/) (App Router + TypeScript)
- **Animation Orchestration**: [GSAP](https://gsap.com/) (ScrollTrigger + Ticker)
- **Smooth Navigation**: [Lenis](https://lenis.darkroom.engineering/) (Physics-based Scroll)
- **Styling Archetype**: [Tailwind CSS](https://tailwindcss.com/)
- **Infrastructure**: [Netlify](https://www.netlify.com/) (Edge Optimized)

---

## 🏗️ Architecture & Structure

```text
/itfzzzz
├── src
│   ├── app           # Next.js App Router (Layouts & Global Styles)
│   ├── components    # Modular UI & Sections
│   │   ├── sections  # Hero, Stats, ScrollScene (Canvas Engine)
│   │   └── ui        # Magnetic, Counter, SmoothScroll
│   ├── lib           # Constants, Utils, Theme Matrix
│   └── data          # Technical Specification Data
├── public/images     # High-Resolution Frame Sequences
└── netlify.toml      # Infrastructure Configuration
```

---

## 🚀 Deployment Strategy

This project is configured for **Senior-Level Deployment** via Netlify's modern CI/CD pipeline:

### 1. Version Control Commit
All changes are recorded with atomic, descriptive commits to ensure clear repository history.
```bash
git add .
git commit -m "feat: complete luxury UI/UX overhaul and cinematic canvas engine optimization"
```

### 2. Netlify Integration
- **Platform**: Netlify
- **Build Command**: `npm run build`
- **Publish Directory**: `.next`
- **Plugin**: `@netlify/plugin-nextjs`

### 3. Automated Push
Ensure you have your remote credentials configured:
```bash
git push origin main
```

---

*Crafted by Antigravity Design Lab // All Rights Reserved © 2026.*

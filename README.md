# 🏎️ Lamborghini Huracán: Ultimate Scrollytelling Experience

A premium, high-performance scrollytelling showcase built with **Next.js**, **GSAP**, and **Canvas Image Sequences**. This project follows the "Luxury UI/UX Storytelling" pipeline, delivering a cinematic 60FPS experience optimized for all devices.

---

## 🌟 Key Features

### 🎬 Cinematic Hero Section
- **Dynamic Headline**: "W E L C O M E   I T Z   F I Z Z" with ultra-wide letter spacing.
- **GSAP Orchestration**: Staggered character reveal with 3D rotation (`rotationX`), vertical drift, and a "blur-to-focus" transition.
- **Above the Fold**: Perfectly optimized for immediate visual impact on initial load.

### 📊 Performance Metrics (Stats Section)
- **Fluid Reveals**: Staggered sequential animation of key metrics.
- **Premium Aesthetics**: Gold-on-black color palette with subtle background glow pulses.

### 🎞️ Advanced Canvas Engine
- **Scroll-Synchronized**: Frame progression is strictly tied to scroll progress.
- **Lerp Interaction**: Implements **Linear Interpolation (Lerp)** for a smooth "coasting" effect when scrolling stops—mimicking natural physics.
- **Hardware Accelerated**: Uses `requestAnimationFrame` and `devicePixelRatio` scaling for 60FPS rendering without jitter.

### 💎 Design & UI
- **Luxury Theme**: Minimalist dark UI (#1a1a1a) with refined gold accents (#D4AF37).
- **Motion Polish**: Integrated **Lenis Smooth Scroll** for consistent physics across browsers.
- **HUD Overlays**: Futuristic interface elements that fade in/out based on the scroll phase.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router + TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [GSAP](https://gsap.com/) (ScrollTrigger & Timeline)
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/)
- **Image Pipeline**: Whisk → Grok → EZGif → Canvas

---

## 📁 Project Structure

```text
/src
  /app           # Next.js App Router (Layouts & Pages)
  /components    # Modular UI & Section Components
    /sections    # Hero, Stats, ScrollScene
    /ui          # SmoothScroll, Buttons
  /lib           # Constants, Utils, Theme Config
  /hooks         # Custom Animation Hooks
/public
  /images        # Car image sequence (1.jpg to 240.jpg)
```

---

## 🚀 Optimization Checklist

- [x] **60 FPS Rendering**: No React re-renders during high-frequency scroll events.
- [x] **Responsive Layout**: Fluid typography and canvas scaling.
- [x] **Premium Easing**: Custom `expo.out` and `power4` curves for a "snappy" luxury feel.
- [x] **SEO Optimized**: Semantic HTML and performance-first architecture.

---

## 🏗️ Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Add Assets**:
   Place your 240 image frames in `public/images/car-sequence/` named `1.jpg` to `240.jpg`.

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

---

*This project was crafted for the No-Code / Low-Code Scrollytelling Assignment.*

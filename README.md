# LUXURY SCROLL ENGINE | Premium Animation Lab

A high-end, 60FPS canvas-based scroll-driven hero section animation built for visual excellence, mimicking cinematic video playback using an image sequence.

## 📘 Lab Manual Workflow Integration

This project is configured to accept assets generated from the standard No-Code / Low-Code lab pipeline:
1. **Google Whisk** -> Generate base visual concepts.
2. **Grok** -> Generate video sequence of the car animation.
3. **EZGif** -> Convert video to 30 FPS image frames (`1.jpg` -> `240.jpg`).
4. **Antigravity (This Codebase)** -> High-performance rendering engine.
5. **Netlify / Vercel** -> Final Deployment.

## 🚀 Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Animation Engine**: HTML5 `<canvas>` + `devicePixelRatio` scaling
- **Scroll Logic**: [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) with scrub
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Custom Luxury Gold Theme)

## 🎨 Asset Loading Instructions

**CRITICAL**: You must place your generated image sequence frames in the following directory before running the site:
`public/images/car-sequence/`

Ensure the naming format is exactly `1.jpg`, `2.jpg`, `3.jpg`, up to `240.jpg`. 
(To adjust the total frame count, edit `SEQUENCE_CONFIG` in `src/lib/constants.ts`).

## 🛠️ Getting Started

1. Clone the repository and navigate into the folder.
2. Place your image sequence frames into the appropriate `public/` directory.
3. Install dependencies:
   ```bash
    # Fix potential local permission issues first if hitting EPERM:
    # rm -rf node_modules package-lock.json
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 🌐 WordPress / Elementor Integration

A vanilla HTML/JS version of the core Canvas scroll logic has been generated for non-React websites.
Check the `/wordpress-version/index.html` file. You can paste the designated blocks directly into an Elementor "Custom HTML" widget or a Gutenberg block to achieve the exact same 60FPS high-fidelity scroll effect on WordPress.

## ✨ Key Features

- **Preloader Engine**: Automatically pre-caches image frames before animation starts to prevent flickering.
- **Scroll-Driven Canvas**: High-performance "video-like" scrub tied perfectly to scroll progress.
- **Aesthetic Overhaul**: Implemented a dark theme with metallic gold gradients and abstract glassmorphism for an Awwwards-level luxury feel.
- **Responsive Sizing**: The canvas recalculates dimensions strictly bound to `devicePixelRatio` to stay crisp on retina displays (Mobile + Desktop).

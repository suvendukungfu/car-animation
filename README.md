# ITZ FIZZ | Premium Scroll Experience

A high-end, scroll-driven hero section animation built for high performance and visual excellence.

## 🚀 Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Animation**: [GSAP (GreenSock Animation Platform)](https://gsap.com/)
- **Scroll Logic**: [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Asset**: Custom AI-generated futuristic car render.

## ✨ Key Features

- **Staggered Intro Animation**: Character-by-character reveals for the headline.
- **Scroll-Driven Parallax**: High-performance "car move" scene tied to scroll progress.
- **Section Pinning**: Central visual is pinned while scrolling through the scene.
- **Glassmorphism**: Modern UI elements with subtle blurs and dark themes.
- **Responsive Design**: Optimized for mobile, desktop, and tablets.

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone [your-repo-url]
   cd itz-fizz
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## 📂 Project Structure

- `src/components/sections`: Contains the core animation components (`Hero.tsx`, `Stats.tsx`, `ScrollScene.tsx`).
- `src/components/ui`: UI-related components like `SmoothScroll.tsx`.
- `public/images/`: Assets used in animations.

## 🎨 Animation Details

- **Hero**: Uses `gsap.timeline()` for entry reveals.
- **ScrollScene**: Uses `ScrollTrigger` with `scrub: 1.5` for a momentum-based, natural scroll feel.
- **SmoothScroll**: Implemented via Lenis to ensure consistent feel across all platforms.


Developed with ❤️ for premium web experiences.

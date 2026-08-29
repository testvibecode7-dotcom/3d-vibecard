# ⚔️ YOUR BRAND — Cinematic Mythological Warrior Landing Page

A premium, high-budget cinematic landing page built with **React 19**, **Vite 6**, **Tailwind CSS v4**, **Motion**, and **GSAP ScrollTrigger**.

Featuring a fixed, scroll-synchronized 8-second 1280×720 video background of a mythological warrior standing victorious on a frozen battlefield.

---

## ⚡ Tech Stack

- **React 19** & **React DOM 19**
- **Vite 6** with `@vitejs/plugin-react`
- **Tailwind CSS v4** with `@tailwindcss/vite`
- **Motion (Framer Motion 12+)**
- **GSAP 3.12+** & **ScrollTrigger**
- **Lucide React** Icons
- **TypeScript**

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🎬 Key Features

1. **Scroll-Scrubbed Video Engine**
   - Video playback synchronized with page scroll progress.
   - `video.seeking` guard preventing frame tearing during rapid scrolling.
   - Cinematic atmospheric vignettes without obstructing the central warrior.

2. **Fixed Motion Header & NavItem Text Fly Animation**
   - Header translates out on scroll down using `useTransform(scrollY, [0, 500, 800], [0, 0, -150])`.
   - Reusable `NavItem` with vertical text fly animations using cubic-bezier easing.
   - Procedural Web Audio atmospheric ambient sound synthesizer toggle.

3. **GSAP Word-by-Word ScrollReveal**
   - Staggered word animation with rotation, blur, and opacity on `EVERY LEGEND LEAVES A MARK`.
   - Scoped `gsap.context()` for clean React 19 unmount lifecycle.

4. **Glassmorphism UI**
   - Frosted blur `backdrop-blur-[80px]` on action buttons and the final CTA card `READY TO ENTER THE LEGACY?`.
   - 4-column minimal editorial footer with copyright bar.

---

## 🌐 Deploy to GitHub Pages

1. Push this repository to GitHub.
2. In your repository on GitHub, go to **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically build and publish your site.

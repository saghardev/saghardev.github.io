# Saghar Siddique — Senior Unity Game Developer Portfolio

Interactive portfolio website built with **React 19 + TypeScript + Vite**, **Tailwind CSS v4**, **Motion**, **Lenis**, and **React Three Fiber (Three.js)**, deployed automatically via GitHub Actions to **https://saghardev.github.io**.

## Features
- **Engine Boot Loader** & interactive **3D Three.js Hero** reacting to mouse input
- **Dark & Light Mode** with View Transitions circular reveal animation and system preference persistence
- **Unity Console Bio** typing animation, achievement-style animated counters, and magnetic controls
- **Shipped Google Play Games Showcase** with genre filtering, 3D tilt cards, and swipeable screenshot modal galleries
- **Interactive Career Timeline**, downloadable Resume PDF, and direct Contact Form

## Local Development

```bash
npm install
npm run dev
```

## Updating Content
All portfolio copy, social links, skills, projects, and career entries live in [`src/data.ts`](src/data.ts).

## Deployment
Every push to `main` automatically builds and deploys `dist/` to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

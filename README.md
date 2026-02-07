# F1 Information Website

An interactive, animated single-page website showcasing Formula 1 information, featuring a 3D Suzuka Circuit animation and comprehensive F1 content.

## Features

- **Hero Section**: Interactive Suzuka Circuit SVG with car animation following the racing line, 3D rotation on scroll
- **Appeal Section**: Animated counter statistics showing why 827 million fans are hooked on F1
- **Trivia Section**: Surprising F1 facts with slide-in animations
- **2026 Rules Section**: New regulations overview with animated power unit chart
- **Teams Section**: All 11 F1 teams and 22 drivers for the 2026 season (including new Cadillac team)

## Tech Stack

- **Animation**: [anime.js 4.2.2](https://animejs.com/) via ESM CDN
- **Build Tool**: [Vite 7.3.1](https://vitejs.dev/)
- **Fonts**: Bebas Neue, JetBrains Mono (Google Fonts)
- **No frameworks** - Pure HTML, CSS, and JavaScript

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173/`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deploy to GitHub Pages

This repository includes an Actions workflow at `.github/workflows/deploy-pages.yml` that deploys on every push to `main`.

1. Open GitHub repository settings.
2. Go to `Settings` -> `Pages`.
3. Set `Build and deployment` -> `Source` to `GitHub Actions`.
4. Push to `main` and wait for the `Deploy to GitHub Pages` workflow to complete.

## Animation Highlights

- **SVG Motion Path**: Car follows the Suzuka racing line using `svg.createMotionPath()`
- **Line Drawing**: Track draws itself on load using `svg.createDrawable()`
- **Scroll-Triggered**: Sections animate into view using IntersectionObserver
- **Staggered Animations**: Cards cascade with `stagger()` delays
- **Counter Animation**: Statistics count up with easeOutExpo easing

## Responsive Design

Fully responsive with breakpoints at:
- 1024px (tablet landscape)
- 768px (tablet portrait)
- 480px (mobile)

Includes `prefers-reduced-motion` support for accessibility.

## Project Structure

```
.
├── index.html      # Single-page application
├── package.json    # Dependencies and scripts
├── .gitignore
└── README.md
```

## License

ISC

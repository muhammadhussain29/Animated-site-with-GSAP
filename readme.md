# Animate with GSAP

A scroll-driven agency page ("We Think Elastic") built with Next.js and GSAP. It began as a plain HTML page. That version is still in the Git history.

![The hero section of the page](docs/screenshot.png)

## Features

- Nine-frame preloader that collapses into the page
- Navbar that hides on scroll down and returns on scroll up
- Full-screen menu on phones, with an animated hamburger icon
- Custom cursor that follows the mouse over the project cards
- Brand video that widens as you scroll
- Text reveals and a pinned "Expertise" section that scrolls sideways

## Built with

Next.js 16 (App Router), React 19, Tailwind CSS 3 and GSAP 3 with ScrollTrigger.

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/muhammadhussain29/Animated-site-with-GSAP.git
cd Animated-site-with-GSAP
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm start` | Serves the production build |
| `npm run build:pages` | Builds a static version for GitHub Pages into `out` |
| `npm run deploy` | Builds that version and pushes it to the `gh-pages` branch |

## Project structure

```
src/
├── app/                            Layout, page and global styles
├── components/                     One file per section, put together in AnimatedSite.js
├── data/site.js                    Navigation, loader frames, logos and expertise lists
├── hooks/useSiteAnimations.js      Every GSAP animation
└── lib/asset.js                    Addresses of files in public/asset
```

## Author

[Muhammad Hussain](https://www.linkedin.com/in/muhammad-hussain-mughal-213069248/)

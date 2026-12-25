# Animate with GSAP

A scroll-driven agency showcase ("We Think Elastic") built with **Next.js**, **React**, **Tailwind CSS** and **GSAP**. It started as a plain HTML page and is now a Next.js App Router project. The HTML version is still in the Git history.

## Features

- Nine-frame preloader that collapses into the page
- Navbar that hides on scroll down and returns on scroll up
- Full-screen mobile menu with an animated hamburger icon
- Custom cursor that follows the mouse over the project cards
- Brand video that widens as you scroll
- Text reveals and a pinned, horizontally scrolling "Expertise" section with ScrollTrigger

## Tech stack

Next.js 16 (App Router), React 19, Tailwind CSS 3, GSAP 3 with ScrollTrigger

## Getting started

```bash
git clone https://github.com/muhammadhussain29/Animated-site-with-GSAP.git
cd Animated-site-with-GSAP
npm install
npm run dev
```

Then open http://localhost:3000. Use `npm run build` and `npm start` for a production build.

## Project structure

```text
public/asset/                    Images, icons and videos
src/app/                         Layout, page and global styles
src/components/AnimatedSite.js   The page and its GSAP animations
```

## Author

**Muhammad Hussain Mughal** · [LinkedIn](https://www.linkedin.com/in/muhammad-hussain-mughal-213069248/)

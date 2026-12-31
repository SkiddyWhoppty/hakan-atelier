# HAKAN Atelier

A responsive website for a tailoring studio in Hamburg. The original was built in 2025 as a static HTML, CSS and JavaScript site. In 2026 it was rebuilt in React with AI assistance.

![Home page](docs/home.jpg)

## What's in it

- Home, services, contact, imprint and privacy pages
- Full-screen hero slideshow with autoplay, pause, previous/next, swipe, arrow keys and a measuring tape that shows the progress. Slides change like cloth unrolling along a pinked edge.
- Picture gallery that can be dragged, swiped or moved with the keyboard
- German and English, switchable in the header. The choice is remembered.
- Contact form with validation. It doesn't send anything.
- Support for reduced motion, keyboard use and screens from 360 px

## Built with

Vite, React, TypeScript, Tailwind CSS v4, Motion and React Router. The slideshow and the gallery are written for this project, without a slider library.

Translations live in `src/i18n`. The English dictionary is typed against the German one, so a missing text fails the type check.

## Run it

```bash
npm install
npm run dev
```

`npm run build` runs the type check and writes the site to `dist`. Paths are relative and routes use the URL hash, so the build also works from a subfolder, for example on GitHub Pages.

## About this version

This is a portfolio copy, not the studio's official website. Contact details, names, customer reviews, the map and photos showing faces have been removed or replaced. The contact form doesn't send anything.

The static version from before the rebuild is still in the Git history.

The studio's name, logo and photos belong to their respective owners and are not licensed for reuse.

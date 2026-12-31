# HAKAN Atelier

A website concept for a tailoring studio in Hamburg. I built the original in 2025 as a static HTML, CSS and JavaScript site, for a competition between classes at BS17, Hamburg's vocational school for media and communication. The studio does not use it. In 2026 it was rebuilt in React with AI assistance.

**[Open the website](https://skiddywhoppty.github.io/hakan-atelier/)**

![Home page on a desktop and the gallery on a phone](docs/home.jpg)

![Contact page with the order ticket](docs/contact.jpg)

## What's in it

- Home, services, contact, imprint and privacy pages
- Full-screen hero slideshow with autoplay, pause, previous/next, swipe and arrow keys. Slides change like cloth unrolling along a pinked edge.
- Picture gallery with momentum: throw the coat button or the pictures and they roll on. Also works with the keyboard.
- A pinned section where a needle pulls its thread through a loop while you scroll
- German and English, switchable in the header. The choice is remembered.
- Contact form designed as an order ticket: boxes are ticked with cross-stitches and the stub tears off on submit. It validates but doesn't send anything.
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

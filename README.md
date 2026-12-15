# Calm Routines – Website Concept

A responsive, accessible landing page concept for an ADHD-friendly routine app. Built as a practice project for a Website Developer Internship application.

**Live demo:** https://YOUR-USERNAME.github.io/calm-routines-website/

> Independent practice project. Not an official Focus Bear page.

## Features
- Responsive layout (desktop, tablet, mobile) with an accessible mobile menu
- Interactive morning routine checklist with a live progress bar
- Light/dark mode toggle that respects system settings
- Weekly progress chart built with HTML and CSS only
- FAQ using native `<details>` elements
- Respects `prefers-reduced-motion`

## Accessibility
- Skip-to-content link and visible keyboard focus
- Semantic landmarks (`header`, `nav`, `main`, `footer`)
- ARIA labels, `aria-expanded` menu state and `aria-live` feedback
- 44px minimum touch targets and a text alternative for the chart

## Performance
- No frameworks, no images and no external requests
- Separate CSS and a deferred JS file
- Scroll animations use `IntersectionObserver`

## Tech
HTML5, CSS3 (custom properties, Grid, Flexbox), vanilla JavaScript.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Project structure
```
index.html
css/styles.css
js/main.js
```

## Next steps
- Rebuild the hero and routine sections in Webflow
- Add a contact form with validation
- Run Lighthouse audits and document the scores

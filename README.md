# Tupitheta Tutoring Group

> Premium 1-on-1 and Online Tutoring for A-Level Mathematics, Computer Science & SAT

## Overview

Tupitheta is an exclusive tutoring company delivering elite-level academic support. This repository contains the source code for the [tupitheta.tutoringgroup](https://tupitheta.github.io/tupitheta.tutoringgroup/) website, deployed via GitHub Pages.

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Structure   | Semantic HTML5                      |
| Styling     | Vanilla CSS (Custom Properties)     |
| Animation   | GSAP 3 + ScrollTrigger              |
| Typography  | Sora (headings) + Plus Jakarta Sans |
| Hosting     | GitHub Pages                        |

## Color Palette

| Name     | Hex       | Usage                          |
|----------|-----------|--------------------------------|
| Xanthous | `#f7b538` | Accents, CTAs, stat highlights |
| Burgundy | `#780116` | Primary backgrounds, headings  |
| Charcoal | `#1a1a1a` | Dark sections, footer          |
| Cream    | `#faf7f0` | Light text backgrounds         |

## Project Structure

```
tupitheta.tutoringgroup/
├── index.html              # Main landing page
├── css/
│   └── style.css           # Design system & all styles
├── js/
│   └── main.js             # GSAP animations & interactions
├── README.md               # This file
└── DEVELOPMENTCHECKLIST.md  # Feature tracking
```

## Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/tupitheta/tupitheta.tutoringgroup.git
   ```
2. Open `index.html` directly in a browser, or serve locally:
   ```bash
   npx serve .
   ```
3. Edit content directly in `index.html`. Styles live in `css/style.css` and animations in `js/main.js`.

## Deployment (GitHub Pages)

1. Push all changes to the `main` branch.
2. Go to **Settings → Pages** in the GitHub repository.
3. Set **Source** to `Deploy from a branch` → `main` → `/ (root)`.
4. The site will be live at `https://<username>.github.io/tupitheta.tutoringgroup/`.

## Editing Content

- **Stats / Numbers**: Search for `data-target` attributes in `index.html` to update the animated counters.
- **WhatsApp Link**: Update the `href` on the WhatsApp button with your phone number.
- **Instagram Link**: Update the `href` on the Instagram icon.
- **Google Form Link**: Update the `href` on the enrollment CTA.

## License

© 2026 Tupitheta. All rights reserved.

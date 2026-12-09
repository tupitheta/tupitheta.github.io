# Tupitheta Tutoring Group: website

> Concepts explained clearer. 1-on-1 tutoring for AS & A Level Mathematics, Computer Science and SAT.

Live at **https://tupitheta.github.io**, deployed by GitHub Pages from the `main` branch.

## Pages

| File | Page |
|------|------|
| `index.html` | Home |
| `courses.html` | Courses: method, overview table, course cards, how to register, FAQ |
| `about.html` | About |
| `contact.html` | Contact channels + FAQ |

## Editing content

The pages are plain static HTML, generated from **`tools/build.js`** so that the nav, footer and FAQ stay identical on every page.

1. Edit the text in `tools/build.js`. Course cards live in the `courses` array, FAQs in `faqs`, and links (WhatsApp, form, email, Instagram) at the top.
2. Run `node tools/build.js`.
3. Commit and push. GitHub Pages updates within a minute or two.

For a quick one-off text fix you can edit the `.html` file directly, but the next build will overwrite it.

## Brand (from @tupitheta on Instagram)

| Name | Hex | Use |
|------|-----|-----|
| Ink | `#181818` | Text, dark bands |
| Cream | `#f3eee2` | Graph-paper background |
| Paper | `#faf7ef` | Cards |
| Gold | `#d99a24` | Accents, buttons, title blocks |
| Magenta | `#e8105a` | The neon π mark (use sparingly) |

Fonts: Oswald (headings), Plus Jakarta Sans (body), JetBrains Mono (labels).

## Files

```
css/site.css      styles
js/site.js        mobile menu, scroll reveal
assets/favicon.svg
preview.png       social-share image (1200×630)
tools/build.js    page generator
```

© The Tupitheta Tutoring Group

# Gaurav Bhattrai — Personal Portfolio

A small, dependency-free portfolio built with plain HTML, CSS and JavaScript.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All page content and structure |
| `style.css` | Theme, layout, animations |
| `script.js` | Mobile menu, theme toggle, scroll effects |
| `favicon.svg` | Browser tab icon |

## Run it

Just open `index.html` in a browser. No build step or install needed.

For a local server (optional):

```bash
# Python 3
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Things to personalize

1. **Email** — `index.html` contains `gaurav@example.com` in two places inside the Contact section (search for `TODO`). Replace both with your real email.
2. **Links** — add GitHub, LinkedIn, Instagram or Dribbble links in the contact area if you want them.
3. **Work / projects** — if you want a portfolio grid later, duplicate an `.interest-card` block and add image thumbnails.
4. **Photo** — the hero uses a monogram "GB" card. To use a photo, swap the `.profile-monogram` element for an `<img>` inside `.profile-inner`.

## Editing tips

- Colors live in `:root` at the top of `style.css` (dark theme) and under `[data-theme="light"]`.
- Content sections are labelled with comments in `index.html` (`Hero`, `About`, `Education`, `Interests`, `First semester`, `Contact`).
- The site respects `prefers-reduced-motion` and includes keyboard focus styles.

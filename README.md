# Gaurav Bhattarai — Personal Portfolio

A small, dependency-free personal portfolio built with plain HTML, CSS, and JavaScript.

## Run it

Open `index.html` in a browser. No build step or install is needed.

For a local server (optional):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page content and structure |
| `style.css` | Theme, layout, and responsive styles |
| `script.js` | Theme toggle, mobile menu, scroll effects |
| `favicon.svg` | Browser tab icon |

## Personalize

- **Email** — update `bhattaraigaurav342@gmail.com` in the Contact section of `index.html`.
- **Copy** — edit section text directly in `index.html` (Hero, About, Education, Interests, First semester, Contact).
- **Colors & type** — adjust tokens at the top of `style.css` under `:root` (light theme) and `[data-theme="dark"]`.
- **Links** — add social/profile links in the Contact or Footer area if you want them.

## Notes

- Light theme by default, with a dark-mode toggle (saved in `localStorage`).
- Responsive, keyboard-friendly, and respects `prefers-reduced-motion`.

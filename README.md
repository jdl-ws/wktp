# WOTKNOT — Quarterly Magazine (static prototype)

A dark editorial magazine site. Static HTML/CSS/JS, no build step — open `index.html` or serve the folder.

> **Status: pre-production design prototype for stakeholder review.** Forms are client-side only (no real submission). Content is placeholder.

## Pages
| File | Purpose |
| --- | --- |
| `index.html` | Landing — hero, featured artists, the four pillars, subscribe |
| `archive.html` | Dynamic post listing (demoed as the **Music** category) |
| `post.html` | Single editorial article template |
| `about.html` | About the magazine |
| `contact.html` | Contact (form + desks) |
| `page.html` | Reusable long-form template (Privacy / Terms / DMCA) |
| `404.html` | Not-found page |

Shared chrome (header, menu, footer, tokens) lives in `assets/css/site.css` + `assets/js/site.js`.
All imagery is self-hosted under `assets/img/`.

## Global navigation
`Home · Magazine (→ archive) · About · Contact · Subscribe` — identical on every page.

## Run locally
```bash
cd wotknot
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy (GitHub Pages)
Push to a repo, enable **Settings → Pages → Deploy from branch → main / root**.
`.nojekyll` is included so the `assets/` folder is served as-is. `404.html` is used automatically.

## Known follow-ups (pre-development)
- Wire forms (subscribe + contact) to a real service.
- De-duplicate the home page's embedded header/footer onto the shared `site.css` / `site.js`.
- Replace placeholder copy and per-post pages with real CMS content.

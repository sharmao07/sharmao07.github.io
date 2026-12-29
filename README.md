# Portfolio

A personal portfolio site in a blueprint / engineering-notebook style: a centered frame column with hairline rules, diagonal hatch dividers, an isometric cursor-following logo, a light/dark theme toggle, and a ⌘K command palette.

No build step, no dependencies. Plain HTML, CSS and JavaScript — open `index.html` or serve the folder with any static server.

**Live:** https://sharmao07.github.io/portfolio/

## Files

```
index.html                 Home page (hero, about, services, tools, blog, projects, experience, education, contact)
blog.html                  Journal index (featured post, category filter, search, list)
post.html                  Single post page — reads ?slug=... from posts.js
assets/css/styles.css      All styling, including light/dark theme tokens
assets/js/posts.js         Blog posts (title, description, category, date, cover, body HTML)
assets/js/main.js          Theme toggle, live clock, hero tilt + click sound, command palette,
                           show-more lists, experience collapse, contact form, GitHub stars
assets/js/blog.js          Renders home blog cards, journal index, and single posts
assets/img/                Avatar, favicon, skyline, covers, project art, tool logos (all SVG)
```

## Local preview

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` directly in a browser also works.

## What is already personalised

- Name: **Sharma**, initials **S** (header, footer, favicon, hero artwork, page titles)
- GitHub: **@sharmao07** — header stars badge (repo `sharmao07/portfolio`), hero button, project links, footer, command palette
- Blog posts and all artwork are original placeholder content written for this template

## Still to fill in

Search `index.html` for these values and replace them with your own:

| Placeholder | Where |
|---|---|
| `hello@yourdomain.com` | info panel, contact form (`data-contact-email`), "or email me" link |
| `Your City, Country` | info panel location row + Google Maps link |
| `Your University`, `2016 — 2020` | Education section |
| Services text, "Proof" links and metrics | Services section |
| Projects (`Ledger`, `Support Copilot`, `Atlas`, `Relay`, `Pulse`) | Projects section — titles, descriptions, bullets, tags, `href` |
| Experience (`Acme Labs`, `Northwind`, `Studio Kite`, `Brightline`, `Freelance`) | Experience section |
| `Full Stack & AI Developer` | hero subtitle, info panel, page titles (change if you prefer another title) |

## Editing

- **Blog posts** — edit the `window.POSTS` array in `assets/js/posts.js`. Each post needs `slug`, `title`, `description`, `category`, `date` (`YYYY-MM-DD`), `readTime`, `cover`, `tags`, and a `body` HTML string. Set `featured: true` on the post you want in the journal's featured slot.
- **Images** — swap the SVGs in `assets/img/` (covers are 1200×675, project art 1200×675). PNG/JPG/WebP work too; just update the paths.
- **Theme colors / fonts** — change the CSS custom properties at the top of `assets/css/styles.css` (`:root` for light, `.dark` for dark). Fonts load from Google Fonts via the `@import` line.
- **Extra cards** — the "Show more" buttons reveal elements with the `extra is-hidden` classes (two extra projects, two extra roles).

## Notes

- **GitHub stars** in the header fetch live from `https://api.github.com/repos/sharmao07/portfolio`, driven by `data-repo="sharmao07/portfolio"` on the `[data-github-stars]` element. Change that attribute if you rename the repo.
- **Contact form** is static: it validates on the client and opens the visitor's mail client with a prefilled message to the address in `data-contact-email`. Point it at a form service (Formspree, Basin, your own endpoint) to collect submissions server-side.
- **Hero artwork** is generated from the initial `S` (isometric slab letter, inline SVG in `index.html`). Clicking it plays a soft Web Audio blip; it tilts toward the pointer on desktop.
- **Accessibility**: skip link, landmarks, labelled controls, visible focus styles, keyboard-operable command palette, reduced-motion respected, and content never depends on JavaScript to be visible.

## Deploy

Hosted with GitHub Pages from the `main` branch root:

**https://sharmao07.github.io/portfolio/**

Any push to `main` redeploys automatically. The folder is fully static and uses relative paths, so it also works on Netlify, Vercel, Cloudflare Pages, or from a custom domain.

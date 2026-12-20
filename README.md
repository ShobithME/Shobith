# Shobith — portfolio

A personal portfolio for Shobith.

## Run locally

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm start
```

## Editing content

Public copy and project links live in version-controlled files. Edit these, then commit the change:

- `content/site.ts` — name, hero, About, current role and overview, GitHub, Instagram, LinkedIn, and portfolio projects
- `content/quotes.ts` — rotating positive philosophical quotes and authors
- `public/media/github-avatar.png` — GitHub avatar

About social links are GitHub (`https://github.com/ShobithME`), Instagram (`@shobith_lark`), and LinkedIn.

## Writing

The Writing section loads posts from the diario duet Substack feed at `https://diarioduet.substack.com/feed`. The site server fetches that feed when `/api/writing` is requested and keeps the result for 5 minutes, so a new post appears without editing the site code. If the feed cannot be reached, the page shows a link to `https://substack.com/@diarioduet`.

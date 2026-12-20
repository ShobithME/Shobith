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

- `content/site.ts` — name, hero, About, current role and overview, GitHub, Instagram, LinkedIn, portfolio projects, and the Chai Shop game
- `content/quotes.ts` — rotating positive philosophical quotes and authors
- `public/media/github-avatar.png` — GitHub avatar

About social links are GitHub (`https://github.com/ShobithME`), Instagram (`@shobith_lark`), and LinkedIn.

## Writing

The Writing section loads posts from the diario duet Substack feed at `https://diarioduet.substack.com/feed`. `/api/writing` fetches that feed and keeps the result for 5 minutes, so a new post appears without editing the site code. Publication links go to `https://diarioduet.substack.com`. If the feed cannot be reached, the page shows a link to that publication.

## Game

The Game tab sits after Projects and before Writing. It introduces Chai Shop, embeds `https://chai-shop-aura.vercel.app` so visitors can play in the portfolio, and includes a Play Chai Shop link that opens the game in a new tab.

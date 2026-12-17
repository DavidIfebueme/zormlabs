# zormlabs

source for [zormlabs.xyz](https://zormlabs.xyz). software, education, and experiments. right now, most of our work lives on zcash.

## stack

- next.js 16 app router, react 19, typescript
- plain css with custom properties for the light and dark themes
- local markdown posts parsed at build time with gray-matter and marked
- fonts self-hosted through `next/font`

## routes

- `/` landing page with the work index, project clippings, latest posts and the recess doodle
- `/blog` full blog index
- `/blog/[slug]` full post page, statically generated from `content/blog/<slug>.md`
- `/blog/rss.xml` rss feed
- `/sitemap.xml` and `/robots.txt`

## run locally

requires node 20.9 or newer.

```sh
npm install
npm run dev
```

open http://localhost:3000.

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

## blog posts

add a markdown file to `content/blog/<slug>.md`. the filename becomes the route, so use lowercase kebab-case.

```md
---
title: a post title
description: one sentence for the index and meta tags.
date: 2026-12-17
tags: zcash, notes
---

post body in markdown.
```

`title` and `description` are required. `date` must use `yyyy-mm-dd`. `tags` can be a comma-separated string or a YAML list. reading time is calculated from the body. posts are sorted newest first.

## theme

light and dark tokens live at the top of `app/globals.css`. `lib/theme.ts` holds the inline script that sets `data-theme` before first paint from `localStorage` or the system preference. `components/ThemeToggle.tsx` saves the choice, updates `theme-color`, and uses the View Transitions API for a circular reveal from the toggle button. browsers without View Transitions get a css color fade. `prefers-reduced-motion` skips both.

## motion

`components/ScrollEffects.tsx` reveals blocks and blog post sections as they enter the viewport. `components/ScrollFadeText.tsx` brightens paragraphs word by word as they scroll into view. both skip motion under `prefers-reduced-motion`, and content stays visible without javascript. the mobile header menu lives in `components/SiteNav.tsx` and opens a panel with work, projects, blog, github and email.

## design

`design/` holds the approved notebook prototype, earlier design directions, and screenshots. the production site lives in `app/`.

## deploy

the site deploys on vercel from this repository. the production domain is `zormlabs.xyz`. `NEXT_PUBLIC_SITE_URL` overrides the site url used in metadata, the sitemap and the rss feed.

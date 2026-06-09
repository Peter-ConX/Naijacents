# NaijaCents

Explaining money moves for the Lagos generation.

A minimal personal finance site built with Next.js 14 (App Router), Tailwind CSS, and MDX content.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `app/` — routes and pages
- `components/` — reusable UI components
- `content/posts/` — MDX blog posts with frontmatter
- `lib/` — post parsing, reading time, ticker data
- `public/` — static assets

## Adding a post

Create a new `.mdx` file in `content/posts/` with frontmatter:

```mdx
---
title: "Your title"
date: "2026-06-09"
excerpt: "One-line summary"
slug: your-slug
tags: ["tag-one", "tag-two"]
---

Your content here.
```

## Deploy on Vercel

Push to GitHub and import the repo in Vercel. No extra config required.

## License

Private — © 2026 NaijaCents.

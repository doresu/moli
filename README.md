# Moli (茉莉)

**Moli** is a minimalist editorial blog theme built for **Astro 7** and **Tailwind CSS v4**. Designed for writers, essayists, and personal journals, Moli pairs warm paper tones and refined serif headings with an asymmetric Bento article grid and fast static performance.

- **Live Demo**: [https://doresu.github.io/moli/](https://doresu.github.io/moli/)

## Features

- **Astro 7 + Content Layer API** & **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Editorial Split Hero & Asymmetric Bento Grid**: Featured 2-column lead post + responsive 2-column grid + horizontal category bar
- **Customizable OKLCH Accent**: Default Jasmine Sage (`hue: 158`) with live theme-color slider and Light / Dark / System mode
- **Focused Reading Experience**: Centered `max-w-3xl` prose layout, floating TOC on wide screens, Expressive Code blocks, GitHub-style admonitions, conditional KaTeX math, and lazy Fancybox lightbox
- **Built-in Discovery**: Archive timeline, Series collections, Friends page, client-side Search, RSS feed, Sitemap, and Pagefind indexing
- **Performance First**: Responsive WebP image optimization, zero external icon CDN requests, and smooth Swup page transitions

## Quick Start

```bash
git clone https://github.com/doresu/moli.git
cd moli
pnpm install
pnpm dev
```

Build for production:

```bash
pnpm build
```

## Project Structure

```text
├── public/                 # Static files (favicon)
├── src/
│   ├── assets/images/      # Optimized local images (hero, avatar)
│   ├── components/         # Navbar, MoliHero, PostCard, Search, etc.
│   ├── config.ts           # Main site, navbar, profile, and theme config
│   ├── config/friends.json # Friends page entries
│   ├── content/posts/      # Markdown & MDX blog posts
│   ├── content/spec/       # Special pages (about.md)
│   ├── content.config.ts   # Astro Content Layer collection schemas
│   ├── layouts/            # Base Layout and MainGridLayout
│   ├── pages/              # Routes (index, posts, archive, series, about, friends, rss)
│   └── styles/             # Tailwind v4 CSS & OKLCH variables
├── astro.config.mjs        # Astro 7, Tailwind v4, Swup, Markdown & Expressive Code config
└── .github/workflows/      # GitHub Pages deployment workflow
```

## Customization

1. **Site & Theme Settings**: Edit `src/config.ts` to update `title`, `subtitle`, default OKLCH `hue`, hero artwork, navigation links, and author profile.
2. **Deployment URL & Base Path**: Update `site` and `base` in `astro.config.mjs` (set `base: "/"` if deploying to a root domain, or `base: "/your-repo"` for GitHub Pages project sites).
3. **Writing Posts**: Add `.md` or `.mdx` files under `src/content/posts/` or run `pnpm new-post <slug>`.

## License

MIT

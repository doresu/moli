---
title: Welcome to Moli — A Minimalist Editorial Astro 7 Theme
published: 2026-12-01
description: Meet Moli, a calm editorial blog theme built on Astro 7 and Tailwind CSS v4 with an asymmetric Bento grid, live OKLCH color customization, and fast static builds.
tags: [Astro, Moli, Guide]
category: Guide
series: Getting Started
pinned: true
draft: false
---

Welcome to **Moli**, a minimalist editorial blog theme built for **Astro 7** and **Tailwind CSS v4**.

Moli pairs warm paper tones and refined serif headings with a clean, asymmetric Bento grid so your writing takes center stage on both desktop and mobile devices.

## What Makes Moli Different

- **Editorial Split Hero**: Introduce your publication alongside a framed visual showcase, complete with compact post, category, and tag counters.
- **Asymmetric Bento Grid**: Your newest or pinned post automatically spans two columns as a featured lead story, while remaining posts flow into a balanced two-column grid.
- **Live OKLCH Color System**: Visitors can switch between Light, Dark, and System modes or tune the accent hue directly from the top header.
- **Focused Reading Width**: Article pages use a centered `max-w-3xl` prose layout with a floating table of contents on wide screens.

## Quick Configuration

Open `src/config.ts` to customize your site title, default OKLCH `hue`, navigation items, author profile, and featured hero image.

```ts
export const siteConfig = {
  title: "Moli",
  subtitle: "A Minimalist Editorial Astro 7 Theme",
  themeColor: {
    hue: 158,
    fixed: false,
    forceDarkMode: false,
  },
};
```

Explore the other sample posts in this series to see Expressive Code blocks, admonitions, and conditional KaTeX math in action.

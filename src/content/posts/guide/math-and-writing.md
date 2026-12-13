---
title: Conditional KaTeX Math & Performance Notes
published: 2026-11-20
description: How Moli keeps pages lightweight by loading KaTeX stylesheets and Fancybox lightbox assets only when an article actually uses them.
tags: [KaTeX, Performance, Writing]
category: Features
series: Getting Started
draft: false
---

Performance is a core part of the reading experience. Rather than shipping heavy global bundles to every route, Moli splits optional assets automatically.

## Conditional Math Rendering

Pages without mathematical expressions never download KaTeX CSS. On articles that include LaTeX formulas, Moli automatically injects the stylesheet and renders crisp inline math like $E = mc^2$ as well as display equations:

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$

## Responsive WebP Images

Local hero images and post covers are processed through `astro:assets` into responsive WebP variants (`srcset`), ensuring fast Largest Contentful Paint on mobile connections.

## Full-Text Search & Feeds

Moli generates an RSS feed (`/rss.xml`), an XML sitemap (`/sitemap-index.xml`), and client-side search out of the box—with zero external tracking scripts required.

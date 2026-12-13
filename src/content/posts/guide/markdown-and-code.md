---
title: Markdown, Expressive Code & Admonitions
published: 2026-11-28
description: A quick tour of Moli's Markdown typography, Expressive Code syntax highlighting, line numbers, copy button, and GitHub-style admonitions.
tags: [Markdown, Typography, Expressive Code]
category: Features
series: Getting Started
draft: false
---

Moli ships with a tuned Markdown pipeline powered by `@astrojs/markdown-remark` and **Expressive Code**, giving technical and literary posts equally crisp presentation.

## Syntax Highlighting & Copy Button

Code blocks automatically include language badges, line numbers, and a one-click copy button:

```ts title="src/content.config.ts"
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const collections = {
  posts: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
    schema: z.object({
      title: z.string(),
      published: z.coerce.date(),
    }),
  }),
};
```

## Admonitions

:::note
Use `:::note`, `:::tip`, `:::important`, `:::warning`, and `:::caution` directives to highlight key takeaways inside your articles.
:::

:::tip
Moli automatically calculates word count and estimated reading time for both English and CJK posts at build time.
:::

## Blockquotes

> Good typography is invisible until it is missing — when margins, rhythm, and contrast align, readers stay with the words.

# shaon.me

Personal site. Next.js 16 (App Router, Cache Components), Tailwind CSS v4 + `@tailwindcss/typography`, MDX posts. Design replicates [delba.dev](https://delba.dev) using the same Tailwind classes and prose overrides.

```sh
pnpm install
pnpm dev     # http://localhost:3000
pnpm build
```

## Layout

```
src/app/layout.tsx                  Fonts (Fraunces, Geist Mono), body, footer
src/app/page.tsx                    Home: intro, "Let's talk", Work, Projects, Writing (five newest posts)
src/app/blog/page.tsx               Blog index
src/app/blog/[slug]/page.tsx        Post page
src/app/globals.css                 Tailwind + delba.dev prose overrides + sparkle keyframes + highlighter
src/app/icon.png                    Favicon
src/app/robots.ts                   robots.txt
src/app/sitemap.ts                  sitemap.xml (home, blog, every post)
src/components/about.tsx            "About me" column (avatar, bio, socials)
src/components/breadcrumbs.tsx      "Home / Blog" trail on blog pages
src/components/hire-button.tsx      "Let's talk" button (links to LinkedIn) with hover sparkles
src/components/intro.tsx            "I'm always happy to talk about …" with highlighted focus areas
src/components/page-layout.tsx      Two-column page shell: content + "About me"
src/components/post-list.tsx        Post titles and descriptions, linked
src/components/section-heading.tsx  Self-linking h2
src/content/posts/*.mdx             Posts
src/content/posts/index.ts          Published post slugs
src/lib/posts.ts                    Loads post modules and metadata, newest first
src/lib/site.ts                     Name, URL, contact link, focus areas, social links
src/mdx-components.tsx              Global MDX components (required by @next/mdx)
src/proxy.ts                        404s unknown /blog/<slug> requests
public/images/avatar.svg            Avatar
```

## Placeholders

Every placeholder is marked with `TODO` and/or `[bracketed]` text:

```sh
rg -n 'TODO|\[placeholder\]|\[Placeholder\]|example.com' src public
```

## Adding a post

1. Create `src/content/posts/<slug>.mdx` starting with:

   ```mdx
   export const metadata = {
     title: "Post title",
     description: "One-line subtitle.",
     date: "2026-10-10",
   };
   ```

2. Add `<slug>` to `src/content/posts/index.ts`.

The blog index and sitemap pick it up from there.

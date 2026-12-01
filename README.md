# Mubin Kader — Portfolio

Personal engineering portfolio. Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, Lucide icons. Fonts are self-hosted (Bricolage Grotesque + Instrument Sans via Fontsource), so builds need no network access to Google Fonts.

## Editing content

All personal details and copy live in `src/content/` — you shouldn't need to touch components to update the site.

| File | What's in it |
| --- | --- |
| `src/content/site.ts` | Name, hero copy, SEO, email, LinkedIn, GitHub, résumé, navigation |
| `src/content/projects.ts` | Project cards and full case studies (`/work/[slug]`) |
| `src/content/home.ts` | Credibility strip, services, engagement models, delivery steps, tech stack, contact CTA |
| `src/content/pages.ts` | Engineering principles, About bio & experience, Writing articles |

Conventions:

- Text in `[square brackets]` is placeholder copy. It renders muted and italic so it's easy to spot.
- Links with `placeholder: true` render as non-clickable text until you add the real URL.
- Case studies show `targets` (design goals), not measured results. Swap in real numbers once each system is live.
- To add a project: copy an entry in `projects.ts` with a new `slug`. Its page appears at `/work/<slug>` automatically.

### To fill in before launch

- [ ] `site.contact.email`
- [ ] `site.socials.linkedin.href` (and remove `placeholder: true`)
- [ ] Add `public/resume.pdf`, set `site.socials.resume.href` to `/resume.pdf`
- [ ] Set `NEXT_PUBLIC_SITE_URL` in Vercel (used for canonical URLs, sitemap, Open Graph)
- [ ] Review each project in `projects.ts` against what you actually build
- [ ] Case-study details, About bio and experience

## Structure

```
src/
  app/                 routes: /, /work, /work/[slug], /engineering, /writing, /about, /contact
                       plus sitemap.ts, robots.ts, icon.svg, not-found.tsx
  components/
    layout/            Navbar, Footer, MotionProvider (respects reduced motion)
    ui/                Container, Button, Tag, Section, PageHeader
    home/              Hero, PathToProduction, CredibilityStrip, FeaturedProjects,
                       Services, EngineeringApproach, Engagements, TechStack, ContactCTA
    work/              ProjectCard
  content/             all editable content (see above)
  lib/                 small helpers
```

Design tokens (colours, fonts) are defined once in `src/app/globals.css` under `@theme`.

## Commands

```bash
npm run dev     # local dev server
npm run lint    # ESLint
npx tsc --noEmit
npm run build   # production build
```

## Deploying

Import the repository in Vercel. It detects Next.js automatically and needs no extra configuration.

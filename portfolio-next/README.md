# Shajidul Islam — Portfolio (Next.js)

Stack: Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + GSAP + Lenis smooth scroll + Canvas-based aurora/particle background.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Structure

- `app/` — root layout, global styles, and the single page (`page.tsx`)
- `components/` — one component per section (Hero, About, Skills, Experience, Projects, Services, Goals, Achievements, Testimonials, Blog, Contact, Footer) plus shared UI (`Nav`, `CustomCursor`, `AuroraBackground`, `SmoothScroll`, `Reveal`, `SectionHead`)
- `lib/data.ts` — all editable content (skills, projects, testimonials, blog posts, etc.) in one place

## Things to personalize

- Swap the "SI" initials portrait in `components/Hero.tsx` for a real photo (drop it in `public/` and replace the placeholder div with an `<Image />`).
- Add a real résumé PDF to `public/` and point the "Download Résumé" button at it.
- Replace placeholder GitHub/demo links in `lib/data.ts` → `projects`.
- Testimonials and blog post teasers are placeholder copy — swap in real ones as they become available.

## Deploying

Works out of the box on Vercel: push to a GitHub repo and import it at vercel.com/new, or run `npx vercel`.

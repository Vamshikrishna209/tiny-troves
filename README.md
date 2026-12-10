# Tiny Troves Preschool — website

A rebuild of [tinytrovespreschool.in](https://tinytrovespreschool.in/) as a single
scroll-driven page: **curiosity → play → explore → learn → grow → belong.**

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static prerender
```

---

## ⚠️ Verify before launch

Everything below was transcribed from the existing live site. **Confirm each item
with the school before this goes to production.** All of it lives in one file,
`lib/content.ts`.

| Item | Current value | Check |
|---|---|---|
| Phone | +91 89714 98214 · +91 91088 76006 | Both still in use? |
| Email | tinytrovespreschool@gmail.com | Still monitored? |
| Address | Sai Prashant Enclave, #298 Palm Grove Apartment, Naganayakanahalli, Marasur Post, Anekal – 562106 | Exact and current? |
| Hours | Mon–Sat 8:30 am–5:00 pm, Sun closed | Still accurate? |
| Daily schedule | Preschool 9:00 am–2:00 pm; Day Care 1:00–5:00 pm | Matches change request #4 |
| Free trial session | Advertised in FAQ + admissions | **Still offered?** |
| Open-door policy | Advertised in admissions + invitation | Still true? |
| Class sizes | Described as "small", exact numbers deliberately not stated | Publish real ratios if you want |
| WhatsApp | 91 9108876006 (the visit form opens a chat here) | Right number? |

---

## Content provenance

**Kept from the live site:** programme names and age bands, session timings,
address, phone numbers, email, social links.

**Removed** — the previous site had inherited another school's template:

- `"Busy Bees"` in the FAQ section
- `"Preparing children for Tiny Troves through structured play"` — a find-and-replace
  artefact; it originally named a different school
- `"Learn Play: A lifetime of ChildCare start with us!"` and similar headings
- Generic repeated FAQ answers

Every word of body copy is newly written. `lib/content.ts` is the single source of
truth, so a content audit means reading one file.

**No testimonials.** None could be verified, and inventing them would undermine the
one thing this page is trying to earn. The testimonial slot is an invitation to
visit instead (`components/sections/Invitation.tsx`). Add a real testimonial
section when you have quotes with permission to publish.

---

## Photography

The gallery currently renders **designed illustrated tiles** — not stock photos —
wherever a real photograph is missing. This is deliberate: on-brand placeholders
beat generic stock imagery, and the page looks finished either way.

To use the school's real photographs:

```bash
npm run fetch:photos     # pulls existing gallery images into public/gallery/_source
```

Then pick the good ones, convert to `.webp`, drop them in `public/gallery/`, and
point the `src` values in `lib/gallery.ts` at them. `next/image` handles
responsive sizes, AVIF/WebP negotiation and lazy-loading from there.

Files referenced but not yet supplied:
`play-01/02`, `learning-01/02`, `art-01/02`, `outdoor-01/02`, `little-01`,
`celebration-01`, `moment-01..06`, `facility-{learning,creative,outdoor,meals,care}`.

---

## How it's built

**Almost no animation library.** Below the hero, all motion is CSS keyframes plus
a handful of small hooks, and the page prerenders to static HTML. The hero is the
one exception: it uses [Motion](https://motion.dev) (`motion/react`, loaded through
`LazyMotion` so only the lean `domAnimation` feature set ships) for springs,
gestures and the pieces that appear and leave.

### The hero plays back

The opening picture is a toy box. Nine things in it respond when poked, and a
small hunt under the headline keeps count ("3 of 9 found").

| Toy | What it does |
|---|---|
| Sun | Asleep until poked, then opens its eyes and puts its rays out |
| Clouds | Rain for a moment; the first shower draws a rainbow over the school |
| School door | Opens, and a child comes to see who it is |
| Swing | A real pendulum: each poke is a push, and it settles on its own |
| Big tree | Shakes and drops leaves |
| Reader | Letters, then numbers, float up out of her book |
| Blocks | The tower falls over and restacks itself |
| Ball | Drag and throw it; it bounces off the ground and the edges of the picture |
| Children | Hop when poked |

- `components/hero/troves.ts` — the list of toys, their notes, and the context
  that reports a find.
- `components/hero/toys.tsx` — one component per toy.
- `components/hero/kids.tsx` — the children: one shared head, a body per pose.
- `components/hero/TroveHunt.tsx` — the dots, the count and the line of feedback.
- `components/hero/Butterfly.tsx` — the butterfly that trails the pointer.

The picture is cropped differently on every screen, so `HeroScene` measures which
toys are actually visible and the hunt only counts those (nine on a laptop, five
on a phone). Every toy is a keyboard-focusable button; the ball takes Enter as a
kick. On phones the picture is a band along the bottom of the hero rather than a
full-bleed crop, so the whole school fits.

- `lib/hooks.ts` — `useSectionProgress` (0→1 through a tall section, drives every
  scroll-told story), `usePointerParallax` / `useScrollParallax` (write `--px`/`--py`
  as CSS variables rather than React state, so the hero never re-renders),
  `useAmbient` (pauses off-screen animation), `useInView`.
- `lib/color.ts` — hex interpolation for the skies in *A Day* and the final
  day→night scene.
- `lib/navSurface.ts` — lets the night scene and footer tell the nav to invert.
- `app/globals.css` — palette, type scale, paper texture, all keyframes.

### One design language

Every section draws from the same small kit, so the page reads as one picture
book rather than fifteen separate designs:

- `components/ui/Eyebrow.tsx` — the white label pill with a coloured dot that
  sits above each heading.
- Heading accents are italic and coloured, as in the hero.
- `components/art/Scenery.tsx` — trees, hedges, flowers, clouds and the
  schoolhouse. The closing scene recolours the same schoolhouse for night.
- `components/hero/kids.tsx` — the children and the kneeling teacher: one
  shared head, a body per pose.
- `components/ui/Photo.tsx` — where a photograph is missing, the fallback is a
  small scene built from the pieces above (painting, friends, story, exploring,
  play, a stage, lunch). Pass `scene` to choose one.

### Two SVG gotchas worth knowing

1. **A CSS transform replaces an SVG `transform` attribute — it does not compose
   with it.** Any element positioned with `transform="translate(...)"` that also
   carries a transform animation will snap to the canvas origin and vanish.
   Position on an outer `<g>`, animate on an inner one.
2. **`transform-origin` on SVG elements defaults to the viewBox origin, not the
   element's centre.** `scale()` animations must either sit on a group whose local
   origin is the element's centre, or set `transform-box: fill-box`.

### Accessibility & performance

- `prefers-reduced-motion` disables every animation (verified: 0 running).
- One `<h1>`, no skipped heading levels, all controls named, all images have alt text.
- No horizontal scroll at 375 px; smallest rendered text is 11.5 px (UI labels only).
- Off-screen ambient animation is paused via IntersectionObserver.

---

## SEO, social previews & favicons

One config file, `lib/site.ts`, holds the public URL, title, descriptions,
keywords and the social image. Everything else reads from it:

| Output | Source |
|---|---|
| `<title>`, description, canonical, robots, Open Graph, X card, icons, manifest link | `metadata` in `app/layout.tsx` (Next.js Metadata API, prerendered into the HTML) |
| `/sitemap.xml` | `app/sitemap.ts` |
| `/robots.txt` | `app/robots.ts` |
| JSON-LD (`Preschool` + `WebSite` + `WebPage` graph) | `lib/structured-data.ts` |
| `/site.webmanifest` | `public/site.webmanifest` |

**Structured data only uses facts already shown on the page** (footer address,
phones, email, hours, social links). No ratings, reviews or accreditation.

**Preview deployments are never indexed.** On Vercel, anything other than the
production deployment gets `noindex` and a disallow-all robots.txt.

### Brand assets

Favicons, app icons and the 1200 × 630 social card (`public/og-image.png`) are
generated from vector sources in `scripts/brand/`. The mark is redrawn from the
logo's badge: the blue night-sky disc, the child looking up, the gold star.

```bash
npm run generate:brand   # rewrites the files below in /public
```

`favicon.svg`, `favicon.ico` (16/32/48), `favicon-{16,32,48}x….png`,
`apple-touch-icon.png` (180), `android-chrome-{192,512}x….png`,
`android-chrome-maskable-512x512.png`, `og-image.png`. The social card's text
uses Arial Rounded MT Bold, which ships with macOS.

---

## Deploying

Fully static — `npm run build` then deploy to Vercel, Netlify, or any Node host.

### Connecting the custom domain

1. Add the domain in Vercel → Project → Settings → Domains.
2. Set `NEXT_PUBLIC_SITE_URL` (Production) to the new origin, e.g.
   `https://www.your-domain.com`. See `.env.example`.
3. Redeploy. Canonical URLs, Open Graph, the sitemap, robots.txt and structured
   data all switch over. Unset, it falls back to `https://tiny-troves.vercel.app`.
4. Make the old `*.vercel.app` URL redirect to the new domain (Vercel does this
   when you set the custom domain as primary), then submit
   `/sitemap.xml` in Google Search Console.

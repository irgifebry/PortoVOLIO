# AGENTS.md

Single-page personal portfolio (Irgi Febryansyah). Next.js 16 App Router + React 19,
Tailwind v4, Hanken Grotesk (body) + Instrument Serif (display), ISR 1h. Deployed on Vercel.

## Design direction

Editorial graphic-design poster, matched to `reference/*.jpg`: deep green `#243227`,
paper cream `#f2ece0`, orange `#e08a2c`, acid lime `#d4ff3a`, ink `#1c211c`.
Anton condensed uppercase with tight leading is the primary display face; Hanken
is the body; Caveat is the handwritten annotation face. Instrument Serif survives
only as a quiet contrast in a few supporting places. The user specifically asked
for ref-3's type, so keep headlines heavy, uppercase and tightly set, and keep the
hand-drawn circles and asterisk marks. User rejected "lebai" copy: handwritten
notes must stay short, plain and few (currently "same pair of hands" and
"replies within a business day") — no emoji, arrows or slogans. Three refs in
play: ref-1 green/cream structure, ref-2 amber duotone, polaroid tape and
starbursts (plus the eye line-art, dashed orbits and rough SVG-text echo from
ref-2), ref-3 pink/sky fields, condensed type, scribbles and vertical labels.
Hairline rules, one consistent 4px radius, no shadows, no gradients, no glass.
Section heads are a two-column grid with one h2 each.

The three design decisions came from `design-taste-frontend` (service / studio /
clay-pine / hanken deal, later re-skinned to the reference palette) and from the
user's own feedback: the chrome "AI" bust was rejected, so the hero uses a real
photo in a self-contained SVG.

## Commands

```bash
npm run dev          # next dev (port 3000)
npm run build        # next build (Turbopack); also runs typecheck
npm start            # serve the production build
npm run lint         # eslint app components lib
npx tsc --noEmit     # typecheck — there is no script for this
```

No tests, no CI, no Prettier config, no `src/`. Path alias `@/*` points at the repo
root, so imports read `@/components/...`, `@/lib/...`.

## Layout

- `app/page.tsx` — the whole page: hero, statement, work, capabilities, index,
  about, numbers, experience, contact. Section components live in the same file.
- `lib/projects.ts` — **all copy/content and `BASE_URL` live here**. Edit content
  here, not in `page.tsx`.
- `components/*` — `Nav`, `PanelVideo`, `Lens`, `Disclosure`. `PinnedPoster`,
  `SmoothScroll` and `PageAnimations` were removed: Lenis/GSAP scroll-jacking
  broke the skip link and the mobile drawer, and the scroll reveals are gone.
- `assets/photos/` — the user's untouched source photos (`IMG_2676`, `IMG_2707`,
  `IMG_2709`, `IMG_2948`). They are raw material, not served directly.
- `public/portraits/*.svg` — four self-contained **collage posters** made from
  those photos. Each embeds its
  raster, so no image request can break and scaling stays crisp. They are not
  plain photo frames: hero = tilted amber duotone with tape and spark, 2707 =
  tilted portrait polaroid, 2948 = circular orange halftone sticker with lime
  starburst, 2676 = lime/green arch cut with tape. `IMG_2707` needed a 90°
  rotation because the HEIF orientation tag was lost during conversion.
- `public/videos/*.mp4` + `public/posters/*.jpg` — six project demos.
- `app/globals.css` — the entire design system (tokens, both typefaces, section,
  hero, card, lens, disclosure, nav and photo classes).
- `app/opengraph-image.tsx` (`runtime = "nodejs"`), `app/sitemap.ts`,
  `app/apple-icon.tsx`.

## Type and colour

- `@theme` maps `--color-*` / `--font-*` / `--text-*` to Tailwind utilities.
- Strings are declared once in `:root`. There is no light theme; `html` is never
  given a `dark` class. Don't reintroduce a second theme without asking.
- Fonts come from `next/font/google` in `app/layout.tsx`: `--f-display` (Hanken),
  `--f-serif` (Instrument Serif). Display type uses the serif; body uses Hanken.
- Five size steps: `--text-display` → `--text-section` → `--text-head` →
  `--text-lead` → `--text-body`. `.section-title` is always first in its section.
- Pick a colour against what surrounds it. Orange on the green hero works; orange
  text on the cream section can disappear at small sizes.

## Motion

- No rAF loop, no Lenis, no GSAP, no scroll-triggered fades. Native smooth anchor
  scrolling only, disabled under `prefers-reduced-motion`.
- The hero enters once: `data-enter` on `<section id="hero">` plus the `m-enter`
  head script in `app/layout.tsx`. That script mutates `<html>` before hydration,
  so `suppressHydrationWarning` on `<html>` is required — removing it causes a
  className hydration mismatch.
- The statement is a CSS scroll-timeline word highlight with a full-ink fallback
  where `animation-timeline: view()` is unsupported.
- `PanelVideo` attaches its source on approach and plays only the panel nearest
  the viewport middle. Never put `autoplay` back on all six.
- The lens toggle is CSS-only: radio inputs + sibling selectors. No state,
  no context, no hydration. Keep it that way.

## House style

No index numbers as decoration, no eyebrow labels, no icon-topped card rows,
no emoji, no shadows at rest. Photos sit in a vector frame with a lime corner
mark; no caption is placed under an image.

## Gotchas

- `eslint.config.mjs` disables `react-hooks/set-state-in-effect` on purpose;
  leave it alone.
- `@microsoft/clarity`, GSAP and Lenis were removed from `package.json`; none
  are imported anywhere. Don't reinstall them for motion work.
- `assets/photos/IMG_2707.HEIC.heif` stores its pixels rotated; regenerate its SVG
  only through the script in the session temp folder (rotation + crop), not by a
  plain `sips` conversion.
- `.hero-echo` must stay `width: 100%; max-width: 100%`. At 110% it pushed the
  page to 400px on a 390px viewport and left a white strip on the right.
- The mobile close control is the same `.nav__toggle` in the header, now z-70 so
  it sits above the drawer and swaps Menu→X in place. Don't add a second close
  button inside the drawer.
- `dev.log` / `start.log` are stale local run logs, not sources of truth.
- The `design-taste-frontend` gate reports structural FAILs about `.wrap`,
  one-screen sections and scroll-linked type. The pages intentionally keep their
  own section heights and one typographic moment; don't "fix" those by hiding
  content from the checker.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

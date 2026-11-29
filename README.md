# Portofolio — Irgi Febryansyah

Portofolio satu halaman: desain UI/UX dan engineering oleh satu orang.
Dibangun dengan Next.js 16 (App Router), React 19, Tailwind v4, dan di-deploy di Vercel.

## Jalankan lokal

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi + typecheck
npm start        # serve build produksi
npm run lint
npx tsc --noEmit
```

## Struktur singkat

- `app/page.tsx` — seluruh halaman (hero, work, services, about, numbers, contact).
- `app/globals.css` — design system: warna, font, komponen.
- `lib/projects.ts` — **semua teks/konten** + `BASE_URL`. Edit di sini, bukan di `page.tsx`.
- `lib/github.ts` — mengambil commit activity dari GitHub GraphQL saat build/ISR.
- `components/` — `Nav`, `PanelVideo`, `Lens`, `Disclosure` (client components).
- `public/portraits/*.svg` — empat poster kolase self-contained dari foto di `assets/photos/`.
- `public/videos/`, `public/posters/` — demo proyek.
- `reference/` — gambar acuan gaya visual (lokal saja, tidak di-track di git).

## Environment

- `GITHUB_TOKEN` — PAT dengan scope `read:user`, dipakai server-side untuk commit wall.
  Tanpa token, wall disembunyikan dan angka fallback dipakai. File `.env.local` tidak ikut commit.

## Deploy

Vercel terhubung ke `main` melalui repo GitHub. Domain kanonik: `https://irgifebry.vercel.app`
(hardcoded di `lib/projects.ts`, dipakai ulang oleh metadata, sitemap, dan OG image).

## Catatan

Aturan desain, animasi, dan jebakan yang sudah pernah terjadi ada di `AGENTS.md`.
Baca itu sebelum mengubah layout atau pergerakan halaman.

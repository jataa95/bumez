# Bumez — portfolio

Portfolio site for the artist **Bumez** ([@bumez_11](https://www.instagram.com/bumez_11/)). Built with Next.js 16, in the same structure as the ayokunlearts site: a night-sky hero where each painting is unveiled from under a cloth, a gallery wall you walk sideways, the unveiling reels, a catalogue, close-ups of the impasto, the artist, collecting, FAQ and a message form that opens Instagram DMs.

## Run

```bash
npm install
npm run dev
```

## Content

All copy and artwork data is in `src/content/site.ts`. Items marked `CONFIRM` there are guesses to check with the artist:

- the medium (listed as "Impasto on canvas") and sizes
- whether **Farewell** is for sale
- the full Apple Music link for the *Keep Hope Alive* EP (the link in the Instagram bio was cut off in the screenshot)
- viewing, payment and delivery details in the collecting steps, and whether commissions are taken
- an email or WhatsApp number, if enquiries should go there instead of Instagram DMs
- the final domain (`NEXT_PUBLIC_SITE_URL`)

## Media

Everything in `public/` comes from the "Bumez" Drive folder:

- `public/reels/*.mp4` — the eight reveal reels, re-encoded to 540×960 (about 1 MB each). Posters (`*.jpg`) are the first frame, still under the cloth.
- `public/works/*.webp` — each painting, cropped from the last frame of its reel. They are video stills, so swap in proper photographs of the canvases when you have them (keep the file names and update `w`/`h` in `site.ts`).
- `public/media/` — the artist photo and three close-up crops of the paint surface.

## Images

The Vercel image optimiser is bypassed (`images.unoptimized: true` in `next.config.ts`). Every image is already a small, pre-sized file and is served as-is from `/public`, so it does not use Vercel's image optimisation quota.

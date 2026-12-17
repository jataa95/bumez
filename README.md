# Bumez — portfolio

Portfolio site for the artist **Bumez** ([@bumez_11](https://www.instagram.com/bumez_11/)). Built with Next.js 16, in the same structure as the ayokunlearts site: a night-sky hero where each painting is unveiled from under a cloth, a gallery wall you walk sideways, the unveiling reels, a catalogue, close-ups of the impasto, the artist, collecting, FAQ and a message form that opens Instagram DMs.

## Run

```bash
npm install
npm run dev
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Landing page: hero, short statement, six selected works, unveiling and artist teasers, call to action |
| `/works` | All 45 works, filterable by room (`?room=Faith`) |
| `/works/[slug]` | One page per work: full-screen zoom, story, previous/next, more from the room |
| `/unveilings` | The unveiling reels (`?work=slug` opens one) |
| `/about` | Bio, artist statement, details up close, FAQ |
| `/contact` | Enquiry form (`?work=slug` prefills the work) and how to collect |

## Content

All copy and artwork data is in `src/content/site.ts`. Its source is the PDF portfolio
"Eze Ebube / BUMEZ — Artist Portfolio, Collection 01 • 2026": the 40 works with their titles
and descriptions, the biography, the artist statement and the practice note are taken from it
word for word. The grouping of works into three rooms (Faith, Connection, Presence) and the
15 works hung on the gallery wall are editorial choices made for the site.

Items marked `CONFIRM` are guesses to check with the artist:

- an email or WhatsApp number (the portfolio says "To be added"); enquiries go to Instagram DMs until then
- whether works are for sale, and viewing, payment and delivery details
- the full Apple Music link for the *Keep Hope Alive* EP
- the final domain (`NEXT_PUBLIC_SITE_URL`)

Nos. 41–45 (Beauty in Difference, Alone in My Head, Still Holding On to Love, Beauty of a Wounded Soul,
The Best Part of Life) were titled in a chat screenshot and have no written descriptions; the descriptions
on their pages are written from the paintings. **CONFIRM** them with the artist.

## Media

- `public/works/*.webp` — Nos. 1–40 from the PDF, trimmed of page borders, 1600px on the long side. Nos. 41–45 came
  later as WhatsApp images (about 1000px tall, kept at that size); send higher-resolution files to replace them.
- `public/works/thumbs/*.webp` — 640px versions for lists, swatches and small frames.
- `public/media/detail-*.webp` — close-up crops of Psalm 23, Ready or Not and Her Prime.
- `public/reels/*.mp4` — six reveal reels from Instagram, matched to their works in the collection
  (Psalm 23, Her Prime, Still Alive, My Angel, Hope, Brother's Love). Posters are the first frame.

## Images

The Vercel image optimiser is bypassed (`images.unoptimized: true` in `next.config.ts`). Every image is already a small, pre-sized file and is served as-is from `/public`, so it does not use Vercel's image optimisation quota.

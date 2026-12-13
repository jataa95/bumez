/**
 * All site copy and artwork data lives here.
 *
 * Facts come from the artist's Instagram (@bumez_11) and the screenshots and reveal
 * reels in the "Bumez" Drive folder. Painting images are stills taken from those
 * reels. Anything marked CONFIRM was inferred and should be checked with the
 * artist before launch.
 */

export const site = {
  name: "Bumez",
  role: "Artist",
  tagline: "I create beautiful things.",
  motto: "Welcome to Heaven",
  // CONFIRM: final domain. Set NEXT_PUBLIC_SITE_URL in the hosting dashboard.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bumez.vercel.app",
  instagram: "https://www.instagram.com/bumez_11/",
  instagramHandle: "@bumez_11",
  dm: "https://ig.me/m/bumez_11",
  // CONFIRM: the bio links to the EP on Apple Music, but the link in the screenshot is cut off.
  // Paste the full album URL here when you have it.
  music: {
    title: "Keep Hope Alive",
    kind: "EP",
    href: "https://music.apple.com/ng/search?term=Bumez%20Keep%20Hope%20Alive",
  },
  // CONFIRM: add an email or WhatsApp number to let the enquiry form send there instead of Instagram.
  email: "",
  whatsapp: "", // international format, digits only, e.g. "2348000000000"
  credit: { name: "oj.dzn", href: "https://ojdzn.vercel.app" },
};

export type Room = "Faith" | "Embrace" | "Solitude";

export type Work = {
  slug: string;
  title: string;
  /** CONFIRM: medium. The work is heavy, sculpted impasto; exact paint not stated. */
  medium: string;
  size?: string;
  room: Room;
  src: string;
  w: number;
  h: number;
  alt: string;
  /** the artist's own caption, from the reveal post */
  words: string;
  /** short handwritten annotation shown on the gallery wall */
  hand?: string;
  status?: "Available" | "Collected";
  /** reveal reel in /public/reels */
  reel: string;
};

const MEDIUM = "Impasto on canvas";

export const works: Work[] = [
  {
    slug: "psalm-23",
    title: "Psalm 23",
    medium: MEDIUM,
    room: "Faith",
    src: "/works/psalm-23.webp",
    w: 533,
    h: 706,
    alt: "A man in a cream robe kneels with hands clasped in prayer, face lifted to a golden halo, a dove on his shoulder, against a dark, heavily textured sky. A red rose lies at his feet.",
    words: "At times all you need to do in life is just to say a little prayer.",
    hand: "a little prayer",
    status: "Available",
    reel: "psalm-23",
  },
  {
    slug: "still-alive",
    title: "Still Alive",
    medium: MEDIUM,
    room: "Faith",
    src: "/works/still-alive.webp",
    w: 549,
    h: 704,
    alt: "A man in white holds a lit red candle, standing in a ring of flowers against a ridged amber wall. A white dove flies at the top right.",
    words: "My mind is like a battlefield, so much wars, so much scars in my heart, and so much stories to tell.",
    hand: "so much stories to tell",
    status: "Available",
    reel: "still-alive",
  },
  {
    slug: "farewell",
    title: "Farewell",
    medium: MEDIUM,
    room: "Faith",
    src: "/works/farewell.webp",
    w: 540,
    h: 676,
    alt: "A woman in a white gown and a crimson veil holds a lit candle, standing in a ring of flowers on a ridged amber ground. A dove flies at the top left.",
    words: "Words alone can't express how much I miss her, so I put it out loud on a canvas.",
    hand: "for her",
    // CONFIRM: the post calls it a 1 of 1 masterpiece but does not say whether it is for sale.
    reel: "farewell",
  },
  {
    slug: "melancholy",
    title: "Melancholy",
    medium: MEDIUM,
    room: "Embrace",
    src: "/works/melancholy.webp",
    w: 530,
    h: 733,
    alt: "Two figures embrace against a cobalt blue ground, one in flared white trousers. A red rose drops from a hand, a briefcase waits at their feet and a dove flies overhead.",
    words: "You know that feeling when it's coming from deep inside your soul.",
    hand: "from deep inside",
    status: "Available",
    reel: "melancholy",
  },
  {
    slug: "hope",
    title: "Hope",
    medium: MEDIUM,
    room: "Embrace",
    src: "/works/hope.webp",
    w: 496,
    h: 646,
    alt: "Against deep blue, a figure in a white turban weeps into the lap of a friend dressed in white beside an empty red chair. A red bag sits on the floor and a dove hovers above.",
    words:
      "Some moments you don't just feel lonely but lost, some moments it feels like the whole world is against you. It takes a strong and an unstoppable mind to keep hope alive.",
    hand: "keep hope alive",
    status: "Available",
    reel: "hope",
  },
  {
    slug: "the-best-part-of-life",
    title: "The Best Part of Life",
    medium: MEDIUM,
    room: "Embrace",
    src: "/works/the-best-part-of-life.webp",
    w: 500,
    h: 680,
    alt: "A mother in a blue beaded gown and a red headwrap cradles a sleeping child on a wooden stool against an ochre wall, with a dove above and a red rose at her feet.",
    words: "Some moments are just meant to be cherished forever.",
    hand: "cherished forever",
    status: "Available",
    reel: "the-best-part-of-life",
  },
  {
    slug: "alone-in-my-head",
    title: "Alone in My Head",
    medium: MEDIUM,
    room: "Solitude",
    src: "/works/alone-in-my-head.webp",
    w: 517,
    h: 736,
    alt: "A man in a red shirt, green trousers and a white cap sits in an armchair with his head resting in his hand. A white dove is painted on the chair behind him.",
    words: "The worst type of loneliness is the one you feel even when everyone is around you.",
    hand: "even when everyone is around",
    status: "Available",
    reel: "alone-in-my-head",
  },
  {
    slug: "in-her-prime",
    title: "In Her Prime",
    medium: MEDIUM,
    room: "Solitude",
    src: "/works/in-her-prime.webp",
    w: 549,
    h: 677,
    alt: "A woman with long dark hair sits wrapped in a gown of ruffled cream and red folds that open around her like petals, against a black ridged ground with a dove above.",
    words: "Most times I just let the art speak.",
    hand: "let the art speak",
    status: "Available",
    reel: "in-her-prime",
  },
];

export const heroSlides = ["psalm-23", "the-best-part-of-life", "melancholy", "in-her-prime"];

export const rooms: { room: Room; numeral: string; title: string; text: string }[] = [
  { room: "Faith", numeral: "I", title: "The Altar", text: "Candles, prayer and flowers laid at the feet. Faith held up against the dark, and a farewell to someone loved." },
  { room: "Embrace", numeral: "II", title: "The Embrace", text: "Arms around each other: two people at a parting, a friend who will not let go, a mother and her sleeping child." },
  { room: "Solitude", numeral: "III", title: "The Mind", text: "The loneliness you can feel in a full room, and a woman blooming entirely on her own." },
];

export const collectSteps = [
  { n: "01", title: "Choose a work", text: "Every painting is a 1 of 1. Pick the piece that speaks to you, or ask what is on the easel next." },
  { n: "02", title: "Send a message", text: "Ask about price and availability. Answers come straight from the artist." },
  // CONFIRM: viewing, payment and delivery details.
  { n: "03", title: "See it properly", text: "Get close-up photos and video of the surface, so you can see the texture before you commit." },
  { n: "04", title: "Bring it home", text: "Once it is yours, the canvas is packed for collection or delivery." },
];

export const faqs = [
  { q: "Are the paintings for sale?", a: "Most of the works shown here are 1 of 1 originals available to collectors. Send a message with the title you like to hear about price and availability." },
  { q: "What does 1 of 1 mean?", a: "There is only one of each painting. No editions and no copies of the original, so whoever collects it owns the only one." },
  { q: "Why is the paint so raised?", a: "Bumez builds the paint up thick, in ridges and petals, so the surface catches light and casts tiny shadows. It is a painting you can almost feel with your eyes." },
  { q: "Can I see the work before buying?", a: "Yes. Ask for close-up photos or a video of the canvas and you will see the texture properly before you decide." },
  // CONFIRM: commissions.
  { q: "Do you take commissions?", a: "Ask in a message. Tell Bumez what you have in mind and you will hear back about whether it is possible and when." },
];

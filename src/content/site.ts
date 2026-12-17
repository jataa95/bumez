/**
 * All site copy and artwork data lives here.
 *
 * Source: "Eze Ebube / BUMEZ — Artist Portfolio, Collection 01 • 2026" (the PDF in the
 * Bumez Drive folder). Titles, descriptions, the biography and the artist statement are
 * taken from it word for word, and every painting image comes from it. The Instagram
 * handle, the reveal reels and the EP come from the artist's Instagram. Anything marked
 * CONFIRM should be checked with the artist before launch.
 */

export const site = {
  name: "Bumez",
  fullName: "Eze Ebube",
  role: "Artist",
  born: "Nsukka, Enugu State, Nigeria",
  collection: "Collection 01",
  year: 2026,
  motto: "Welcome to Heaven",
  // CONFIRM: final domain. Set NEXT_PUBLIC_SITE_URL in the hosting dashboard.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bumez.vercel.app",
  instagram: "https://www.instagram.com/bumez_11/",
  instagramHandle: "@bumez_11",
  dm: "https://ig.me/m/bumez_11",
  // CONFIRM: the bio links to the EP on Apple Music, but the link in the screenshot is cut off.
  music: {
    title: "Keep Hope Alive",
    kind: "EP",
    href: "https://music.apple.com/ng/search?term=Bumez%20Keep%20Hope%20Alive",
  },
  // CONFIRM: the portfolio says "Email: To be added". Add it (or a WhatsApp number) here and the
  // enquiry form sends there instead of Instagram.
  email: "",
  whatsapp: "", // international format, digits only, e.g. "2348000000000"
  credit: { name: "oj.dzn", href: "https://ojdzn.vercel.app" },
};

export const about = {
  heading: "An artistic practice shaped by human experience.",
  bio: [
    "Eze Ebube, who works under the artist name BUMEZ, is a Nigerian artist born in Nsukka, Enugu State. His practice is inspired by real-life moments and the human experiences that quietly shape identity, emotion and personal transformation.",
    "Through symbolic imagery, expressive contrasts and richly worked surfaces, his work considers the relationship between memory, culture and self-awareness. Recurring themes include resilience, introspection, spirituality and the evolving nature of human existence.",
    "His visual language brings together a painterly sensibility, tactile-looking textures and symbolic elements to create images that invite reflection and emotional connection.",
  ],
  statementHeading: "The human story, held in symbol and texture.",
  statement: [
    "I am interested in the moments that remain with us: moments of faith, uncertainty, love, change and becoming. My work draws from lived experience and uses symbolism to explore what often cannot be expressed directly. I return to questions of who we are, what shapes us and how memory, culture and spirituality influence the ways we understand ourselves.",
    "Texture and contrast are central to this exploration. They give the image a sense of presence and make the surface part of the story. Through each work, I hope to document aspects of life, evoke emotion and open conversations about identity and purpose.",
  ],
  themes: ["Resilience", "Introspection", "Spirituality", "Human connection"],
};

export const practice = {
  heading: "A language of texture, memory and meaning.",
  text: "Across these selected works, the use of dramatic tonal contrast, gold circular forms, symbolic birds and roses, and densely layered surfaces creates a visual language that connects the personal with the spiritual. These works form Collection 01 and continue the artist’s exploration of identity, faith, resilience and human connection.",
};

/** Rooms group the collection for the gallery walk. The grouping is ours, not the portfolio's. */
export type Room = "Faith" | "Connection" | "Presence";

type Entry = {
  /** number in the portfolio */
  no: number;
  slug: string;
  title: string;
  room: Room;
  w: number;
  h: number;
  /** the portfolio's description of the work */
  text: string;
  /** hung on the gallery wall (the catalogue lists every work) */
  featured?: boolean;
  /** reveal reel in /public/reels */
  reel?: string;
};

export type Work = Entry & { src: string; thumb: string; mini: string; alt: string; href: string };

const entries: Entry[] = [
  { no: 1, slug: "psalm-23", title: "Psalm 23", room: "Faith", w: 1056, h: 1511, featured: true, reel: "psalm-23",
    text: "A quiet act of devotion. Hands clasped, gaze lifted, the figure rests in prayer beneath a radiant gold halo. The dove on the shoulder and the single red rose speak of guidance, protection and enduring faith." },
  { no: 2, slug: "her-prime", title: "Her Prime", room: "Faith", w: 1260, h: 1578, featured: true, reel: "her-prime",
    text: "Seated within the protective petals of a vast glowing flower, the figure reaches upward as a dove takes flight. Red beads and flowing cloth mark a moment of personal power, beauty and spiritual awakening." },
  { no: 3, slug: "still-alive", title: "Still Alive", room: "Faith", w: 1200, h: 1600, reel: "still-alive",
    text: "A solitary figure holds a burning candle amid a circle of vibrant flowers. The briefcase at his feet and the dove above suggest both the weight of daily life and the quiet persistence of hope." },
  { no: 4, slug: "my-angel", title: "My Angel", room: "Faith", w: 1172, h: 1564, reel: "my-angel",
    text: "Wrapped in red and white, the figure stands illuminated by candlelight within a ring of blossoms. The upward gaze and the dove in flight evoke protection, care and an unseen presence watching over her." },
  { no: 5, slug: "hope", title: "Hope", room: "Connection", w: 1231, h: 1600, featured: true, reel: "hope",
    text: "Exhausted yet not abandoned. A figure rests against a red chair while a dark form offers a steadying hand. The dove circles above, a reminder that even in weariness, connection and rest remain possible." },
  { no: 6, slug: "brothers-love", title: "Brother’s Love", room: "Connection", w: 1211, h: 1600, featured: true, reel: "brothers-love",
    text: "Two figures locked in a profound embrace. One holds a red rose; a briefcase rests nearby. Against a deep blue field, the work speaks of solidarity, protection and the quiet strength found in human bonds." },
  { no: 7, slug: "her-majesty", title: "Her Majesty", room: "Connection", w: 1289, h: 1600, featured: true,
    text: "Blindfolded yet unbowed, a mother cradles her child. A red scarf frames her face while a dove soars overhead. The work honours maternal strength, sacrifice and the fierce tenderness of care." },
  { no: 8, slug: "the-boys", title: "The Boys", room: "Presence", w: 1327, h: 1600, featured: true,
    text: "Four young men stand together in confident ease. Flowers, a briefcase and carefully chosen clothes mark a shared moment of identity, friendship and the quiet assertion of presence." },
  { no: 9, slug: "mr-loner", title: "Mr Loner", room: "Presence", w: 1068, h: 1600,
    text: "Seated on a simple stool, the figure rests his head in his hand. A red rose pinned to his green shirt and a briefcase at his feet suggest solitude carried with style and quiet dignity." },
  { no: 10, slug: "love-or-chaos", title: "Love or Chaos", room: "Presence", w: 1106, h: 1600,
    text: "A man holds a bright bouquet in one hand and a revolver in the other. The tension between beauty and threat, tenderness and danger, sits at the heart of this charged portrait." },
  { no: 11, slug: "onye-owa", title: "Onye Owa", room: "Presence", w: 1068, h: 1600, featured: true,
    text: "A man in a red tracksuit rides a motorcycle along a coastal road. The open landscape and confident posture speak of freedom, movement and a life lived on one’s own terms." },
  { no: 12, slug: "ready-or-not", title: "Ready or Not", room: "Faith", w: 1278, h: 1600, featured: true,
    text: "Kneeling beneath great black-and-white wings, the figure bows under the weight of transformation. A single rose and fallen petals mark the cost and the possibility of becoming something more." },
  { no: 13, slug: "family-reunion", title: "Family Reunion", room: "Connection", w: 1151, h: 1436, featured: true,
    text: "Four figures in white gather against a richly textured blue ground. Flowers, a dove and quiet gestures of connection celebrate belonging, continuity and the bonds that hold a family together." },
  { no: 14, slug: "city-dreams", title: "City Dreams", room: "Connection", w: 1248, h: 1575,
    text: "Inside a deep blue room, one figure supports another who holds a green bottle. A cityscape hangs on the wall and a dove flies free. The work reflects on urban life, weariness and the need for care." },
  { no: 15, slug: "not-alone", title: "Not Alone", room: "Connection", w: 1301, h: 1301,
    text: "Two figures stand at the edge of a still pool beneath a vast blue wall. One carries a red briefcase; a dove circles above. The scene holds the quiet assurance that even in solitude, presence remains." },
  { no: 16, slug: "surrounded", title: "Surrounded", room: "Connection", w: 1190, h: 1540,
    text: "Four women in white and red stand close, the central figure unveiled and holding a single red rose. The work explores sisterhood, ritual, visibility and the strength found in collective presence." },
  { no: 17, slug: "a-praying-man", title: "A Praying Man", room: "Faith", w: 987, h: 1482,
    text: "Seated in open prayer, the central figure is framed by veiled attendants. A dove rises and a rose rests on the ground. The image speaks of devotion, community and the search for higher ground." },
  { no: 18, slug: "fine-bobo", title: "Fine Bobo", room: "Presence", w: 1025, h: 1546, featured: true,
    text: "A sharply dressed man in a striped shirt and white cap stands with a red briefcase. The clean green ground and confident stance present style as both armour and declaration." },
  { no: 19, slug: "living-in-circles", title: "Living in Circles", room: "Faith", w: 946, h: 1436,
    text: "Hands raised in prayer, the figure stands between packed bags on a simple ground. The upward gaze suggests both departure and return — a life measured in journeys of faith and resilience." },
  { no: 20, slug: "melancholy", title: "Melancholy", room: "Presence", w: 1241, h: 1600,
    text: "Three men stand in formal arrangement. One holds a rifle, another a briefcase. The work examines the weight of readiness, the performance of strength and the quiet spaces between them." },
  { no: 21, slug: "divine", title: "Divine", room: "Faith", w: 1090, h: 1600, featured: true,
    text: "A pregnant figure stands in quiet contemplation, hands resting on her belly beneath a glowing golden halo. A dove circles and a single rose lies at her feet — an image of sacred expectation and divine presence." },
  { no: 22, slug: "keep-hope-alive", title: "Keep Hope Alive", room: "Faith", w: 1060, h: 1600, featured: true,
    text: "Kneeling with open hands raised, the figure lifts his face toward a radiant gold circle. A dove approaches and a rose rests nearby. The work is a pure expression of surrender, faith and enduring hope." },
  { no: 23, slug: "innocent-mind", title: "Innocent Mind", room: "Connection", w: 1260, h: 1600,
    text: "A woman in white reaches toward a dark, faceless figure while a dove flies above. A red briefcase sits abandoned. The scene holds tension between trust, vulnerability and the unknown." },
  { no: 24, slug: "solitude", title: "Solitude", room: "Connection", w: 1375, h: 1375,
    text: "In a deep blue interior, one figure reclines while another supports him from behind. A bottle and briefcase rest on the floor. The work speaks of quiet care offered in moments of exhaustion." },
  { no: 25, slug: "calvary", title: "Calvary", room: "Faith", w: 1255, h: 1600,
    text: "A man in white stands before a large cross under a dramatic sky, briefcase in hand. A bird soars above a distant town. The image contemplates sacrifice, pilgrimage and spiritual reckoning." },
  { no: 26, slug: "the-white-house", title: "The White House", room: "Faith", w: 1355, h: 1600,
    text: "A blindfolded figure in white stands before a white building, red briefcase in hand, while a dove flies under a stormy sky. The work explores vision, faith and the thresholds we approach." },
  { no: 27, slug: "sabali", title: "Sabali", room: "Connection", w: 1265, h: 1600,
    text: "A seated figure holds a single red rose while a dark form places a hand on his shoulder. A dove circles above a deep blue ground. The title evokes patience, endurance and quiet strength." },
  { no: 28, slug: "saved", title: "Saved", room: "Connection", w: 1262, h: 1600, featured: true,
    text: "In a lush green landscape, a dark figure reaches down to help another who has fallen. A dove flies free. The work is an image of rescue, solidarity and the hand that lifts us." },
  { no: 29, slug: "onye-dua-dua", title: "Onye Dua Dua", room: "Presence", w: 1073, h: 1600,
    text: "Inside a red tailor’s workshop, men work at sewing machines and measuring cloth. The scene honours craft, labour, community and the quiet dignity of skilled hands." },
  { no: 30, slug: "business-is-business", title: "Business is Business", room: "Presence", w: 1066, h: 1600,
    text: "Five sharply dressed men stand in a formal line. One holds a red briefcase, another a revolver. The work examines style, power, readiness and the codes of the street." },
  { no: 31, slug: "onye-uka-chukwu", title: "Onye Uka Chukwu", room: "Faith", w: 1342, h: 1342,
    text: "A man in a bright yellow suit and white hat steps from a doorway holding a Bible and briefcase, while children play in the sand. An image of faith, presence and the everyday sacred." },
  { no: 32, slug: "success", title: "Success", room: "Presence", w: 995, h: 1600,
    text: "A figure leaps upward through a modern interior, red briefcase in hand, toward a glowing ceiling. Other figures move through the space. The work captures ambition, momentum and ascent." },
  { no: 33, slug: "lone-times", title: "Lone Times", room: "Connection", w: 1157, h: 1600,
    text: "Two figures sit before a tall white building under a deep blue night sky. A bird flies above. The scene holds companionship, waiting and the quiet of night." },
  { no: 34, slug: "once-upon-a-live", title: "Once Upon a Live", room: "Connection", w: 1094, h: 1598,
    text: "At a small table under a vast blue sky, two figures sit while a dove soars. A red briefcase rests nearby and warm light spills from an open doorway. A meditation on presence and shared moments." },
  { no: 35, slug: "farewell", title: "Farewell", room: "Faith", w: 1158, h: 1550,
    text: "A blindfolded woman in white and red holds a lit candle while a dove flies near. She kneels amid flowers against a golden textured ground. An image of transition, courage and quiet resolve." },
  { no: 36, slug: "gifted", title: "Gifted", room: "Faith", w: 1056, h: 1515,
    text: "A pregnant figure reclines against a black and gold textured ground, reaching upward as a dove approaches. A rose lies nearby. The work celebrates life, offering and sacred expectation." },
  { no: 37, slug: "me-and-my-thoughts", title: "Me and My Thoughts", room: "Presence", w: 1053, h: 1580, featured: true,
    text: "A man in a yellow jacket and white cap sits thoughtfully in a black armchair against a vivid red ground. A yellow briefcase rests at his feet. An intimate portrait of reflection and self-possession." },
  { no: 38, slug: "outside", title: "Outside", room: "Presence", w: 1008, h: 1528,
    text: "A smiling man in a check jacket and green beret leans against a wall, cigarette in hand, with luggage at his feet. The work radiates ease, style and the freedom of being fully present." },
  { no: 39, slug: "dancing-with-a-stranger", title: "Dancing with a Stranger", room: "Presence", w: 1194, h: 919,
    text: "A man in a striped shirt and red cap balances on one leg, arms outstretched, a red briefcase on the floor. The image captures joy, movement and the pure energy of the dance." },
  { no: 40, slug: "shine-shine-bobo", title: "Shine Shine Bobo", room: "Presence", w: 1004, h: 1436, featured: true,
    text: "A young man in a striped shirt and red beret sits with a black panther cub and a bouquet of flowers. A red briefcase rests nearby against a bold blue and orange ground. Confidence, beauty and quiet power." },
  // Nos. 41–45 arrived after the PDF, titled in a chat screenshot. CONFIRM: descriptions are written from the paintings.
  { no: 41, slug: "beauty-in-difference", title: "Beauty in Difference", room: "Connection", w: 654, h: 982, featured: true,
    text: "Two men sit side by side against a red and black ground, one in a yellow shirt and blue flares, the other in a red shirt, white cap and pinstripe trousers. A bouquet and a red briefcase rest between them. Friendship, held across difference." },
  { no: 42, slug: "alone-in-my-head", title: "Alone in My Head", room: "Presence", w: 635, h: 960, reel: "alone-in-my-head",
    text: "A man in a red shirt, white cap and green trousers sits in a cream armchair, head in hand. A dove settles beside him and a red briefcase waits at his feet. The weight of thought, and the comfort that stays near." },
  { no: 43, slug: "still-holding-on-to-love", title: "Still Holding On to Love", room: "Presence", w: 851, h: 1002, featured: true,
    text: "A woman in a gold-embroidered green kaftan and red headwrap sits on a wooden stool against a deep teal wall, a red rose in hand and a dove at her shoulder. Steadfast, hopeful and unbroken." },
  { no: 44, slug: "beauty-of-a-wounded-soul", title: "Beauty of a Wounded Soul", room: "Presence", w: 791, h: 1006,
    text: "A young woman in a red sweater and white trousers sits on the floor, resting against a wooden chair with a rose held close as a dove passes. Hurt, carried with grace." },
  { no: 45, slug: "the-best-part-of-life", title: "The Best Part of Life", room: "Connection", w: 801, h: 999, featured: true, reel: "the-best-part-of-life",
    text: "A mother in a red headwrap and beaded blue dress holds her sleeping child on a wooden stool against a gold textured ground. A dove circles above and a rose lies at her feet. Love at its most essential." },
];

export const works: Work[] = entries.map((e) => ({
  ...e,
  src: `/works/${e.slug}.webp`,
  thumb: `/works/thumbs/${e.slug}.webp`,
  mini: `/works/mini/${e.slug}.webp`,
  href: `/works/${e.slug}`,
  alt: `${e.title} by Bumez. ${e.text}`,
}));

export const workBy = (slug: string) => works.find((w) => w.slug === slug)!;
export const findWork = (slug: string) => works.find((w) => w.slug === slug);

/** six works chosen for the home page */
export const selected = ["psalm-23", "brothers-love", "shine-shine-bobo", "her-prime", "onye-owa", "divine"];

export const nav = [
  { href: "/works", label: "Works" },
  { href: "/unveilings", label: "Unveilings" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const rooms: { room: Room; numeral: string; title: string; text: string; cover: string }[] = [
  { room: "Faith", numeral: "I", title: "Faith", text: "Prayer, halos and candlelight. Devotion, surrender and the thresholds we cross on the way to becoming.", cover: "keep-hope-alive" },
  { room: "Connection", numeral: "II", title: "Connection", text: "Embraces, steadying hands and families gathered close. Care, solidarity and the bonds that hold us.", cover: "brothers-love" },
  { room: "Presence", numeral: "III", title: "Presence", text: "Sharp suits, red briefcases and open roads. Style, work, ambition and the quiet assertion of presence.", cover: "shine-shine-bobo" },
];

export const collectSteps = [
  { n: "01", title: "Choose a work", text: "Browse Collection 01 and note the title of the work that speaks to you." },
  { n: "02", title: "Send a message", text: "Ask about price and availability. Answers come straight from the artist." },
  // CONFIRM: viewing, payment and delivery details.
  { n: "03", title: "See it properly", text: "Ask for close-up photos or video of the work before you decide." },
  { n: "04", title: "Bring it home", text: "Once it is yours, the work is packed for collection or delivery." },
];

export const faqs = [
  // CONFIRM: availability is not stated in the portfolio; the Instagram bio says "DM for pricing and availability".
  { q: "Are the works for sale?", a: "Send a message with the title of the work you are interested in to hear about price and availability." },
  { q: "What is Collection 01?", a: "Collection 01 (2026) brings together forty-five selected works exploring identity, faith, resilience and human connection." },
  { q: "Who is Bumez?", a: "BUMEZ is the artist name of Eze Ebube, a Nigerian artist born in Nsukka, Enugu State." },
  { q: "What do the doves, roses and briefcases mean?", a: "They are recurring symbols in the work. Alongside gold circular forms and densely layered surfaces, they make up a visual language that connects the personal with the spiritual." },
  { q: "Can I see a work before buying?", a: "Yes. Ask for close-up photos or a video and you will see the surface properly before you decide." },
];

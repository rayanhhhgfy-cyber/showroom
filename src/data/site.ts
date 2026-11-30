/**
 * Everything you'd change lives here: who he is, the words, and the crowd of coloured cursors that builds the
 * hero when the page opens. Colours are in globals.css (--c1 … --c6).
 */
export const SITE = {
  logo: "rayyan.dev",
  title: "Rayyan Aljamal — full-stack developer building websites, apps and games",
  description: "Rayyan Aljamal is a full-stack developer from Jordan: websites, web apps, games and AI tools, built fast and shipped live.",
  nav: ["Work", "About", "Services", "Contact"],
  talk: "Say hello",
  /** his name: the first name is set huge behind him, the full name in the hello line */
  first: "Rayyan",
  name: "Rayyan Aljamal",
  hello: "Hi, I'm Rayyan",
  /** the line under the hello; [brackets] put a word in a colour block, {braces} give it a highlighter mark */
  line: ["I build [websites]", "people {love to use.}"],
  intro: "Full-stack developer from Jordan, building websites, web apps and games for clients worldwide. From the first idea to the live link — fast, modern, and in Arabic and English.",
  primary: { label: "See my work", href: "#work" },
  secondary: { label: "About me", href: "#about" },
  /** the comments pinned round him, like notes in a shared file (each in a cursor colour) */
  notes: ["Web apps", "Game dev", "AI tools"],
  available: "Open for new projects",
  /** the numbers, each counted up by a cursor */
  stats: [
    { value: 24, suffix: "+", label: "projects shipped" },
    { value: 4, suffix: "", label: "years building" },
    { value: 2, suffix: "", label: "Roblox games live" },
  ],
  /**
   * His portrait: a cut-out on a transparent background (PNG or WebP), about 1024 × 1536, waist up.
   * Leave it empty to show the drawn stand-in.
   */
  portrait: "/portrait.webp",
  version: "© 2026 Rayyan Aljamal",
  /** the people in the avatar stack (initials) */
  team: ["AA", "TA", "YA", "DJ", "MA", "RA"],
  /** how many cursors build the hero, and how many layers the status counts */
  agents: 20,
  layers: 248,
};

/** the names in the moving strip under the hero — his projects and clients */
export const CLIENTS = ["Racket Lab", "Future Thinkers", "Carmen", "Jarvis", "Shanab", "Tall Order", "Tumble", "Kerb", "Vesper", "Interview Copilot"];

/**
 * The work grid. `img` is a cover in public/work/ (3:2 works best; leave it empty for a colour stand-in), `tone`
 * is the colour behind it (1–6, the --c colours), `kind` the filter it sits under, `url` the live site.
 */
export const WORK = [
  { id: "interview-copilot", name: "Interview Copilot", kind: "AI", what: "An Arabic AI interview coach that listens, transcribes and grades you", year: 2026, tone: 2, img: "/work/interview-copilot.jpg", url: "https://arabic-ai-interview-assistant.vercel.app" },
  { id: "racket-lab", name: "Racket Lab", kind: "Store", what: "A padel racket store for a Jordanian shop, prices in JOD, COD across Jordan", year: 2026, tone: 1, img: "/work/racket-lab.jpg", url: "https://racket-lab-jo.com" },
  { id: "future-thinkers", name: "Future Thinkers", kind: "Web App", what: "The club site for Jordanian students who read more and think deeper", year: 2026, tone: 6, img: "/work/future-thinkers.jpg", url: "https://f-thinkers.vercel.app" },
  { id: "tall-order", name: "Tall Order", kind: "Store", what: "A burger bar site with booking, in English and Arabic", year: 2026, tone: 4, img: "/work/tall-order.jpg", url: "https://tall-order-burger-bar.vercel.app" },
  { id: "tumble", name: "Tumble", kind: "Web App", what: "A coffee shop site with animation, in English and Arabic", year: 2026, tone: 5, img: "/work/tumble.jpg", url: "https://tumble-coffee-animation.vercel.app" },
  { id: "kerb", name: "Kerb", kind: "Store", what: "A sneaker store with a loud, modern look", year: 2026, tone: 3, img: "/work/kerb.jpg", url: "https://kerb-sneaker-store.vercel.app" },
];
export const FILTERS = ["All", "Web App", "Store", "AI"];

/** about him: the photo, the lead, a few facts and the tools he lives in */
export const ABOUT = {
  photo: "/about.jpg",
  lead: "I'm Rayyan. I started building websites at twelve and never stopped. Today I build full-stack web apps, games and AI tools for clients in Jordan and beyond — from the first idea to the live link.",
  facts: [["Based in", "Irbid, Jordan"], ["Building since", "2022"], ["Speaks", "Arabic · English"], ["Currently", "Grade 10"]],
  tools: ["Next.js", "React", "TypeScript", "Node.js", "Roblox Studio", "Figma"],
};

/** what he does: one colour tile each */
export const SERVICES = [
  { title: "Websites", text: "Sites that feel as good as they look, built to launch.", items: ["Web design", "Next.js", "Landing pages"], tone: 2 },
  { title: "Web apps", text: "Full-stack apps with real backends, auth and data.", items: ["Next.js", "APIs", "Databases"], tone: 1 },
  { title: "Games", text: "Roblox games with real systems, economies and playtests.", items: ["Roblox Studio", "Luau", "Live ops"], tone: 4 },
  { title: "AI tools", text: "AI features that actually work: chat, voice and vision.", items: ["Chatbots", "Voice", "Vision"], tone: 3 },
];

/** how a project with him goes, one card per step on the sideways track */
export const STEPS = [
  { title: "Say hello", text: "Tell me what you're making. We talk for half an hour and I send you a plan and a price the same week.", out: "Call · Plan · Quote", tone: 5 },
  { title: "Explore", text: "We sketch the idea together — pages, features and data — and pick the stack that fits it best.", out: "Sketches · Stack", tone: 6 },
  { title: "Make", text: "The chosen idea made real: site, app or game, with you watching it come together live.", out: "Site · App · Game", tone: 2 },
  { title: "Launch", text: "Every file, a simple guide and a launch-day checklist. I stay on call for the first month.", out: "Files · Guide · Launch", tone: 1 },
];

/**
 * The people around him: their first names go on the cursors' tags, in this order, and each person's colour
 * (the --c colours in turn) is the colour of their cursor.
 */
export const TEAM = [
  { name: "Aws AlTamimi" }, { name: "Taha Ababneh" }, { name: "Yaman Ababneh" },
  { name: "Dana Jo" }, { name: "Mohammed Aljamal" }, { name: "Rayyan Aljamal" },
];

/**
 * In his words — every line here is real: his own quality bar, his club's motto, and the credit line he puts on
 * every site he ships. No invented testimonials.
 */
export const QUOTES = [
  { text: "Make sure that you don't give me anything but the best you can do.", who: "Rayyan Aljamal", role: "Full-stack developer", tone: 2 },
  { text: "We read more, think deeper, and build the future.", who: "Future Thinkers Club", role: "Club motto", tone: 4 },
  { text: "This site was built entirely by Rayyan Aljamal.", who: "Rayyan Aljamal", role: "On every site he ships", tone: 3 },
];

export const CONTACT = {
  big: ["Let's make", "something [lovely]."],
  line: "Tell me what you're making. I reply within a day, usually with too many ideas.",
  email: "rayanaljamal550@gmail.com",
  zone: "Asia/Amman",
  city: "My time",
  socials: [["GitHub", "https://github.com/rayanhhhgfy-cyber"], ["Telegram", "https://t.me/Rayyanall"], ["WhatsApp", "https://wa.me/962788809843"], ["Showroom", "https://rayyans-showroom.vercel.app"]],
};

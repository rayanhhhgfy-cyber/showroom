/**
 * Everything you'd change lives here: who he is, the words, and the crowd of coloured cursors that builds the
 * hero when the page opens. Colours are in globals.css (--c1 … --c6).
 * Every user-facing string has its Arabic next to it (`…Ar`); components pick the side with `pick(lang, en, ar)`.
 * Proper names (project names, client names, team first names, tool names, the email address) stay as they are.
 */
export const SITE = {
  logo: "rayyan.dev",
  title: "Rayyan Aljamal — full-stack developer building websites, apps and games",
  description: "Rayyan Aljamal is a full-stack developer from Jordan: websites, web apps, games and AI tools, built fast and shipped live.",
  /** the nav links: `id` is the section anchor, `en`/`ar` the label */
  nav: [
    { id: "work", en: "Work", ar: "الأعمال" },
    { id: "about", en: "About", ar: "عنّي" },
    { id: "services", en: "Services", ar: "الخدمات" },
    { id: "faq", en: "FAQ", ar: "الأسئلة الشائعة" },
    { id: "contact", en: "Contact", ar: "تواصل" },
  ],
  talk: "Say hello",
  talkAr: "قل مرحباً",
  /** his name: the first name is set huge behind him, the full name in the hello line */
  first: "Rayyan",
  firstAr: "ريان",
  name: "Rayyan Aljamal",
  nameAr: "ريان الجمل",
  hello: "Hi, I'm Rayyan",
  helloAr: "مرحباً، أنا ريان",
  /** the line under the hello; [brackets] put a word in a colour block, {braces} give it a highlighter mark */
  line: ["I build [websites]", "people {love to use.}"],
  lineAr: ["أبني [مواقع]", "{يحبها} الناس."],
  intro: "I build fast, bilingual web apps, POS systems, and custom software that help businesses in Jordan & MENA automate operations and grow.",
  introAr: "أبني مواقع وتطبيقات وأنظمة إدارة سريعة باللغتين العربية والإنجليزية تساعد الشركات في الأردن والمنطقة على أتمتة أعمالها وزيادة مبيعاتها.",
  primary: { label: "Start Your Project", labelAr: "ابدأ مشروعك", href: "https://wa.me/962788809843" },
  secondary: { label: "View Case Studies", labelAr: "استكشف المشاريع", href: "#case-studies" },
  trust: ["10+ Deployed Systems", "Native Arabic & English", "100% Code Ownership"],
  trustAr: ["+10 أنظمة منشورة", "عربي وإنجليزي أصلي", "ملكية كود 100%"],
  /** the comments pinned round him, like notes in a shared file (each in a cursor colour) */
  notes: ["Web apps", "Game dev", "AI tools"],
  notesAr: ["تطبيقات ويب", "تطوير ألعاب", "أدوات ذكاء اصطناعي"],
  available: "Open for new projects",
  availableAr: "متاح لمشاريع جديدة",
  /** the numbers, each counted up by a cursor (Western digits in both languages) */
  stats: [
    { value: 231, suffix: "+", label: "projects shipped", labelAr: "مشاريع منشورة" },
    { value: 2, suffix: "", label: "Roblox games live", labelAr: "ألعاب روبلوكس مباشرة" },
  ],
  /**
   * His portrait: a cut-out on a transparent background (PNG or WebP), about 1024 × 1536, waist up.
   * Leave it empty to show the drawn stand-in.
   */
  portrait: "/portrait.webp",
  version: "© 2026 Rayyan Aljamal",
  versionAr: "هذا الموقع بُني بالكامل بواسطة ريان الجمل",
  /** the people in the avatar stack (initials) */
  team: ["AA", "TA", "YA", "DJ", "MA", "RA"],
  /** how many cursors build the hero, and how many layers the status counts */
  agents: 20,
  layers: 248,
};

/** the names in the moving strip under the hero — his projects and clients */
export const CLIENTS = ["Zayra", "Nabtan", "Athar", "Echolog", "Snoot", "Strata", "Baro", "Gesso", "Scorch", "Gravity", "Nashmi", "Qassimha", "Racket Lab", "Future Thinkers", "Carmen", "Jarvis", "Shanab", "Tall Order", "Tumble", "Kerb", "Vesper", "Interview Copilot", "Blue Lens", "Telegram File Uploader", "SkillGuard", "MetaLens", "Daftari", "Aqari"];

/**
 * The work grid — all 43 projects from his showroom, in showroom order. `img` is a cover in public/work/
 * (3:2 works best; leave it empty for a colour stand-in), `tone` is the colour behind it (1–6, the --c
 * colours), `kind` the filter it sits under ("Web App" | "Store" | "AI"), `url` the live site.
 * The card shows the category only — no year.
 */
export const WORK = [
  { id: "zayra", name: "ZAYRA زايرا", kind: "Store", what: "Kuwaiti perfume house site built around three scent scenes — Azure Wadi, Golden Wadi and Ruby Moon: move between fragrance worlds, explore each scent's layers and ingredients, try the spray, and pick your perfume", whatAr: "موقع دار عطور كويتية مبني حول ثلاثة مشاهد عطرية — وادي الأزرق ووادي الذهب وقمر ياقوتي: تنقّل بين عوالم العطور، استكشف طبقات كل عطر ومكوّناته، جرّب الرشّة، واختر عطرك", tone: 6, img: "/work/zayra.svg", url: "https://zayra-kuwait.vercel.app" },
  { id: "nabtan", name: "NABTAN نبتان", kind: "Web App", what: "Agricultural solutions for Jordanian farmers from seed to harvest: seed selection, irrigation network design, aerial survey and harvesting, with an irrigation-duration calculator and a wheat-season journey", whatAr: "حلول زراعية للمزارع الأردني من البذرة إلى الحصاد: اختيار البذور وتصميم شبكات الريّ والمسح الجوي والحصاد، مع حاسبة لمدة الريّ ورحلة موسم القمح", tone: 4, img: "/work/nabtan.svg", url: "https://nabtan-agri.vercel.app" },
  { id: "athar", name: "ATHAR أثر", kind: "Web App", what: "An immersive bilingual digital museum of Petra, Wadi Rum and Amman — stone, silence and life, explored entirely by scrolling through chapters of Jordan's heritage", whatAr: "متحف رقمي غامر ثنائي اللغة للبتراء ووادي رم وعمّان — حجر وصمت وحياة، يُستكشف بالتمرير عبر فصول من تراث الأردن", tone: 3, img: "/work/athar.svg", url: "https://athar-stone-silence.vercel.app" },
  { id: "echolog", name: "Echolog", kind: "Web App", what: "Personal sonic archive for voice memories: record real microphone clips in the browser or run the visual simulation, save them to a session library with category filters, journey chapters and soundscape studies", whatAr: "أرشيف صوتي شخصي للذكريات الصوتية: سجّل مقاطع حقيقية بالميكروفون داخل المتصفح أو شغّل المحاكاة البصرية، واحفظها بمكتبة الجلسة مع فلاتر تصنيفات وفصول رحلة ودراسات صوتية", tone: 2, img: "/work/echolog.svg", url: "https://echolog-voice-journal.vercel.app" },
  { id: "snoot", name: "Snoot", kind: "Web App", what: "Neighbourhood vet clinic where scrolling walks a stethoscope along Frank the dachshund, nose to tail: six check-up chapters with ECG, boopable nose, species tabs, pet plans with monthly/yearly pricing, live open-now sign and a working booking form", whatAr: "عيادة بيطرية يمشي فيها التمرير بسماعة الطبيب على فرانك كلب الداشهند من الأنف للذيل: ستة فصول فحص مع تخطيط قلب، أنف قابل للبووب، تبويبات أنواع، خطط حيوانات بأسعار شهرية وسنوية، لافتة مفتوح الآن حية ونموذج حجز شغال", tone: 4, img: "/work/snoot.svg", url: "https://snoot-vet-clinic.vercel.app" },
  { id: "strata", name: "Strata", kind: "Store", what: "Contemporary ceramic vessels storefront: sculptural Vessel No. 01, three finishes (Limestone, Volcanic, Terracotta), craft and collection story, and a working inquiry dialog", whatAr: "متجر أواني سيراميك معاصرة: الإناء رقم 01 النحتي، ثلاث تشطيبات (حجر جيري وبركاني وطيني)، قصة الحرفة والمجموعة، ونافذة استفسار شغالة", tone: 2, img: "/work/strata.svg", url: "https://strata-ceramics.vercel.app" },
  { id: "baro", name: "Baro", kind: "Store", what: "Dual-boiler espresso machine storefront: interactive shot profiler with roast presets and live extraction telemetry, finish and accessory configurator with live pricing, engineering tour, comparison table, owner reviews, FAQ, bag drawer and cash-on-delivery checkout", whatAr: "متجر ماكينة إسبريسو بغلايتين: محلل شوت تفاعلي بإعدادات تحميص وقياسات استخلاص مباشرة، مهيئ تشطيبات وإكسسوارات بسعر مباشر، جولة هندسية، جدول مقارنة، آراء مالكين، أسئلة شائعة، سلة منزلقة ودفع عند الاستلام", tone: 2, img: "/work/baro.svg", url: "https://baro-espresso.vercel.app" },
  { id: "gesso", name: "Gesso", kind: "Store", what: "A walk-through 3D art-print shop: scroll, drag or swipe round a ring-shaped gallery hall lit only by brass picture lamps, step up to any of 36 prints in three rooms, choose size A3 to A1 and frame with live pricing, then add to bag and check out", whatAr: "متجر مطبوعات فنية ثلاثي الأبعاد تمشي فيه: مرّر أو اسحب أو امسح حول قاعة معرض دائرية مضاءة فقط بمصابيح صور نحاسية، اقترب من أي من 36 مطبوعة في ثلاث غرف، اختر المقاس من A3 إلى A1 والإطار بسعر مباشر، ثم أضف للسلة وأتمم الطلب", tone: 3, img: "/work/gesso.svg", url: "https://gesso-gallery.vercel.app" },
  { id: "scorch", name: "SCORCH", kind: "Store", what: "Small-batch hot sauce store where every flavour floods the screen in its own colour: five sauces, counted Scoville heat gauge, bundles, recipes, a persistent basket and checkout", whatAr: "متجر صوص حار بدفعات صغيرة، كل نكهة تغمر الشاشة بلونها: خمس صوصات، مقياس حرارة سكوفيل بعدّاد، باقات، وصفات، سلة محفوظة وإتمام طلب", tone: 2, img: "/work/scorch.svg", url: "https://scorch-hot-sauce.vercel.app" },
  { id: "gravity", name: "GRAVITY", kind: "Web App", what: "A studio website that is one long flight: an astronaut floats among rocks and rings of light, scroll to fly past three projects hung in space and two studio statements into a burst of light with the contact line, rocks move away from your pointer, and a rail jumps to any stop", whatAr: "موقع استوديو عبارة عن رحلة طيران طويلة: رائد فضاء يطفو بين الصخور وحلقات الضوء، مرّر لتطير بجانب ثلاثة مشاريع معلقة في الفضاء وبيانين عن الاستوديو حتى انفجار ضوء فيه سطر التواصل، والصخور تبتعد عن مؤشرك، وشريط تنقل يقفز لأي محطة", tone: 6, img: "/work/gravity.svg", url: "https://gravity-studio-tau.vercel.app" },
  { id: "nashmi", name: "NASHMI نشمي", kind: "Store", what: "E-commerce store for the Jordanian sports clothing brand Nashmi: Arabic and English storefront, sizes S to XXL, cart and checkout with delivery across Jordan, admin panel for products and orders, powered by a Turso database", whatAr: "متجر إلكتروني لعلامة نشمي الأردنية للملابس الرياضية: واجهة بالعربية والإنجليزية، مقاسات من S إلى XXL، سلة وطلب مع توصيل لكل الأردن، لوحة تحكم للمنتجات والطلبات، وقاعدة بيانات Turso", tone: 2, img: "/work/nashmi.svg", url: "https://nashmi-store.vercel.app" },
  { id: "qassimha", name: "Qassimha قسّمها", kind: "Web App", what: "Arabic trip-expense splitter PWA in Jordanian dinars — shared, personal and paid-for expenses, exact fils math, fewest-transfer settlement with explanations, works offline", whatAr: "تطبيق عربي لتقسيم مصاريف الطلعات بالدينار الأردني — مشترك وشخصي ودفع عن غيرك، حساب دقيق بالفلس، تسوية بأقل تحويلات مع شرح، ويعمل بدون إنترنت", tone: 1, img: "/work/qassimha.svg", url: "https://qassimha-arena.vercel.app" },
  { id: "halden", name: "HALDEN Tempo 01", kind: "Web App", what: "A luxury automatic watch you take apart by scrolling — brushed steel modelled entirely in code, set to your own time and date, exploded movement layers, drag to rotate, and dial colours you pick before enquiring", whatAr: "ساعة أوتوماتيكية فاخرة تفككها بالتمرير — فولاذ مصقول مرسوم بالكود بالكامل، مضبوطة على وقتك وتاريخك، طبقات حركة منفصلة، اسحب لتدويرها، وألوان ميناء تختارها قبل الاستفسار", tone: 3, img: "/work/halden.svg", url: "https://halden-tempo-01.vercel.app" },
  { id: "daftari", name: "Daftari دفتري", kind: "Web App", what: "Arabic invoicing and accounting for Jordanian small businesses — invoices with 16% VAT, clients, expenses, profit reports", whatAr: "فواتير ومحاسبة بالعربية للأعمال الصغيرة بالأردن — فواتير بضريبة 16٪، عملاء، مصاريف، وتقارير أرباح", tone: 3, img: "/work/daftari.jpg", url: "https://daftari-one.vercel.app" },
  { id: "aqari", name: "Aqari عقاري", kind: "Web App", what: "Arabic real-estate platform for Jordan — 20 listings across Amman, Irbid, Aqaba and Zarqa, filters, mortgage calculator, add your property", whatAr: "منصة عقارات عربية للأردن — 20 إعلاناً بعمان وإربد والعقبة والزرقاء، فلاتر، حاسبة تمويل، وأضف عقارك", tone: 4, img: "/work/aqari.jpg", url: "https://aqari-blue-beta.vercel.app" },
  { id: "skillguard", name: "SkillGuard", kind: "AI", what: "Scans AI agent skills for malware before you install them — static rules plus optional AI, nothing executed, nothing stored", whatAr: "يفحص سكيلات وكلاء الذكاء الاصطناعي من البرمجيات الخبيثة قبل تثبيتها — قواعد ثابتة وذكاء اصطناعي اختياري، بدون تنفيذ وبدون حفظ", tone: 5, img: "/work/skillguard.jpg", url: "https://skillguard-eight.vercel.app" },
  { id: "metalens", name: "MetaLens", kind: "Web App", what: "Reads any photo's hidden metadata — EXIF, GPS, camera settings — entirely in your browser, and strips it for a clean copy", whatAr: "يقرأ البيانات المخفية لأي صورة — EXIF والموقع وإعدادات الكاميرا — داخل متصفحك بالكامل، ويمسحها لنسخة نظيفة", tone: 6, img: "/work/metalens.jpg", url: "https://metalens-alpha.vercel.app" },
  { id: "gathering-hub", name: "Gathering Hub", kind: "Web App", what: "21 party games for friends and family, played together on one phone", whatAr: "21 لعبة جماعية للأصدقاء والعائلة، تُلعب معاً على هاتف واحد", tone: 1, img: "/work/gathering-hub.jpg", url: "https://gatheringhub.vercel.app" },
  { id: "konoz-bag", name: "Konoz Bag", kind: "Store", what: "An online shop for stylish, premium bags", whatAr: "متجر إلكتروني للحقائب الأنيقة والفاخرة", tone: 2, img: "/work/konoz-bag.jpg", url: "https://konoz-bag.vercel.app" },
  { id: "quran-recitings", name: "Quran Recitations", kind: "Web App", what: "Quran memorization and review, with recitation playback and a plan", whatAr: "حفظ ومراجعة القرآن الكريم، مع تشغيل التلاوات وخطة حفظ", tone: 3, img: "/work/quran-recitings.jpg", url: "https://quran-recitings.vercel.app" },
  { id: "un-lab", name: "UN Lab", kind: "Web App", what: "An interactive science lab: reactions, periodic table, 20 chemistry calculators", whatAr: "مختبر علوم تفاعلي: تفاعلات وجدول دوري و20 حاسبة كيميائية", tone: 4, img: "/work/un-lab.jpg", url: "https://un-lab.vercel.app" },
  { id: "pos-rayyan", name: "POS Rayyan", kind: "Web App", what: "A point-of-sale system: sales, inventory and real-time reporting", whatAr: "نظام نقاط بيع: مبيعات ومخزون وتقارير فورية", tone: 5, img: "/work/pos-rayyan.jpg", url: "https://pos-rayyan.vercel.app" },
  { id: "resume-creator", name: "Resume Creator", kind: "Web App", what: "A resume builder with templates, live preview and PDF export", whatAr: "أداة لإنشاء السيرة الذاتية بقوالب ومعاينة مباشرة وتصدير PDF", tone: 6, img: "/work/resume-creator.jpg", url: "https://resume-creator2.vercel.app" },
  { id: "iq-test", name: "IQ Test", kind: "Web App", what: "Timed quizzes and logic puzzles with an instant score", whatAr: "اختبارات موقوتة وألغاز منطقية مع نتيجة فورية", tone: 1, img: "/work/iq-test.jpg", url: "https://IQ-test121.vercel.app" },
  { id: "noda-websitebuilding", name: "Noda Website Building", kind: "Web App", what: "A website builder with a drag-and-drop interface", whatAr: "منصة لبناء المواقع بواجهة سحب وإفلات", tone: 2, img: "/work/noda-websitebuilding.jpg", url: "https://noda-websitebuilding.vercel.app" },
  { id: "rayyanaljamal", name: "Rayyan Aljamal", kind: "Web App", what: "A bilingual personal portfolio and services site", whatAr: "موقع شخصي ثنائي اللغة لعرض الأعمال والخدمات", tone: 3, img: "/work/rayyanaljamal.jpg", url: "https://rayyanaljamal.vercel.app" },
  { id: "karkabeh", name: "Karkabeh", kind: "Web App", what: "A demo site built to show design and functionality", whatAr: "موقع تجريبي بُني لعرض التصميم والوظائف", tone: 4, img: "/work/karkabeh.jpg", url: "https://karkabeh.vercel.app" },
  { id: "auradirectory", name: "AuraDirectory", kind: "Web App", what: "A verified web directory and search engine for tools and sites", whatAr: "دليل ويب موثوق ومحرك بحث لاكتشاف الأدوات والمواقع", tone: 5, img: "/work/auradirectory.jpg", url: "https://auradirectory.vercel.app" },
  { id: "qr-code-generator", name: "QR Code Generator", kind: "Web App", what: "Create, save, manage and edit custom QR codes", whatAr: "إنشاء وحفظ وإدارة وتعديل رموز QR مخصصة", tone: 6, img: "/work/qr-code-generator.jpg", url: "https://qr-code-generator-drab-theta.vercel.app" },
  { id: "halal-currency", name: "Halal Currency", kind: "Web App", what: "Crypto prices and market caps, with a Shariah ruling for each coin", whatAr: "أسعار العملات الرقمية وقيمتها السوقية، مع الحكم الشرعي لكل عملة", tone: 1, img: "/work/halal-currency.jpg", url: "https://halal-currency.vercel.app" },
  { id: "school-attendance", name: "School Attendance", kind: "Web App", what: "Attendance by period, timetables, and instant alerts to parents", whatAr: "حضور حسب الحصة وجداول وتنبيهات فورية لأولياء الأمور", tone: 2, img: "/work/school-attendance.jpg", url: "https://school-attendance-woad.vercel.app" },
  { id: "racket-lab", name: "Racket Lab", kind: "Store", what: "A padel racket store for a Jordanian shop, prices in JOD, COD across Jordan", whatAr: "متجر مضارب بادل لمتجر أردني، بالدينار والدفع عند الاستلام", tone: 3, img: "/work/racket-lab.jpg", url: "https://racket-lab-jo.com" },
  { id: "future-thinkers", name: "Future Thinkers", kind: "Web App", what: "The club site for Jordanian students who read more and think deeper", whatAr: "موقع النادي للطلاب الأردنيين الذين يقرؤون أكثر ويفكرون أعمق", tone: 4, img: "/work/future-thinkers.jpg", url: "https://f-thinkers.vercel.app" },
  { id: "loot", name: "Loot Radar", kind: "Web App", what: "Tracks free games and giveaways across PC, PlayStation, Xbox and Switch", whatAr: "يتتبع الألعاب المجانية والعروض على PC وPlayStation وXbox وSwitch", tone: 5, img: "/work/loot.jpg", url: "https://loot-free.vercel.app" },
  { id: "salaty", name: "Salaty Game Hall Management", kind: "Web App", what: "POS and management for billiard and PlayStation game halls, in Arabic", whatAr: "نقاط بيع وإدارة لصالات البلياردو والبلايستيشن، بالعربية", tone: 6, img: "/work/salaty.jpg", url: "https://salaty-app.vercel.app" },
  { id: "noor", name: "NOOR Quran Recitation App", kind: "Web App", what: "Quran recitation and memorization: 114 surahs, eight reciters, prayer times", whatAr: "تلاوة وحفظ القرآن: 114 سورة وثمانية قرّاء ومواقيت صلاة", tone: 1, img: "/work/noor.jpg", url: "https://noor-two-blond.vercel.app" },
  { id: "tall-order", name: "Tall Order", kind: "Store", what: "A burger bar site with booking, in English and Arabic", whatAr: "موقع بار برجر مع حجز، بالعربية والإنجليزية", tone: 2, img: "/work/tall-order.jpg", url: "https://tall-order-burger-bar.vercel.app" },
  { id: "tumble", name: "Tumble", kind: "Store", what: "A coffee shop site with a working roast shop, in English and Arabic", whatAr: "موقع محمصة قهوة مع متجر تحميص يعمل، بالعربية والإنجليزية", tone: 3, img: "/work/tumble.jpg", url: "https://tumble-coffee-animation.vercel.app" },
  { id: "kerb", name: "Kerb", kind: "Store", what: "A sneaker store with a loud, modern look", whatAr: "متجر أحذية رياضية بمظهر جريء وعصري", tone: 4, img: "/work/kerb.jpg", url: "https://kerb-sneaker-store.vercel.app" },
  { id: "vesper", name: "Vesper", kind: "Web App", what: "A luxury watch maison site: viewing reservations and anatomy studies", whatAr: "موقع دار ساعات فاخرة: حجوزات معاينة ودراسات تشريحية", tone: 5, img: "/work/vesper.jpg", url: "https://vesper-web-development.vercel.app" },
  { id: "interview-copilot", name: "Interview Copilot", kind: "AI", what: "An Arabic AI interview coach that listens, transcribes and grades you", whatAr: "مدرب مقابلات بالذكاء الاصطناعي يستمع ويفرّغ ويقيّم", tone: 6, img: "/work/interview-copilot.jpg", url: "https://arabic-ai-interview-assistant.vercel.app" },
  { id: "blue-lens", name: "Blue Lens", kind: "Web App", what: "A marketing agency site for Blue Lens International, Kuwait — free diagnosis, services and the founder's story", whatAr: "موقع وكالة تسويق لبلولنس إنترناشونال في الكويت — تشخيص مجاني وخدمات وقصة المؤسس", tone: 1, img: "/work/bluelens.jpg", url: "https://bluelens-offcut.vercel.app" },
  { id: "telegram-file-uploader", name: "Telegram File Uploader", kind: "Web App", what: "Your files, stored on Telegram — one 32-character code opens them on any device", whatAr: "ملفاتك مخزّنة على تيليجرام، يفتحها رمز واحد من 32 خانة على أي جهاز", tone: 2, img: "/work/telegram-file-uploader.jpg", url: "https://telegram-file-uploader-sepia.vercel.app" },
];
export const FILTERS = ["All", "Web App", "Store", "AI"];

/** about him: the photo, the lead, a few facts and the tools he lives in */
export const ABOUT = {
  photo: "/about.jpg",
  lead: "I'm Rayyan. I build websites and never stopped. Today I build full-stack web apps, games and AI tools for clients in Jordan and beyond — from the first idea to the live link.",
  leadAr: "أنا ريان الجمل أبني المواقع الإلكترونية بدون توقف وهسا الحمد لله ببني تطبيقات ،مواقع إلكترونيه ، ألعاب ، أدوات ذكاء اصطناعي ،منظومات كاملة لعملاء داخل الأردن وخارجة",
  facts: [
    ["Based in", "Irbid, Jordan", "مقيم في", "إربد، الأردن"],
    ["Speaks", "Arabic · English", "أتكلم", "العربية · الإنجليزية"],
  ],
  tools: ["Next.js", "React", "React Native", "TypeScript", "Node.js", "Roblox Studio", "Figma"],
};

/** what he does: one colour tile each */
export const SERVICES = [
  { title: "Websites", titleAr: "مواقع", text: "Sites that feel as good as they look, built to launch.", textAr: "مواقع تبدو رائعة وتعمل بشكل أروع، جاهزة للإطلاق.", items: ["Web design", "Next.js", "Landing pages"], itemsAr: ["تصميم ويب", "Next.js", "صفحات هبوط"], tone: 2 },
  { title: "Web apps", titleAr: "تطبيقات ويب", text: "Full-stack apps with real backends, auth and data.", textAr: "تطبيقات متكاملة بخوادم حقيقية ومصادقة وبيانات.", items: ["Next.js", "APIs", "Databases"], itemsAr: ["Next.js", "واجهات برمجية", "قواعد بيانات"], tone: 1 },
  { title: "Games", titleAr: "ألعاب", text: "Roblox games with real systems, economies and playtests.", textAr: "ألعاب روبلوكس بأنظمة واقتصادات واختبارات لعب حقيقية.", items: ["Roblox Studio", "Luau", "Live ops"], itemsAr: ["Roblox Studio", "Luau", "تشغيل مباشر"], tone: 4 },
  { title: "AI tools", titleAr: "أدوات ذكاء اصطناعي", text: "AI features that actually work: chat, voice and vision.", textAr: "مزايا ذكاء اصطناعي تعمل فعلاً: محادثة وصوت ورؤية.", items: ["Chatbots", "Voice", "Vision"], itemsAr: ["روبوتات محادثة", "صوت", "رؤية"], tone: 3 },
];

/** how a project with him goes, one card per step on the sideways track */
export const STEPS = [
  { title: "Say hello", titleAr: "قل مرحباً", text: "Tell me what you're making. We talk for half an hour and I send you a plan and a price the same week.", textAr: "أخبرني بما تصنعه. نتحدث نصف ساعة وأرسل لك خطة وسعراً في الأسبوع نفسه.", out: "Call · Plan · Quote", outAr: "مكالمة · خطة · عرض سعر", tone: 5 },
  { title: "Explore", titleAr: "استكشاف", text: "We sketch the idea together — pages, features and data — and pick the stack that fits it best.", textAr: "نرسم الفكرة معاً — الصفحات والمزايا والبيانات — ونختار التقنية الأنسب لها.", out: "Sketches · Stack", outAr: "رسومات · تقنية", tone: 6 },
  { title: "Make", titleAr: "التنفيذ", text: "The chosen idea made real: site, app or game, with you watching it come together live.", textAr: "تحويل الفكرة المختارة إلى واقع: موقع أو تطبيق أو لعبة، وأنت تشاهدها تتكون أمامك.", out: "Site · App · Game", outAr: "موقع · تطبيق · لعبة", tone: 2 },
  { title: "Launch", titleAr: "الإطلاق", text: "Every file, a simple guide and a launch-day checklist. I stay on call for the first month.", textAr: "كل الملفات، ودليل بسيط، وقائمة تحقق ليوم الإطلاق. وأبقى متاحاً للشهر الأول.", out: "Files · Guide · Launch", outAr: "ملفات · دليل · إطلاق", tone: 1 },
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
 * every site he ships. No invented testimonials. The Arabic lines are the originals, not translations.
 */
export const QUOTES = [
  { text: "Make sure that you don't give me anything but the best you can do.", textAr: "تأكد أنك لا تعطيني إلا أفضل ما تستطيع.", who: "Rayyan Aljamal", whoAr: "ريان الجمل", role: "Full-stack developer", roleAr: "مطوّر متكامل", tone: 2 },
  { text: "We read more, think deeper, and build the future.", textAr: "«نقرأ أكثر، نفكر أعمق، ونصنع المستقبل»", who: "Future Thinkers Club", whoAr: "نادي مفكري المستقبل", role: "Club motto", roleAr: "شعار النادي", tone: 4 },
  { text: "This site was built entirely by Rayyan Aljamal.", textAr: "«هذا الموقع بُني بالكامل بواسطة ريان الجمل»", who: "Rayyan Aljamal", whoAr: "ريان الجمل", role: "On every site he ships", roleAr: "على كل موقع ينشره", tone: 3 },
];

/**
 * Frequently asked questions, in both languages. Every answer is a fact
 * already stated elsewhere on the site (services, process, contact) — no
 * price is promised here: each project is quoted on its own.
 */
export const FAQ = [
  { q: "Do I own the code, domain and database?", qAr: "هل أملك الكود والدومين وقاعدة البيانات؟", a: "Yes — 100% source code, domain, and database ownership is yours upon final payment.", aAr: "نعم — ملكية الكود المصدري والدومين وقاعدة البيانات 100% لك عند الدفع النهائي." },
  { q: "What support do I get after launch?", qAr: "ما الدعم بعد الإطلاق؟", a: "A 30-day free post-launch bug-fix warranty, with optional maintenance plans after that.", aAr: "ضمان إصلاح أخطاء مجاني لمدة 30 يوماً بعد الإطلاق، مع خطط صيانة اختيارية بعد ذلك." },
  { q: "Which integrations do you support?", qAr: "ما التكاملات التي تدعمها؟", a: "Local and international integrations including WhatsApp API, payment gateways, and full Arabic RTL / English LTR.", aAr: "تكاملات محلية ودولية تشمل واتساب API وبوابات الدفع ودعماً كاملاً للعربية RTL والإنجليزية LTR." },
  { q: "How do workflow and payments work?", qAr: "كيف يسير العمل والدفع؟", a: "Milestone-based: we agree scope and timeline first, you review each stage, and payment follows completed milestones.", aAr: "على مراحل: نتفق على النطاق والمدة أولاً، تراجع كل مرحلة، والدفع يتبع المراحل المنجزة." },
  { q: "What do you build?", qAr: "ماذا تبني؟", a: "Business websites, web apps and dashboards, e-commerce and POS systems, and landing pages.", aAr: "مواقع أعمال، وتطبيقات ويب ولوحات تحكم، ومتاجر إلكترونية وأنظمة نقاط بيع، وصفحات هبوط." },
  { q: "How much does a website cost?", qAr: "كم يكلف الموقع؟", a: "Every project is priced on its own. Tell me what you're making and I'll send you a plan and a price the same week — the quote is free.", aAr: "كل مشروع له سعره الخاص. أخبرني بما تصنعه وسأرسل لك خطة وسعراً في الأسبوع نفسه — والعرض مجاني." },
  { q: "Where are you based?", qAr: "أين تقيم؟", a: "Irbid, Jordan — and I work with clients worldwide, in Arabic and English.", aAr: "في إربد، الأردن — وأعمل مع عملاء حول العالم، بالعربية والإنجليزية." },
  { q: "What do you build with?", qAr: "بماذا تبني؟", a: "Next.js, React, React Native, TypeScript, Tailwind CSS, Node.js, PostgreSQL, Prisma and MongoDB — plus Roblox Studio and Luau for games.", aAr: "Next.js وReact وReact Native وTypeScript وTailwind CSS وNode.js وPostgreSQL وPrisma وMongoDB — إضافة إلى Roblox Studio وLuau للألعاب." },
  { q: "How do we start?", qAr: "كيف نبدأ؟", a: "Message me on WhatsApp (+962 788 809 843) or Telegram (@Rayyanall), or use the contact form below. We talk for half an hour and I send you a plan and a price the same week.", aAr: "راسلني على واتساب (+962 788 809 843) أو تيليجرام (@Rayyanall)، أو استخدم نموذج التواصل أدناه. نتحدث نصف ساعة وأرسل لك خطة وسعراً في الأسبوع نفسه." },
  { q: "Do you work with clients outside Jordan?", qAr: "هل تعمل مع عملاء خارج الأردن؟", a: "Yes — I work with clients anywhere in the world, in Arabic and English.", aAr: "نعم — أعمل مع عملاء في أي مكان في العالم، بالعربية والإنجليزية." },
];

export const CONTACT = {
  big: ["Let's make", "something [lovely]."],
  bigAr: ["لنصنع", "شيئاً [جميلاً]."],
  line: "Tell me what you're making. I reply within a day, usually with too many ideas.",
  lineAr: "أخبرني بما تصنعه. أرد خلال يوم، وغالباً بأفكار أكثر مما تحتاج.",
  email: "rayanaljamal550@gmail.com",
  zone: "Asia/Amman",
  city: "My time",
  cityAr: "وقتي",
  socials: [["LinkedIn", "https://www.linkedin.com/in/rayan-al-jamal-2087963a8/"], ["GitHub", "https://github.com/rayanhhhgfy-cyber"], ["WhatsApp", "https://wa.me/962788809843"], ["Telegram", "https://t.me/Rayyanall"]],
};

export const CASES = [
  { id:"salaty", status:"Live System", statusAr:"نظام مباشر", problem:"Game halls tracked tables, time and sales by hand.", problemAr:"صالات الألعاب كانت تتابع الطاولات والوقت والمبيعات يدوياً.", solution:"Arabic POS and hall management in one system.", solutionAr:"نقاط بيع وإدارة صالة بالعربية في نظام واحد.", impact:"Faster billing and clear daily totals.", impactAr:"فوترة أسرع ومجاميع يومية واضحة.", stack:["Next.js","POS","Arabic RTL"] },
  { id:"school-attendance", status:"Live System", statusAr:"نظام مباشر", problem:"Attendance by period was slow to record and share.", problemAr:"تسجيل الحضور حسب الحصة ومشاركته كان بطيئاً.", solution:"Period attendance, timetables and instant parent alerts.", solutionAr:"حضور حسب الحصة وجداول وتنبيهات فورية لأولياء الأمور.", impact:"Parents notified instantly, less admin work.", impactAr:"إشعار فوري للأهل وعمل إداري أقل.", stack:["Next.js","Alerts","Timetables"] },
  { id:"pos-rayyan", status:"Interactive Demo", statusAr:"عرض تفاعلي", problem:"Small shops need billing and stock without heavy software.", problemAr:"المحلات الصغيرة تحتاج فوترة ومخزوناً بدون برامج ثقيلة.", solution:"Point of sale with inventory and real-time reporting.", solutionAr:"نقاط بيع مع مخزون وتقارير فورية.", impact:"Zero-latency billing and live stock view.", impactAr:"فوترة بدون تأخير وعرض مخزون مباشر.", stack:["React","Inventory","Reports"] },
  { id:"future-thinkers", status:"Live System", statusAr:"نظام مباشر", problem:"A student reading club needed one home online.", problemAr:"نادي قراءة طلابي احتاج مقراً واحداً على الإنترنت.", solution:"Bilingual club site presenting activities and identity.", solutionAr:"موقع نادٍ ثنائي اللغة يعرض الأنشطة والهوية.", impact:"A clear public face for members and parents.", impactAr:"واجهة عامة واضحة للأعضاء والأهل.", stack:["Next.js","Bilingual","SEO"] },
  { id:"noor", status:"Live System", statusAr:"نظام مباشر", problem:"Readers wanted recitation, memorization and prayer times together.", problemAr:"القراء أرادوا التلاوة والحفظ ومواقيت الصلاة معاً.", solution:"114 surahs, eight reciters and prayer times in one app.", solutionAr:"114 سورة وثمانية قراء ومواقيت صلاة في تطبيق واحد.", impact:"Everything for daily reading in one place.", impactAr:"كل ما يحتاجه القارئ يومياً في مكان واحد.", stack:["React","Audio","Prayer times"] },
];
export const PACKAGES = [
  { title:"Business Website", titleAr:"موقع تعريفي", best:"Best for local businesses & clinics", bestAr:"الأفضل للأعمال المحلية والعيادات", time:"5–10 Days", timeAr:"5–10 أيام", items:["Bilingual responsive UI","SEO","WhatsApp integration"], itemsAr:["واجهة متجاوبة بلغتين","تحسين محركات البحث","تكامل واتساب"], tone:2 },
  { title:"E-Commerce Store", titleAr:"متجر إلكتروني", best:"Best for retail brands", bestAr:"الأفضل لعلامات التجزئة", time:"2–3 Weeks", timeAr:"2–3 أسابيع", items:["Product catalog & cart","Payment gateway setup","Admin dashboard"], itemsAr:["كتالوج منتجات وسلة","إعداد بوابة دفع","لوحة تحكم"], tone:1 },
  { title:"Custom Web App", titleAr:"نظام أو تطبيق مخصص", best:"Best for SaaS, POS & booking systems", bestAr:"الأفضل لأنظمة SaaS ونقاط البيع والحجز", time:"3–6 Weeks", timeAr:"3–6 أسابيع", items:["Custom database & user roles","Reports","AI/API integrations"], itemsAr:["قاعدة بيانات مخصصة وصلاحيات","تقارير","تكاملات ذكاء اصطناعي وAPI"], tone:4 },
];
export const TESTIMONIALS = [1,2,3].map((n)=>({ quote:"Client review coming soon — this space is reserved for a verified testimonial.", quoteAr:"رأي عميل قادم قريباً — هذا المكان محجوز لشهادة موثقة.", name:`Client Name ${n}`, nameAr:`اسم العميل ${n}`, role:"Role / Company", roleAr:"الدور / الشركة" }));

/**
 * Single source of truth for every word on the site.
 *
 * Contact details, programme names/ages and session timings are transcribed
 * from the live tinytrovespreschool.in site. Everything else is newly written
 * for this rebuild — none of the inherited template copy ("Busy Bees",
 * "A lifetime of ChildCare start with us!", the find-replace artefact
 * "Preparing children for Tiny Troves through structured play") survives.
 *
 * VERIFY BEFORE LAUNCH: phone numbers, address and the free-trial policy.
 */

export const school = {
  name: "Tiny Troves",
  legalName: "Tiny Troves Preschool",
  tagline: "A little world for big imaginations.",
  ages: "2 to 6 years",
  email: "tinytrovespreschool@gmail.com",
  phones: ["+91 89714 98214", "+91 91088 76006"],
  whatsapp: "919108876006",
  address: {
    lines: [
      "Sai Prashant Enclave, #298 Palm Grove Apartment",
      "Main Road, Naganayakanahalli",
      "Marasur Post, Anekal",
    ],
    city: "Bengaluru",
    pin: "562106",
  },
  hours: [
    { days: "Monday – Saturday", time: "8:30 am – 5:00 pm" },
    { days: "Sunday", time: "Closed" },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com/tinytroves_preschool/" },
    { label: "Facebook", href: "https://facebook.com/tinytrovespreschool/" },
  ],
} as const;

export const nav = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#welcome" },
  { label: "Programs", href: "#programs" },
  { label: "Our Approach", href: "#approach" },
  { label: "Gallery", href: "#gallery" },
  { label: "Admissions", href: "#admissions" },
  { label: "Contact", href: "#contact" },
] as const;

/* ---------------------------------------------------------------- WELCOME */

export const philosophy = [
  {
    key: "play",
    label: "Play",
    icon: "ball",
    line: "Play is how a two-year-old does serious research.",
    body: "Sorting, stacking, pretending, negotiating — the games look simple. The thinking underneath them isn't.",
    tone: "coral",
  },
  {
    key: "explore",
    label: "Explore",
    icon: "leaf",
    line: "A puddle is a physics lesson nobody had to schedule.",
    body: "We keep the day open enough that curiosity has somewhere to go, and adults close enough to follow it.",
    tone: "sage",
  },
  {
    key: "create",
    label: "Create",
    icon: "brush",
    line: "We hang the messy paintings, not the neat ones.",
    body: "Art here isn't a craft template sent home to look impressive. It's a child deciding something and seeing it appear.",
    tone: "lilac",
  },
  {
    key: "connect",
    label: "Connect",
    icon: "puzzle",
    line: "The hardest thing in preschool is sharing the blue crayon.",
    body: "Small groups mean children practise waiting, asking and making up again — with a grown-up nearby who noticed.",
    tone: "sky",
  },
  {
    key: "grow",
    label: "Grow",
    icon: "plant",
    line: "One morning they hang up their own bag. That's the milestone.",
    body: "Independence is built in tiny, unglamorous repetitions until a child believes: I can do this myself.",
    tone: "yolk",
  },
] as const;

/* ------------------------------------------------------------ A DAY HERE */
/* Timings transcribed from the live site's session table. */

export const daySteps = [
  {
    time: "8:00 – 10:00 am",
    title: "Arrive & settle",
    kicker: "Early drop-off",
    body: "Shoes off, bag on the hook, a hello by name at the door. Mornings are slow on purpose — a child who arrives calm learns better all day.",
    sky: ["#FFE9C4", "#FFF7E8"],
    sun: 0.16,
  },
  {
    time: "10:30 am – 12:00 pm",
    title: "Explore & learn",
    kicker: "Morning session",
    body: "Circle time, then the room opens up — letters and numbers, water and sand, books, blocks and a great deal of negotiating over who gets the red one.",
    sky: ["#CFEAF8", "#FFF9EC"],
    sun: 0.42,
  },
  {
    time: "12:00 – 1:00 pm",
    title: "Lunch & little conversations",
    kicker: "Lunch",
    body: "Everyone eats together. Children serve themselves where they can, clear their own plate, and talk — mostly about dinosaurs.",
    sky: ["#BFE3F5", "#FFF4DE"],
    sun: 0.62,
  },
  {
    time: "2:00 – 4:00 pm",
    title: "Discover & play",
    kicker: "Afternoon session",
    body: "Outdoors when the weather allows: climbing, running, digging. Indoors: paint, music, dress-up and stories on the mat.",
    sky: ["#F8D9B0", "#FFEFD6"],
    sun: 0.82,
  },
  {
    time: "3:30 pm",
    title: "Home with a smile",
    kicker: "Full day care ends 3:30 pm",
    body: "A tidy-up song, a goodbye at the gate, and a short note to you about what your child actually did today — not a form letter.",
    sky: ["#F7C39A", "#FFE2C0"],
    sun: 0.95,
  },
] as const;

/* ------------------------------------------------------------- PROGRAMS */

export const programs = [
  {
    id: "toddler",
    name: "Toddler",
    verb: "Discover",
    age: "2 – 3 years",
    body: "First mornings away from home, taken gently. Sensory play, movement, songs, and the beginning of friendships.",
    milestones: ["Settling in happily", "Sensory & messy play", "First words with friends", "Simple routines"],
    tone: "coral",
  },
  {
    id: "nursery",
    name: "Nursery",
    verb: "Express",
    age: "3 – 4 years",
    body: "The talking years. Language, storytelling, colour and confidence — children start having opinions and the words to share them.",
    milestones: ["Vocabulary & storytelling", "Creative expression", "Playing alongside others", "Growing confidence"],
    tone: "yolk",
  },
  {
    id: "jrkg",
    name: "Jr. KG",
    verb: "Explore",
    age: "4 – 5 years",
    body: "Structured play meets early academics. Letters, numbers and patterns arrive through games, not worksheets.",
    milestones: ["Pre-reading & phonics", "Numbers & patterns", "Working in small groups", "Doing things unaided"],
    tone: "sage",
  },
  {
    id: "srkg",
    name: "Sr. KG",
    verb: "Grow",
    age: "5 – 6 years",
    body: "Getting ready for big school — reading, writing, focus and the quiet confidence to walk into a new classroom.",
    milestones: ["Reading & early writing", "Focus & follow-through", "Problem solving", "Ready for Grade 1"],
    tone: "sky",
  },
] as const;

/* ------------------------------------------------------------- APPROACH */

export const approach = [
  { key: "play", label: "Play", blurb: "Learn through curiosity.", detail: "Children choose, test and repeat. We watch what they reach for and build the next day around it." },
  { key: "create", label: "Create", blurb: "Express ideas through art and imagination.", detail: "Paint, clay, music, dress-up and cardboard. The point is the deciding, not the finished object." },
  { key: "explore", label: "Explore", blurb: "Discover the world around them.", detail: "Water, soil, seeds, magnets, weather. Questions are answered with 'let's find out' more often than with a fact." },
  { key: "connect", label: "Connect", blurb: "Build friendships and confidence.", detail: "Small groups, mixed play, and adults who coach children through the hard social moments instead of solving them." },
  { key: "grow", label: "Grow", blurb: "Develop independence and foundational skills.", detail: "Bags, buttons, plates and pencils. Literacy and numeracy grow inside routines a child can own." },
] as const;

/* --------------------------------------------------------- SAFETY & CARE */

export const care = [
  { title: "Secure environment", body: "A single supervised entry point, gated play areas, and a strict authorised-pick-up list. Nobody leaves with anyone we don't know." },
  { title: "Individual attention", body: "Teachers who know which child needs a minute alone and which one needs to be invited in — because the group is small enough to notice." },
  { title: "Healthy meals", body: "Freshly prepared, age-appropriate food with allergies recorded and respected. Children eat together, at a table, without a screen." },
  { title: "Experienced educators", body: "Early-years staff trained in child development and first aid, who talk to children at eye level and in a normal voice." },
  { title: "Small-class setting", body: "Deliberately limited group sizes. It is the single thing that makes everything else on this list actually true." },
] as const;

/* ------------------------------------------------- WHY PARENTS CHOOSE US */

export const parentQuestions = [
  { q: "Will my child feel comfortable?", a: "Settling in is a plan, not a hope. Short first days, a familiar face at the door, and your child's own hook and cubby from day one.", tone: "coral" },
  { q: "Will my child actually learn?", a: "Yes — through play, which is how children this age learn best. Literacy, numeracy and curiosity are built into the day, not bolted on as homework.", tone: "yolk" },
  { q: "Will someone notice when my child needs help?", a: "Small classes exist for exactly this. A quiet child, an off day or a skill that isn't clicking gets seen and mentioned to you.", tone: "sage" },
  { q: "Will my child make friends?", a: "Mixed and small-group play all day, with teachers who coach children through sharing, joining in and making up again.", tone: "lilac" },
  { q: "Will my child be safe?", a: "Supervised entry, gated outdoor areas, authorised pick-up only, trained staff and clean, child-height spaces checked daily.", tone: "sky" },
] as const;

/* ------------------------------------------------------- LITTLE MOMENTS */

export const littleMoments = [
  { first: "First painting", note: "The one where the sky is purple and that is correct." },
  { first: "First friendship", note: "Two children decide, without discussion, that they are a team." },
  { first: "First story", note: "Told from a book they cannot yet read, word-perfect from memory." },
  { first: "First performance", note: "One line, delivered to the back wall, at volume." },
  { first: "First independent activity", note: "Shoes on. Correct feet. Nobody asked." },
  { first: "First “I can do it!”", note: "The whole reason this school exists, in four words." },
] as const;

/* ------------------------------------------------------------ FACILITIES */

export const facilities = [
  { id: "learning", label: "Learning room", body: "Low shelves, open materials and a reading corner children can reach without asking an adult.", pos: { x: 76, y: 50 } },
  { id: "creative", label: "Creative studio", body: "Paint, clay, paper and music, kept out and available rather than saved for special occasions.", pos: { x: 24, y: 50 } },
  { id: "outdoor", label: "Outdoor play", body: "A gated, shaded play area for climbing, running and digging — daily, weather permitting.", pos: { x: 50, y: 16 } },
  { id: "meals", label: "Dining & meals", body: "A clean, bright space where children eat together and learn to serve and clear for themselves.", pos: { x: 50, y: 84 } },
  { id: "care", label: "Rest & care", body: "A quiet corner for a nap, a wobble or a cuddle, plus a first-aid trained adult always on site.", pos: { x: 50, y: 50 } },
] as const;

/* ------------------------------------------------------------ ADMISSIONS */

export const admissionSteps = [
  { n: 1, label: "Book a visit", body: "Pick a time that suits you. Weekday mornings show the school at its most honest." },
  { n: 2, label: "Meet the team", body: "Meet the educators who would actually be with your child every day." },
  { n: 3, label: "Explore the school", body: "Walk the rooms and the play area. Open-door policy — see it as it really is." },
  { n: 4, label: "Find the right program", body: "We'll talk through age, readiness and timings, and recommend honestly." },
  { n: 5, label: "Begin the journey", body: "A free trial session, then a settling-in plan built around your child." },
] as const;

/* ------------------------------------------------------------------- FAQ */

export const faqs = [
  { q: "What age groups do you accept?", a: "Children from 2 to 6 years, across four programs: Toddler (2–3), Nursery (3–4), Jr. KG (4–5) and Sr. KG (5–6)." },
  { q: "What are the school timings?", a: "The school is open Monday to Saturday, 8:30 am to 5:00 pm. Early drop-off runs 8:00–10:00 am, the morning session 10:30 am–12:00 pm, lunch 12:00–1:00 pm and the afternoon session 2:00–4:00 pm. Full day care runs 8:30 am to 3:30 pm." },
  { q: "Do you offer a trial session?", a: "Yes — we offer a free trial session so your child can spend real time in the classroom before you decide. Please call ahead so we can plan the day around them." },
  { q: "What does a typical day look like?", a: "Arrival and settling, circle time, a morning learning session, lunch together, an afternoon of outdoor and creative play, then tidy-up and home. The rhythm stays the same daily — young children rely on predictability." },
  { q: "How large are the classes?", a: "Deliberately small. Group sizes are capped so every child gets individual attention; we'll tell you the exact current numbers for your child's age group when you visit." },
  { q: "What programs are available?", a: "Toddler (2–3 years), Nursery (3–4 years), Jr. KG (4–5 years) and Sr. KG (5–6 years). Each builds on the last, from sensory exploration through to Grade 1 readiness." },
  { q: "What does my child need to bring?", a: "A water bottle, a spare set of clothes, and a bag they can carry themselves. We'll share a short, specific list for your child's program when you enrol." },
  { q: "How do you handle meals?", a: "Freshly prepared, age-appropriate meals are served and eaten together. Tell us about any allergies or dietary needs at admission and we'll record and respect them." },
  { q: "How do you ensure children's safety?", a: "A single supervised entry point, gated outdoor play, an authorised pick-up list, first-aid trained staff on site, and daily checks of all play and eating areas." },
  { q: "How can I schedule a visit?", a: "Call or WhatsApp us, or send the visit request form on this page. We keep an open-door policy — you're welcome to see the school on a normal working day." },
  { q: "What is the admission process?", a: "Visit the school, meet the team, take a free trial session, agree the right program and timings, then complete the admission form and settling-in plan." },
] as const;

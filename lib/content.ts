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
  tagline: "Where Care Meets Joyful Learning. Every Child Shines.",
  ages: "1.5 to 6 years",
  /** Where the school is, in the words local parents use. Shown in the hero and in search results. */
  area: "Marsur Gate, Chandapura",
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
    key: "care",
    label: "Care",
    icon: "heart",
    line: "A child who feels safe is a child who is ready to learn.",
    body: "Familiar faces, small groups and a calm room — so every child feels seen and settled before the day's learning even begins.",
    tone: "coral",
  },
  {
    key: "play",
    label: "Play",
    icon: "ball",
    line: "Play is how a two-year-old does serious research.",
    body: "Sorting, stacking, pretending, negotiating — the games look simple. The thinking underneath them isn't.",
    tone: "yolk",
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
] as const;

/* ------------------------------------------------------------ A DAY HERE */
/* Timings per the school's current daily schedule (change request #4). */

export const daySteps = [
  {
    time: "9:00 – 10:00 am",
    short: "9:00",
    title: "Arrive & settle",
    kicker: "A gentle start, at each child's pace",
    body: "We begin with a warm hello and time to settle in. Yoga, meditation, chanting, gratitude and a good stretch help little bodies wake up, while circle time brings everyone together for the day ahead.",
    sky: ["#FFE9C4", "#FFF7E8"],
    sun: 0.1,
  },
  {
    time: "10:00 am – 12:00 noon",
    short: "10:00",
    title: "Explore & learn",
    kicker: "Curiosity opens the door",
    body: "Now the room comes alive. Children explore letters and numbers, pour and splash at the water table, dig in the sand, browse books and build with blocks. There's plenty to discover — and sometimes a little negotiating over who gets the red one. A snack break at 11:00 am gives everyone a moment to recharge before exploring some more.",
    sky: ["#CFEAF8", "#FFF9EC"],
    sun: 0.3,
  },
  {
    time: "12:00 – 1:30 pm",
    short: "12:00",
    title: "Create, move & share",
    kicker: "Learning happens in many ways",
    body: "Creative activities, sports, value-based learning, Tiny Talks and our Tiny Thinkers Lab invite children to make, move, wonder and share their ideas. Weekly experiences bring fresh opportunities to try something new and learn together.",
    sky: ["#BFE3F5", "#FFF4DE"],
    sun: 0.5,
  },
  {
    time: "1:00 pm",
    short: "1:00",
    title: "Lunch for Day Care children",
    kicker: "Day Care",
    body: "Children staying for Day Care pause for lunch before their longer afternoon begins.",
    sky: ["#B9E0F4", "#FFF1D8"],
    sun: 0.62,
  },
  {
    time: "1:30 – 2:00 pm",
    short: "1:30",
    title: "Tidy up & say goodbye",
    kicker: "A happy ending to the preschool day",
    body: "The day winds down with a tidy-up song, a goodbye at the gate and a little note for you about what your child actually did today — not a form letter.",
    sky: ["#F8D9B0", "#FFEFD6"],
    sun: 0.76,
  },
  {
    time: "1:00 – 5:00 pm",
    short: "Day Care",
    title: "Lunch, rest & a little more play",
    kicker: "Day Care",
    body: "For children staying on, the day continues at a gentler pace. After lunch, it's time to rest from 2:00 – 3:30 pm. Once everyone is up and refreshed, there's time for some relaxed play before heading home at 5:00 pm.",
    sky: ["#F7C39A", "#FFE2C0"],
    sun: 0.95,
  },
] as const;

/* ------------------------------------------------------------- PROGRAMS */

export const programs = [
  {
    id: "playgroup",
    name: "Playgroup",
    verb: "Discover",
    age: "1.5 – 3 years",
    body: "First mornings away from home, taken gently. Sensory play, movement, songs, and the beginning of friendships.",
    milestones: ["Settling in happily", "Sensory & messy play", "First words with friends"],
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

/**
 * `line` is the short version in the list beside the diagram; `blurb` is the
 * heading shown when that idea is selected. They are usually the same sentence.
 */
export const approach = [
  { key: "care", label: "Care", line: "Feel cared for and ready to learn.", blurb: "Feel cared for and ready to learn.", detail: "Familiar faces, small groups and gentle routines. A child who feels cared for is free to be curious." },
  { key: "play", label: "Play", line: "Learn through joyful play.", blurb: "Learn through joyful play.", detail: "Children choose, test and repeat. We watch what they reach for and build the next day around it." },
  { key: "explore", label: "Explore", line: "Follow curiosity and discover by doing.", blurb: "Discover the wonder in everyday things.", detail: "Water, soil, seeds, magnets and weather invite little questions. Children explore, experiment and discover through doing." },
  { key: "create", label: "Create", line: "Express ideas through art and imagination.", blurb: "Express ideas through art and imagination.", detail: "Paint, clay, music, dress-up and cardboard. The point is the deciding, not the finished object." },
  { key: "connect", label: "Connect", line: "Build friendships, confidence and independence.", blurb: "Build friendships, confidence and independence.", detail: "Small groups, mixed play, and adults who coach children through the hard social moments instead of solving them." },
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
  { q: "What age groups do you accept?", a: "Children from 1.5 to 6 years, across four programs: Playgroup (1.5–3), Nursery (3–4), Jr. KG (4–5) and Sr. KG (5–6)." },
  { q: "What are the school timings?", a: "The preschool day runs 9:00 am to 2:00 pm: arrive and settle 9:00–10:00 am, explore and learn 10:00 am–12:00 noon (with a snack break at 11:00 am), create, move and share 12:00–1:30 pm, and tidy up and goodbye 1:30–2:00 pm. Day Care runs 1:00–5:00 pm, with lunch, rest from 2:00–3:30 pm and some relaxed play before home time at 5:00 pm." },
  { q: "Do you offer a trial session?", a: "Yes — we offer a free trial session so your child can spend real time in the classroom before you decide. Please call ahead so we can plan the day around them." },
  { q: "What does a typical day look like?", a: "Arrival and settling with yoga and circle time, a morning of exploring and learning, creative and active play, then a tidy-up song and goodbye at 2:00 pm. Children staying for Day Care have lunch, a rest and some relaxed play until 5:00 pm. The rhythm stays the same daily — young children rely on predictability." },
  { q: "How large are the classes?", a: "Deliberately small. Group sizes are capped so every child gets individual attention; we'll tell you the exact current numbers for your child's age group when you visit." },
  { q: "What programs are available?", a: "Playgroup (1.5–3 years), Nursery (3–4 years), Jr. KG (4–5 years) and Sr. KG (5–6 years). Each builds on the last, from sensory exploration through to Grade 1 readiness." },
  { q: "What does my child need to bring?", a: "A water bottle, a spare set of clothes, and a bag they can carry themselves. We'll share a short, specific list for your child's program when you enrol." },
  { q: "How do you handle meals?", a: "Freshly prepared, age-appropriate meals are served and eaten together. Tell us about any allergies or dietary needs at admission and we'll record and respect them." },
  { q: "How do you ensure children's safety?", a: "A single supervised entry point, gated outdoor play, an authorised pick-up list, first-aid trained staff on site, and daily checks of all play and eating areas." },
  { q: "How can I schedule a visit?", a: "Call or WhatsApp us, or send the visit request form on this page. We keep an open-door policy — you're welcome to see the school on a normal working day." },
  { q: "What is the admission process?", a: "Visit the school, meet the team, take a free trial session, agree the right program and timings, then complete the admission form and settling-in plan." },
] as const;

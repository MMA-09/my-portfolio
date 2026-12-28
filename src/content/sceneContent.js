export const HERO = {
  kicker: 'MUSA AHMAD · BUILDER · FIRST-GEN',
  headline: ['Six years on a board.', ['A lifetime ', { accent: 'figuring things out.' }]],
  body: "Computer Science applicant. I ship things — apps, hardware, curricula — for people who don't usually get access to any of it.",
  scrollCue: 'SCROLL TO PLAY →',
  tapHint: 'TAP THE BOARD TO KICKFLIP',
};

export const ORIGIN = {
  mono: '// ORIGIN STORY',
  headline: ['I learned early', 'that starting over', 'is a skill.'],
  body:
    "First-generation. South Asian. Nobody in the family had a map for this — so I made my own. Skateboarding taught me the actual mechanic of it: you fall in public, you get back on, you don't wait for someone to spot you. Six years later that's still the whole method.",
};

export const LEARNING = {
  mono: '// HOW I LEARN',
  headline: ['I DON’T WAIT', 'TO BE TAUGHT.'],
  body: "The curriculum is the floor, not the ceiling. Structured classes give me the vocabulary — everything past that, I go get myself.",
  blocks: [
    { tag: '[HL × 4]', title: 'MATHEMATICS AA · PHYSICS · COMPUTER SCIENCE · BUSINESS' },
    { tag: '[SELF-TAUGHT]', title: 'UCSC C · KAGGLE PYTHON · edX · ARDUINO L1–L3' },
    { tag: '[FIRST MODEL]', title: 'G9 · PYTHON + MATPLOTLIB GLIDER REGRESSION' },
  ],
};

export const BUILD = {
  mono: '// HOW I WORK',
  headline: ['I DON’T JUST', 'LEARN THINGS.', 'I BUILD THEM.'],
  body: 'Every idea gets tested the same way: turned into something that runs, ships, or gets used by an actual person.',
  blocks: [
    { tag: 'SOFTWARE', title: 'AlumnX, VeriBuy, AegisAtlas — platforms people use' },
    { tag: 'HARDWARE', title: 'SonarStick — Arduino smart cane, ~$400 market value' },
    { tag: 'SHIPPED', title: 'STIDAX SWE intern — 60+ crashes fixed, return offer' },
    { tag: 'CERTIFIED', title: 'Apple 9-week iOS & AI-assisted coding program' },
  ],
};

export const PROJECTS = [
  {
    key: 'proj-1',
    name: 'AlumnX',
    description: 'A mentorship platform connecting admission seekers with university mentors — onboarding by intended major and goals, direct messaging, opportunity sharing, and academic guidance, so networking access doesn’t start and end with who your parents know.',
    role: 'Founder · co-developer',
    tech: 'TypeScript · Next.js · Postgres',
    status: 'MVP · 100+ ACTIVE USERS · AI MATCHING NEXT',
    url: 'https://alumnx.net',
  },
  {
    key: 'proj-2',
    name: 'VeriBuy',
    description: 'An AI-backed price-intelligence platform for the cosmetics market, pulling live pricing across retailers with SerpAPI and ranking up to 40 results per query with reliability and trust signals.',
    role: 'Co-founder · technical lead',
    tech: 'SerpAPI · real-time ranking',
    status: 'GWU NEW VENTURE SEMIFINALIST · TOP 10 / 200 · APPLIED YC',
    url: 'https://vercel.veribuy.app',
  },
  {
    key: 'proj-3',
    name: 'AegisAtlas',
    description: 'A geospatial map that logs verified strike times and coordinates, then shows how far each one was from you and from the nearest hospitals — visualised on the map with a 5 m radius.',
    role: 'Creator · full-stack developer',
    tech: 'React · MapLibre · Express · PostGIS',
    status: 'COMPLETE BUILD · AUTH, ADMIN & PROXIMITY',
    url: null,
  },
  {
    key: 'proj-4',
    name: 'RebootAE',
    description: 'Photograph a broken or unused device, get a reparability score and reuse suggestions, and ask a built-in AI chatbot about it — built in two days.',
    role: 'One of 5 founders',
    tech: 'Hackathon build · computer vision · chatbot',
    status: 'UNIVERSITY OF BIRMINGHAM DUBAI HACKATHON',
    url: null,
  },
  {
    key: 'proj-5',
    name: 'SonarStick',
    description: 'An Arduino smart cane that senses obstacles up to 2 m away — beeps get louder and vibration ramps up the closer they are. Built so someone who can’t see the road ahead still can.',
    role: 'Creator · grade 10 personal project',
    tech: 'Arduino · ultrasonic sensing · haptic + audio',
    status: '~$400 COMMERCIAL VALUE · DONATED TO NON-PROFITS',
    url: null,
  },
];

export const TOOLKIT = {
  mono: '// TOOLKIT',
  headline: ['THE THINGS', 'I REACH FOR.'],
  body: 'Not a skills bar. A toolbox — some items sharper than others, all of them load-bearing.',
};

export const JOURNEY = {
  mono: '// THE JOURNEY',
  headline: ['THERE’S NO', 'PERFECTLY STRAIGHT PATH.'],
  body: 'Just a lot of continuing to move — through robotics, hackathons, an internship, two startups, and whatever came with leading a team. The full record is next.',
  blocks: [
    {
      tag: 'SERVICE',
      title: 'Founded Python Club & co-founded Math Club (grades 6–8) · TEDx speaker & author on tech literacy · built sites for local businesses',
    },
    {
      tag: 'LEADERSHIP',
      title: 'Deputy Head of House · captain, U16 volleyball · FLL Masterpiece, Nationals top 10',
    },
    {
      tag: 'WRITING',
      title: 'Ising MCMC preprint on Zenodo · AI articles on Medium · papers on LinkedIn & arXiv',
    },
  ],
  honors: [
    '4x Hackathon Wins',
    'Math Olympiad — Global Finalist',
    '100% National Merit Scholarship — full ride, 2yr IBDP',
    'GW New Venture Semifinalist — top 10 of 200 teams',
  ],
};

// The complete ledger, split over three chapters. `detail` is hidden on narrow
// screens so each chapter still fits one viewport.
export const RECORDS = {
  'rec-honors': {
    mono: '// THE RECORD · 01 · HONORS',
    headline: ['EVERYTHING', 'THAT WAS EARNED.'],
    items: [
      { tag: 'SCHOLARSHIP', title: 'GEMS Genius National Full-Ride', detail: 'IBDP 2025–26 & 2026–27 · 100% school fee waiver' },
      { tag: 'MATH', title: 'Math Olympiad Global Finalist', detail: 'Multiple years · Grand Final in Barcelona' },
      { tag: 'STARTUPS', title: 'GWU New Venture Competition Semifinalist', detail: 'Top 10 of 200 teams · VeriBuy' },
      { tag: 'HACKATHONS', title: 'Award winner, 4×', detail: 'Four separate hackathon wins' },
      { tag: 'RESEARCH', title: 'Algoverse Research Partial Scholarship', detail: '30% award' },
      { tag: 'AVIATION', title: 'Center of Excellence Aviation Trainee', detail: 'Chosen among 20 of 110 students' },
      { tag: 'ROBOTICS', title: 'FLL Masterpiece Core Values Award', detail: 'Nationals qualifier · lead coder · top 10 groups' },
      { tag: 'ACADEMIC', title: 'Honor Roll, 2023–24 & 2024–25', detail: 'Top 2.5% of students both years' },
      { tag: 'SCHOOL', title: 'Student Ambassador & school awards', detail: 'Islamic Excellence G7–10 · PE awards G8–9 · event & leadership recognition' },
    ],
  },
  'rec-academics': {
    mono: '// THE RECORD · 02 · ACADEMICS & RESEARCH',
    headline: ['THE WORK', 'BEHIND THE WORK.'],
    items: [
      { tag: 'IB DIPLOMA', title: '4 Higher Levels', detail: 'Computer Science · Physics · Mathematics AA · Business Management · English SL · Spanish SL · 2025–2027' },
      { tag: 'EXTENDED ESSAY', title: 'ML models for malicious URL detection', detail: 'Evaluated machine-learning models inside a school network' },
      { tag: 'MATH IA', title: 'Air resistance & optimal launch angle', detail: 'Modelling a Nerf bullet’s maximum distance' },
      { tag: 'PREPRINT', title: 'Ising model · MCMC', detail: 'Published on Zenodo', href: 'https://doi.org/10.5281/zenodo.23817340', hrefLabel: 'DOI 10.5281/zenodo.23817340' },
      { tag: 'WRITING', title: 'CS articles on Medium', detail: 'On AI paradoxes · papers shared on LinkedIn & arXiv' },
      { tag: 'UCSC', title: 'C For Everyone: Programming Fundamentals', detail: 'University of California, Santa Cruz' },
      { tag: 'SELF-STUDY', title: 'Kaggle Python · edX CS programs', detail: 'Structured online courses beyond the school curriculum' },
      { tag: 'ROBO CLASSES', title: 'Arduino Levels 1–3', detail: 'Where the hardware side started' },
      { tag: 'APPLE-CERTIFIED', title: '9-week iOS & AI-powered coding', detail: 'Swift & Xcode · UI/UX, debugging, working apps' },
      { tag: 'FIRST MODEL', title: 'G9 glider regression', detail: 'Python + Matplotlib · ~70% accurate' },
    ],
  },
  'rec-service': {
    mono: '// THE RECORD · 03 · LEADERSHIP & SERVICE',
    headline: ['WHO I', 'SHOWED UP FOR.'],
    items: [
      { tag: 'STUDENT LEADERSHIP', title: 'Deputy Head of House Committee', detail: 'Grades 10–11 · chosen 1 of 8 from 70+ applicants · ran the school-wide ECA Fair' },
      { tag: 'TEDx', title: 'Speaker & co-organizer, GIS’s first TEDx', detail: '1 of 7 speakers from 50 applicants · “Digital Footprints” · ran AV and the YouTube channel' },
      { tag: 'ATHLETICS', title: 'Captain, U16 volleyball', detail: 'Middle blocker & setter · 3 years · 5th → 2nd → cut short at 2nd · 4th in a national contest · advocated for Dubai third spaces' },
      { tag: 'PYTHON CLUB', title: 'Founder, the school’s first', detail: 'Grades 6–8 · full intro curriculum, computational thinking' },
      { tag: 'MATH CLUB', title: 'Co-founder', detail: 'Grades 6–8 · Sudoku, brain teasers, infographic lessons' },
      { tag: 'AI IN BUSINESS CLUB', title: 'Co-founder', detail: 'Meant to push AI & entrepreneurship at school · cut short by the war' },
      { tag: 'AMBASSADOR', title: 'Student Ambassador', detail: 'Represented the school at various competitions' },
      { tag: 'LOCAL BUSINESS', title: 'Websites & social media', detail: 'For businesses that couldn’t afford a digital presence' },
      { tag: 'AUTHOR', title: 'Books on tech literacy', detail: 'Available on Amazon' },
    ],
  },
};

export const CURRENT = {
  mono: '// CURRENT POSITION',
  headline: ['STILL IN', 'PROGRESS.'],
  status: [
    { label: 'ROLE', value: 'STUDENT DEVELOPER' },
    { label: 'STATE', value: 'BUILDING · LEARNING · SHIPPING' },
    { label: 'TRAITS', value: 'LOGICAL · AMBITIOUS · RESILIENT · INNOVATIVE' },
    { label: 'FOCUS', value: 'SOFTWARE ENG · AI SYSTEMS · CYBERSECURITY' },
    { label: 'NEXT', value: 'PREPARING FOR CS PROGRAMS' },
  ],
  body: "This isn't a finished biography. It's an active process — and this site is one of the things currently in it.",
};

export const FINAL = {
  mono: '// NEXT LINE',
  headline: ['WHAT’S THE', 'NEXT LINE?'],
  body: 'Looking for a CS program that treats "access" as more than a buzzword — and a place to keep building things that outlast the semester they were built in.',
  links: [
    { label: 'Email', href: 'mailto:muhammadmusa.ahmad30@gmail.com' },
    { label: 'AlumnX Email', href: 'mailto:m.musa.ahmad@alumnx.net' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/musa-ahmad-a7059a34a/' },
    { label: 'GitHub', href: 'https://github.com/MMA-09' },
  ],
};

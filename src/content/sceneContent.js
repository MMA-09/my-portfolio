export const HERO = {
  kicker: 'MUSA AHMAD · BUILDER · FIRST-GEN',
  headline: ['Six years on a board.', ['A lifetime ', { accent: 'figuring things out.' }]],
  body: "I'm applying for computer science. I've built apps and a hardware cane, and I started coding clubs for younger kids, mostly for people who don't get much access to this stuff.",
  scrollCue: 'SCROLL TO PLAY →',
  tapHint: 'TAP THE BOARD TO KICKFLIP',
};

export const ORIGIN = {
  mono: '// ORIGIN STORY',
  headline: ['I learned early', 'that starting over', 'is a skill.'],
  body:
    "I'm first-generation and South Asian. Nobody in my family had been through this before, so I worked it out as I went. Skateboarding taught me the part that stuck. You fall in front of people and get up, and you don't wait for someone to spot you. I've skated for six years and I still do it that way.",
};

export const LEARNING = {
  mono: '// HOW I LEARN',
  headline: ['I DON’T WAIT', 'TO BE TAUGHT.'],
  body: 'School gives me the basics. Anything past that I go find myself.',
  blocks: [
    { tag: '[HL × 4]', title: 'MATHEMATICS AA · PHYSICS · COMPUTER SCIENCE · BUSINESS' },
    { tag: '[SELF-TAUGHT]', title: 'UCSC C · KAGGLE PYTHON · edX · ARDUINO L1 TO L3' },
    { tag: '[FIRST MODEL]', title: 'G9 · PYTHON + MATPLOTLIB GLIDER REGRESSION' },
  ],
};

export const BUILD = {
  mono: '// HOW I WORK',
  headline: ['I LEARN A THING,', 'THEN I BUILD IT.'],
  body: "If nobody uses it, I don't count it as done.",
  blocks: [
    { tag: 'SOFTWARE', title: 'AlumnX, VeriBuy, AegisAtlas' },
    { tag: 'HARDWARE', title: 'SonarStick, an Arduino cane valued around $400' },
    { tag: 'SHIPPED', title: 'STIDAX internship: fixed 60+ crashes, got a return offer' },
    { tag: 'CERTIFIED', title: 'Apple 9-week iOS and AI-assisted coding program' },
  ],
};

export const PROJECTS = [
  {
    key: 'proj-1',
    name: 'AlumnX',
    description: "A site where students applying to college can message university mentors. You enter your intended major and goals, it connects you with someone, and you ask them what you need to know. I built it so getting advice doesn't depend on who your parents know.",
    role: 'Founder · co-developer',
    tech: 'TypeScript · Next.js · Postgres',
    status: 'MVP · 100+ ACTIVE USERS · AI MATCHING NEXT',
    url: 'https://alumnx.net',
  },
  {
    key: 'proj-2',
    name: 'VeriBuy',
    description: 'Compares cosmetics prices across online shops. It pulls live prices through SerpAPI, ranks up to 40 results per search, and flags which retailers you can trust.',
    role: 'Co-founder · technical lead',
    tech: 'SerpAPI · real-time ranking',
    status: 'GWU NEW VENTURE SEMIFINALIST · TOP 10 / 200 · APPLIED YC',
    url: 'https://vercel.veribuy.app',
  },
  {
    key: 'proj-3',
    name: 'AegisAtlas',
    description: 'A map that logs strike times and coordinates, then shows how far each one was from you and from the nearest hospitals. Every strike is drawn with a 5 m radius.',
    role: 'Creator · full-stack developer',
    tech: 'React · MapLibre · Express · PostGIS',
    status: 'COMPLETE BUILD · AUTH, ADMIN & PROXIMITY',
    url: null,
  },
  {
    key: 'proj-4',
    name: 'RebootAE',
    description: "Take a photo of a broken or unused device and it scores how easy it would be to repair and suggests other uses. There's a chatbot you can ask about the item. Five of us built it in two days.",
    role: 'One of 5 founders',
    tech: 'Hackathon build · computer vision · chatbot',
    status: 'UNIVERSITY OF BIRMINGHAM DUBAI HACKATHON',
    url: null,
  },
  {
    key: 'proj-5',
    name: 'SonarStick',
    description: 'A cane with an Arduino inside. It detects obstacles up to 2 m away. The closer one gets, the louder it beeps and the harder it vibrates. It was my grade 10 personal project.',
    role: 'Creator · grade 10 personal project',
    tech: 'Arduino · ultrasonic sensing · haptic + audio',
    status: '~$400 COMMERCIAL VALUE · DONATED TO NON-PROFITS',
    url: null,
  },
];

export const TOOLKIT = {
  mono: '// TOOLKIT',
  headline: ['THE THINGS', 'I REACH FOR.'],
  body: 'What I use most. I know some of it better than the rest.',
};

export const JOURNEY = {
  mono: '// THE JOURNEY',
  headline: ['IT NEVER WENT', 'IN A STRAIGHT LINE.'],
  body: 'Robotics and Python came first. Hackathons, an internship and two startups followed. The full list is next.',
  blocks: [
    {
      tag: 'SERVICE',
      title: 'Founded Python Club, co-founded Math Club (grades 6 to 8) · TEDx speaker · wrote books on tech literacy · built sites for local businesses',
    },
    {
      tag: 'LEADERSHIP',
      title: 'Deputy Head of House · volleyball captain · FLL Nationals, top 10',
    },
    {
      tag: 'WRITING',
      title: 'Ising MCMC preprint on Zenodo · AI articles on Medium · papers on LinkedIn and arXiv',
    },
  ],
  honors: [
    '4x Hackathon Wins',
    'Math Olympiad Global Finalist',
    '100% National Merit Scholarship, full ride for 2 years of IBDP',
    'GW New Venture Semifinalist, top 10 of 200 teams',
  ],
};

// The complete ledger, split over three chapters. `detail` is hidden on narrow
// screens so each chapter still fits one viewport.
export const RECORDS = {
  'rec-honors': {
    mono: '// THE RECORD · 01 · HONORS',
    headline: ['THE FULL', 'HONORS LIST.'],
    items: [
      { tag: 'SCHOLARSHIP', title: 'GEMS Genius National Full-Ride', detail: 'IBDP 2025-26 and 2026-27 · 100% school fee waiver' },
      { tag: 'MATH', title: 'Math Olympiad Global Finalist', detail: 'Multiple years · Grand Final in Barcelona' },
      { tag: 'STARTUPS', title: 'GWU New Venture Competition Semifinalist', detail: 'Top 10 of 200 teams · VeriBuy' },
      { tag: 'HACKATHONS', title: 'Award winner, 4×', detail: 'Four separate hackathon wins' },
      { tag: 'RESEARCH', title: 'Algoverse Research Partial Scholarship', detail: '30% award' },
      { tag: 'AVIATION', title: 'Center of Excellence Aviation Trainee', detail: 'Picked from 110 students, 20 got in' },
      { tag: 'ROBOTICS', title: 'FLL Masterpiece Core Values Award', detail: 'Nationals qualifier · lead coder · top 10 groups' },
      { tag: 'ACADEMIC', title: 'Honor Roll, 2023-24 and 2024-25', detail: 'Top 2.5% of students both years' },
      { tag: 'SCHOOL', title: 'Student Ambassador and school awards', detail: 'Islamic Excellence G7 to G10 · PE awards G8 and G9 · event and leadership recognition' },
    ],
  },
  'rec-academics': {
    mono: '// THE RECORD · 02 · ACADEMICS & RESEARCH',
    headline: ['SCHOOL AND', 'RESEARCH.'],
    items: [
      { tag: 'IB DIPLOMA', title: '4 Higher Levels', detail: 'Computer Science · Physics · Mathematics AA · Business Management · English SL · Spanish SL · 2025 to 2027' },
      { tag: 'EXTENDED ESSAY', title: 'ML models for malicious URL detection', detail: 'Tested machine-learning models on traffic from a school network' },
      { tag: 'MATH IA', title: 'Air resistance and the best launch angle', detail: "Modelling how far a Nerf bullet can travel" },
      { tag: 'PREPRINT', title: 'Ising model with MCMC', detail: 'Published on Zenodo', href: 'https://doi.org/10.5281/zenodo.23817340', hrefLabel: 'DOI 10.5281/zenodo.23817340' },
      { tag: 'WRITING', title: 'CS articles on Medium', detail: 'On AI paradoxes · papers shared on LinkedIn and arXiv' },
      { tag: 'UCSC', title: 'C For Everyone: Programming Fundamentals', detail: 'University of California, Santa Cruz' },
      { tag: 'SELF-STUDY', title: 'Kaggle Python and edX CS programs', detail: 'Online courses outside the school curriculum' },
      { tag: 'ROBO CLASSES', title: 'Arduino Levels 1 to 3', detail: 'Where the hardware side started' },
      { tag: 'APPLE-CERTIFIED', title: '9-week iOS and AI-powered coding', detail: 'Swift and Xcode · built working apps' },
      { tag: 'FIRST MODEL', title: 'G9 glider regression', detail: 'Python + Matplotlib · about 70% accurate' },
    ],
  },
  'rec-service': {
    mono: '// THE RECORD · 03 · LEADERSHIP & SERVICE',
    headline: ['CLUBS, TEAMS', 'AND SERVICE.'],
    items: [
      { tag: 'STUDENT LEADERSHIP', title: 'Deputy Head of House Committee', detail: 'Grades 10 and 11 · picked 1 of 8 from 70+ applicants · ran the school-wide ECA Fair' },
      { tag: 'TEDx', title: "Speaker and co-organizer, GIS's first TEDx", detail: '1 of 7 speakers from 50 applicants · "Digital Footprints" · ran AV and the YouTube channel' },
      { tag: 'ATHLETICS', title: 'Captain, U16 volleyball', detail: 'Middle blocker and setter · 3 years · finished 5th, then 2nd, then the season was cut short while we were 2nd · 4th in a national contest · pushed for more third spaces in Dubai' },
      { tag: 'PYTHON CLUB', title: "Founder, the school's first", detail: 'Grades 6 to 8 · intro curriculum built around computational thinking' },
      { tag: 'MATH CLUB', title: 'Co-founder', detail: 'Grades 6 to 8 · Sudoku, brain teasers, infographic lessons' },
      { tag: 'AI IN BUSINESS CLUB', title: 'Co-founder', detail: 'We wanted to bring AI and entrepreneurship to school. The war cut it short.' },
      { tag: 'AMBASSADOR', title: 'Student Ambassador', detail: 'Represented the school at competitions' },
      { tag: 'LOCAL BUSINESS', title: 'Websites and social media', detail: "For businesses that couldn't afford to do it themselves" },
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
    { label: 'NEXT', value: 'APPLYING TO CS PROGRAMS' },
  ],
  body: "This isn't a finished story. I'm still building, and this site is one of the things I'm working on.",
};

export const FINAL = {
  mono: '// NEXT LINE',
  headline: ['WHAT’S THE', 'NEXT LINE?'],
  body: 'I want a CS program that takes access seriously, and a place where I can keep building things after the semester ends.',
  links: [
    { label: 'Email', href: 'mailto:muhammadmusa.ahmad30@gmail.com' },
    { label: 'AlumnX Email', href: 'mailto:m.musa.ahmad@alumnx.net' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/musa-ahmad-a7059a34a/' },
    { label: 'GitHub', href: 'https://github.com/MMA-09' },
  ],
};

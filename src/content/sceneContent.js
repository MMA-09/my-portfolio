export const HERO = {
  kicker: 'MUSA AHMAD · BUILDER · FIRST-GEN',
  headline: ['Six years on a board.', ['A lifetime ', { accent: 'figuring things out.' }]],
  body: 'I am a student at GEMS International School in Dubai, applying to study computer science. I build software and hardware, and much of my work is aimed at people with limited access to technology or guidance.',
  scrollCue: 'SCROLL TO PLAY →',
  tapHint: 'TAP THE BOARD TO KICKFLIP',
};

export const ORIGIN = {
  mono: '// ORIGIN STORY',
  headline: ['I learned early', 'that starting over', 'is a skill.'],
  body:
    'I am the first in my family to go through university admissions, and I had no one to ask how it worked. I learned the process by doing it. Skateboarding shaped that habit. You fall in front of other people and get up, and no one is coming to spot you. I have skated for six years.',
};

export const LEARNING = {
  mono: '// HOW I LEARN',
  headline: ['I DO NOT WAIT', 'TO BE TAUGHT.'],
  body: 'My IB coursework gives me the foundations. I extend it with independent study and my own projects.',
  blocks: [
    { tag: '[HL × 4]', title: 'MATHEMATICS AA · PHYSICS · COMPUTER SCIENCE · BUSINESS' },
    { tag: '[SELF-TAUGHT]', title: 'UCSC C · KAGGLE PYTHON · edX · ARDUINO L1 TO L3' },
    { tag: '[FIRST MODEL]', title: 'G9 · PYTHON + MATPLOTLIB GLIDER REGRESSION' },
  ],
};

export const BUILD = {
  mono: '// HOW I WORK',
  headline: ['I LEARN A TOPIC,', 'THEN I BUILD WITH IT.'],
  body: 'I treat an idea as finished when someone is using it, and I judge my projects by that standard.',
  blocks: [
    { tag: 'SOFTWARE', title: 'AlumnX, VeriBuy and AegisAtlas' },
    { tag: 'HARDWARE', title: 'SonarStick, an Arduino-based smart cane' },
    { tag: 'SHIPPED', title: 'STIDAX software engineering internship: resolved 60+ crashes, received a return offer' },
    { tag: 'CERTIFIED', title: 'Apple-certified 9-week iOS and AI-assisted coding program' },
  ],
};

export const PROJECTS = [
  {
    key: 'proj-1',
    name: 'AlumnX',
    description: 'A mentorship platform that connects university applicants with current students and graduates. Users complete an onboarding profile covering their intended major and university goals, then message mentors directly. It has more than 100 active users.',
    role: 'Founder · co-developer',
    tech: 'TypeScript · Next.js · Postgres',
    status: 'MVP · 100+ ACTIVE USERS · AI MATCHING NEXT',
    url: 'https://alumnx.net',
  },
  {
    key: 'proj-2',
    name: 'VeriBuy',
    description: 'A price-intelligence platform for the cosmetics market. It retrieves live pricing from multiple retailers through SerpAPI, ranks up to 40 results per query and adds retailer reliability indicators. The project reached the semifinals of the George Washington University New Venture Competition.',
    role: 'Co-founder · technical lead',
    tech: 'SerpAPI · real-time ranking',
    status: 'GWU NEW VENTURE SEMIFINALIST · TOP 10 / 200 · APPLIED YC',
    url: 'https://vercel.veribuy.app',
  },
  {
    key: 'proj-3',
    name: 'AegisAtlas',
    description: 'A geospatial application that records the time and coordinates of reported strikes and calculates their distance from the user and from nearby hospitals. Each strike appears on the map with a 5 m radius.',
    role: 'Creator · full-stack developer',
    tech: 'React · MapLibre · Express · PostGIS',
    status: 'COMPLETE BUILD · AUTH, ADMIN & PROXIMITY',
    url: null,
  },
  {
    key: 'proj-4',
    name: 'RebootAE',
    description: 'An application that uses a photograph to assess how repairable a broken or unused device is and to suggest other uses for it. It includes a chatbot for questions about the item. Five founders built it during a two-day hackathon at the University of Birmingham Dubai.',
    role: 'One of 5 founders',
    tech: 'Hackathon build · computer vision · chatbot',
    status: 'UNIVERSITY OF BIRMINGHAM DUBAI HACKATHON',
    url: null,
  },
  {
    key: 'proj-5',
    name: 'SonarStick',
    description: 'An Arduino-based cane for visually impaired users. It detects obstacles within 2 m and responds with audio and haptic feedback that intensifies as the obstacle gets closer. I developed it as my grade 10 personal project.',
    role: 'Creator · grade 10 personal project',
    tech: 'Arduino · ultrasonic sensing · haptic + audio',
    status: '~$400 COMMERCIAL VALUE · DONATED TO NON-PROFITS',
    url: null,
  },
];

export const TOOLKIT = {
  mono: '// TOOLKIT',
  headline: ['TECHNICAL', 'TOOLKIT.'],
  body: 'The languages and tools I use across my projects.',
  items: [
    { tag: 'LANGUAGES', title: 'Python · JavaScript · TypeScript · C · Swift', detail: 'Python since grades 7 and 8, C through UC Santa Cruz, Swift in the Apple-certified program' },
    { tag: 'WEB', title: 'React · Next.js · Node.js · Express · HTML and CSS', detail: 'Learned React and component state at STIDAX. Used across AlumnX, AegisAtlas and this site' },
    { tag: 'DATA AND MAPS', title: 'PostgreSQL · PostGIS · Prisma · MapLibre · SerpAPI', detail: 'Geospatial queries in AegisAtlas and live retailer pricing in VeriBuy' },
    { tag: 'HARDWARE', title: 'Arduino · ultrasonic sensing · haptic and audio feedback', detail: 'The SonarStick cane, and robot programming as FLL lead coder' },
    { tag: 'AI AND RESEARCH', title: 'Machine learning · Matplotlib · MCMC · AI-assisted development', detail: 'Malicious URL detection essay, Ising preprint and the G9 glider regression' },
    { tag: 'WORKFLOW', title: 'Vercel · Cursor · PyCharm · Xcode · GitHub', detail: 'Picked up during the STIDAX internship and the Apple program' },
  ],
};

export const JOURNEY = {
  mono: '// THE JOURNEY',
  headline: ['THE PATH', 'SO FAR.'],
  body: 'My work began with robotics and Python. It later included hackathons, an internship and two ventures. I also taught younger students and held leadership roles at school. The full record follows.',
  blocks: [
    {
      tag: 'SERVICE',
      title: 'Founded the Python Club and co-founded the Math Club (grades 6 to 8) · TEDx speaker · author of books on technology literacy · built websites for local businesses',
    },
    {
      tag: 'LEADERSHIP',
      title: 'Deputy Head of House · volleyball captain · FLL national qualifier, top 10',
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
    headline: ['HONORS', 'AND AWARDS.'],
    items: [
      { tag: 'SCHOLARSHIP', title: 'GEMS Genius National Full-Ride', detail: 'IBDP 2025-26 and 2026-27 · 100% school fee waiver' },
      { tag: 'MATH', title: 'Math Olympiad Global Finalist', detail: 'Multiple years · Grand Final in Barcelona' },
      { tag: 'STARTUPS', title: 'GWU New Venture Competition Semifinalist', detail: 'Top 10 of 200 teams · VeriBuy' },
      { tag: 'HACKATHONS', title: 'Award winner, 4×', detail: 'Four separate hackathon wins' },
      { tag: 'RESEARCH', title: 'Algoverse Research Partial Scholarship', detail: '30% award' },
      { tag: 'AVIATION', title: 'Center of Excellence Aviation Trainee', detail: 'Selected as one of 20 from 110 students' },
      { tag: 'ROBOTICS', title: 'FLL Masterpiece Core Values Award', detail: 'Nationals qualifier · lead coder · top 10 groups' },
      { tag: 'ACADEMIC', title: 'Honor Roll, 2023-24 and 2024-25', detail: 'Top 2.5% of students in both years' },
      { tag: 'SCHOOL', title: 'Student Ambassador and school awards', detail: 'Islamic Excellence G7 to G10 · PE awards G8 and G9 · event and leadership recognition' },
    ],
  },
  'rec-academics': {
    mono: '// THE RECORD · 02 · ACADEMICS & RESEARCH',
    headline: ['ACADEMICS', 'AND RESEARCH.'],
    items: [
      { tag: 'IB DIPLOMA', title: '4 Higher Levels', detail: 'Computer Science · Physics · Mathematics AA · Business Management · English SL · Spanish SL · 2025 to 2027' },
      { tag: 'EXTENDED ESSAY', title: 'ML models for malicious URL detection', detail: 'Evaluation of machine-learning models on a school network' },
      { tag: 'MATH IA', title: 'Air resistance and optimal launch angle', detail: 'Modelling the maximum distance of a Nerf bullet' },
      { tag: 'PREPRINT', title: 'Ising model with MCMC', detail: 'Published on Zenodo', href: 'https://doi.org/10.5281/zenodo.23817340', hrefLabel: 'DOI 10.5281/zenodo.23817340' },
      { tag: 'WRITING', title: 'CS articles on Medium', detail: 'On AI paradoxes · papers shared on LinkedIn and arXiv' },
      { tag: 'UCSC', title: 'C For Everyone: Programming Fundamentals', detail: 'University of California, Santa Cruz' },
      { tag: 'SELF-STUDY', title: 'Kaggle Python and edX CS programs', detail: 'Online courses outside the school curriculum' },
      { tag: 'ROBO CLASSES', title: 'Arduino Levels 1 to 3', detail: 'Introductory hardware coursework' },
      { tag: 'APPLE-CERTIFIED', title: '9-week iOS and AI-powered coding', detail: 'Swift and Xcode · built working applications' },
      { tag: 'FIRST MODEL', title: 'G9 glider regression', detail: 'Python + Matplotlib · about 70% accurate' },
    ],
  },
  'rec-service': {
    mono: '// THE RECORD · 03 · LEADERSHIP & SERVICE',
    headline: ['LEADERSHIP', 'AND SERVICE.'],
    items: [
      { tag: 'STUDENT LEADERSHIP', title: 'Deputy Head of House Committee', detail: 'Grades 10 and 11 · selected 1 of 8 from 70+ applicants · organized the school-wide ECA Fair' },
      { tag: 'TEDx', title: "Speaker and co-organizer, GIS's first TEDx", detail: '1 of 7 speakers from 50 applicants · "Digital Footprints" · managed AV and the YouTube channel' },
      { tag: 'ATHLETICS', title: 'Captain, U16 volleyball', detail: 'Middle blocker and setter · 3 years · placed 5th, then 2nd, then the season ended early with the team in 2nd · 4th in a national contest · advocated for third spaces in Dubai' },
      { tag: 'PYTHON CLUB', title: "Founder, the school's first", detail: 'Grades 6 to 8 · introductory curriculum focused on computational thinking' },
      { tag: 'MATH CLUB', title: 'Co-founder', detail: 'Grades 6 to 8 · Sudoku, brain teasers, infographic lessons' },
      { tag: 'AI IN BUSINESS CLUB', title: 'Co-founder', detail: 'Intended to expand AI and entrepreneurship at school; the war prevented its completion' },
      { tag: 'AMBASSADOR', title: 'Student Ambassador', detail: 'Represented the school at competitions' },
      { tag: 'LOCAL BUSINESS', title: 'Websites and social media', detail: 'For businesses without the budget for a digital presence' },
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
  body: 'This site is one of several projects still in development. I am preparing applications to computer science programs.',
};

export const FINAL = {
  mono: '// NEXT LINE',
  headline: ['WHAT’S THE', 'NEXT LINE?'],
  body: 'I am looking for a computer science program that treats access as part of its mission and gives me room to keep building after the coursework ends.',
  links: [
    { label: 'Email', href: 'mailto:muhammadmusa.ahmad30@gmail.com' },
    { label: 'AlumnX Email', href: 'mailto:m.musa.ahmad@alumnx.net' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/musa-ahmad-a7059a34a/' },
    { label: 'GitHub', href: 'https://github.com/MMA-09' },
  ],
};

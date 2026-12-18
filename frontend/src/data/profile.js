export const GITHUB_USER = 'sridhantDalai'

export const profile = {
  name: 'Sridhant Dalai',
  handle: 'SRIDHANT',
  tagline: 'vibe coder',
  bio: "Hi, I'm Sridhant Dalai, a developer passionate about web development since sixth grade. I study Electronics and Communication Engineering at National Institute of Technology Patna, although my real interests are coding, blockchain, and data science. Originally from Visakhapatnam, Andhra Pradesh, I currently live in Mumbai, constantly building and exploring technology.",
  traits: [
    { k: 'ORIGIN', v: 'Visakhapatnam, AP' },
    { k: 'BASE', v: 'Mumbai' },
    { k: 'GUILD', v: 'NIT Patna · ECE' },
  ],
  interests: [
    { name: 'Web Development', icon: '⌘', color: '#22e6ff' },
    { name: 'Blockchain', icon: '⛓', color: '#b6ff3b' },
    { name: 'Data Science', icon: '◈', color: '#ff2bd6' },
  ],
  gallery:
    'I love traveling, exploring new places, discovering cultures, and adventures.',
}

export const socials = [
  {
    name: 'GitHub',
    handle: '@sridhantDalai',
    link: 'https://github.com/sridhantDalai',
    color: '#c7b8ff',
    glyph: 'GH',
  },
  {
    name: 'Instagram',
    handle: '@sridhant_07z',
    link: 'https://instagram.com/sridhant_07z',
    color: '#ff4fa3',
    glyph: 'IG',
  },
  {
    name: 'LinkedIn',
    handle: 'Sridhant Dalai',
    link: 'https://www.linkedin.com/in/sridhant-dalai-44738a376/',
    color: '#3aa0ff',
    glyph: 'IN',
  },
  {
    name: 'Gmail',
    handle: 'sridhant.dev@gmail.com',
    link: 'mailto:sridhant.dev@gmail.com',
    color: '#ff5a4f',
    glyph: '@',
  },
]

/* Team project that lives outside the user's own GitHub account. */
export const guildRaids = [
  {
    name: 'Tatva-Official-site',
    title: 'Tatva 2026',
    description: 'Team collaboration — the official website for Tatva 2026.',
    language: 'JavaScript',
    homepage: null,
    html_url: 'https://github.com/anurag3407/Tatva-Official-site',
    pushed_at: null,
    stargazers_count: 0,
    raid: true,
  },
]

/* Repos never shown as quests (scratch / profile / test repos). */
export const HIDDEN_REPOS = new Set([
  'sridhantdalai',
  'status',
  'testbatches',
  'testbatches7',
  'demo123',
])

export const PRETTY_NAMES = {
  sih2026PS: 'SIH 2026 PS',
  ngl: 'NGL',
  dsa: 'DSA Sheet',
  TheOs: 'TheOS',
  isCat: 'isCat',
  rePlate: 'rePlate',
  SkyRate: 'SkyRate',
  GadiWala: 'GadiWala',
  turnSafe: 'TurnSafe',
  traceScript: 'TraceScript',
  studyStudio: 'StudyStudio',
  flashVault: 'FlashVault',
  'trentorch-solutions': 'TrenTorch Solutions',
}

export const LANG_COLORS = {
  JavaScript: ['#ffe14d', '#ff8a00'],
  TypeScript: ['#4da3ff', '#7b5cff'],
  Python: ['#3cf2c4', '#2a7bff'],
  'Jupyter Notebook': ['#ff8a3d', '#ff2bd6'],
  HTML: ['#ff6b3d', '#ffd23d'],
  CSS: ['#6b8cff', '#22e6ff'],
  default: ['#b18cff', '#22e6ff'],
}

export const langColors = (lang) => LANG_COLORS[lang] || LANG_COLORS.default

/* Snapshot used when the GitHub API is rate-limited or offline. */
export const FALLBACK_REPOS = [
  ['traceScript', 'Python', '2026-12-17', null, 'An application that traces your pen or pencil and stimulates what might you have written.'],
  ['dsa', 'Jupyter Notebook', '2026-11-10', null, 'own personal dsa sheet progress'],
  ['trentorch-solutions', 'Python', '2026-11-09', null, 'My TrenTorch solutions'],
  ['expresso', null, '2026-10-23', null, 'remake expresso 2.O'],
  ['sih2026PS', 'JavaScript', '2026-10-19', 'https://sih2026-ps.vercel.app', 'A backup archive of SIH 2026 problem statements to help preserve access to the original data.'],
  ['studyStudio', 'JavaScript', '2026-10-17', 'https://study-studio-nine.vercel.app', 'StudyStudio is an AI-powered learning platform that transforms educational content into active learning.'],
  ['SkyRate', 'Python', '2026-09-26', 'https://sky-rate-frontend.vercel.app/dashboard', 'SkyRate: an AI-powered airfare intelligence platform that predicts price trends.'],
  ['TheOs', null, '2026-09-06', null, 'Building an OS from scratch'],
  ['portfolio', 'JavaScript', '2026-09-05', 'https://portfolio-one-fawn-cv0a47vf5f.vercel.app', null],
  ['isCat', 'Jupyter Notebook', '2026-08-25', null, 'A Cat-vs-Not-Cat image classifier built from scratch using Python and NumPy.'],
  ['Spotify_Recomendation_Engine-', 'Jupyter Notebook', '2026-08-13', null, null],
  ['bombay_house_predictor', 'JavaScript', '2026-07-22', 'https://bombay-house-predictor.vercel.app', 'AI-powered Mumbai property price predictor built with CatBoost.'],
  ['stock-market-analysis-', 'Jupyter Notebook', '2026-06-01', null, 'coursea assignment'],
  ['rePlate', 'TypeScript', '2026-04-12', 'https://re-plate-nu.vercel.app', null],
  ['flashVault', 'JavaScript', '2026-04-02', 'https://flash-vault-beta.vercel.app', 'A site where u can share and transfer files completely anonymously'],
  ['ngl', 'JavaScript', '2026-03-23', 'https://ngl-ebon.vercel.app', 'tried to make NOT GONNA LIE (NGL)'],
  ['GadiWala', 'JavaScript', '2026-01-29', null, 'Website for comparing the sharing rikshaw prices.'],
  ['turnSafe', 'JavaScript', '2026-01-04', 'https://turn-safe.vercel.app', 'Google Tech Sprint 2025'],
  ['dashboard', 'JavaScript', '2025-07-11', 'https://dashboard-rose-tau-91.vercel.app', null],
].map(([name, language, pushed, homepage, description]) => ({
  name,
  language,
  pushed_at: `${pushed}T00:00:00Z`,
  homepage,
  description,
  html_url: `https://github.com/sridhantDalai/${name}`,
  stargazers_count: 0,
  fork: false,
}))

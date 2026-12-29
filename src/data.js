// All portfolio content lives here, so updating the site means editing this one file.
// Case study text lives in src/caseStudies.js.
//
// Anything set with todo('…') shows as a visible amber TODO on the page.
// Replace the whole todo(…) call with your real value to clear it.
const base = import.meta.env.BASE_URL

export const todo = (note) => ({ todo: note })

export const siteUrl = 'https://krishtaliyan.github.io/KrishTaliyan-Portfolio/'

export const profile = {
  name: 'Krish Taliyan',
  firstName: 'Krish',
  role: 'Full-stack developer',
  resume: `${base}Krish_Taliyan_Resume.pdf`,
  email: 'krishtaliyan132@gmail.com',
  location: 'Phagwara, Punjab, India',
  github: 'https://github.com/KrishTaliyan',
  linkedin: 'https://www.linkedin.com/in/krish-taliyan/',
  leetcode: 'https://leetcode.com/u/KrishTaliyan/',
  hackerrank: 'https://www.hackerrank.com/profile/krishtaliyan132',
  openTo: 'Open to internships & full-time roles',
  availability: todo('Add graduation month, target role and start date'),
}

// Get a free access key at https://web3forms.com (it is emailed to you) and paste it here.
// The key is meant to be public. While it is empty, the form opens the visitor's email app.
export const web3formsKey = ''

export const about = [
  "I'm a full-stack developer studying Computer Science and Engineering at Lovely Professional University. I like products where several people depend on the same live information: an on-call team changing shifts, or fans following the same match.",
  'I work across the whole product: data models in MongoDB, APIs in Express, permissions checked on the server, and React interfaces that stay clear when the connection drops or the data is missing.',
]

export const stats = [
  { value: '300+', label: 'Coding problems solved', link: profile.leetcode, linkLabel: 'LeetCode' },
  { value: '5★', label: 'Gold rating in Java', link: profile.hackerrank, linkLabel: 'HackerRank' },
  { value: '8.14', label: 'CGPA at LPU' },
]

export const skillGroups = [
  { title: 'Frontend', items: ['React', 'Next.js', 'React Native', 'Tailwind CSS', 'HTML', 'CSS'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'WebSockets', 'JWT auth'] },
  { title: 'Languages', items: ['JavaScript', 'Java', 'Python', 'C++', 'C'] },
  { title: 'Data', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQLite'] },
  { title: 'AI', items: ['LangChain.js', 'Gemini API'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Postman', 'Vitest', 'Linux / Ubuntu', 'VS Code'] },
]

export const timeline = [
  {
    when: "Aug '23 – Present",
    kind: 'Education',
    title: 'B.Tech, Computer Science and Engineering',
    org: 'Lovely Professional University · Phagwara, Punjab',
    points: ['Current CGPA: 8.14.'],
  },
  {
    when: "Jun '25 – Jul '25",
    kind: 'Training',
    title: 'MERN Stack Development',
    org: 'Cipher Schools',
    link: 'https://www.cipherschools.com/certificate/preview?id=68b1620d2fc2842f5da5a863',
    linkLabel: 'View certificate',
    points: [
      'Built full-stack apps with MongoDB, Express.js, React and Node.js.',
      'Wrote CRUD features and REST APIs, and connected them to component-based React interfaces.',
      'Added authentication, routing and state management.',
    ],
  },
  {
    when: "Mar '21 – May '22",
    kind: 'Education',
    title: 'Intermediate (PCM)',
    org: 'J.P. International School · Meerut, Uttar Pradesh',
    points: ['Graduated with 91%.'],
  },
]

const media = (name) => `${base}media/${name}`

export const featured = [
  {
    slug: 'opsrelay',
    title: 'OpsRelay',
    subtitle: 'Incident handoff platform',
    category: 'Full stack',
    date: 'Dec 2026',
    role: 'Solo project',
    accent: '#2dd4bf',
    accent2: '#fb923c',
    summary:
      'Helps on-call teams pass incidents between shifts with full context, so the next engineer knows what was ruled out and what to do next.',
    highlights: [
      ['Live SLA countdown', 'on every incident'],
      ['Continuity check', 'flags missing information in a handoff'],
      ['Fixed record', 'published handoffs keep severity, status and owner'],
      ['Three home pages', 'for Viewer, Engineer and Administrator'],
      ['Search with Ctrl+K', 'across incidents, handoffs, runbooks, services and people'],
      ['Insights', 'on response time, SLA and handoff quality'],
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'TanStack Query', 'Tailwind CSS', 'Vitest'],
    live: 'https://client-mauve-beta-96.vercel.app/',
    liveNote: 'Demo accounts available',
    code: 'https://github.com/KrishTaliyan/OPSRELAY',
    desktop: media('opsrelay-desktop'),
    phone: media('opsrelay-phone'),
    loop: media('opsrelay-loop.mp4'),
    desktopAlt: 'OpsRelay engineer home page with the next deadline, active incidents and pending handoffs',
    phoneAlt: 'OpsRelay on a phone',
  },
  {
    slug: 'krikbuzz-live',
    title: 'Krikbuzz Live',
    subtitle: 'Real-time cricket fan app',
    category: 'Real time',
    date: 'Dec 2026',
    role: 'Solo project',
    accent: '#c6ff33',
    accent2: '#16a34a',
    summary: 'A second-screen app where fans follow a match ball by ball, predict the next over and chat with other fans.',
    highlights: [
      ['Ball by ball', 'live score, commentary and reactions'],
      ['No missed balls', 'they replay in order after a lost connection'],
      ['Win predictor', 'recalculated on every ball'],
      ['Next-over predictions', 'with points, streaks and a leaderboard'],
      ['Ask the match', "answers only from that match's live data"],
      ['Installable', 'with an offline scorecard and wicket alerts'],
    ],
    tags: ['React', 'Node.js', 'Express', 'WebSockets', 'MongoDB', 'Redis', 'Gemini API'],
    live: 'https://krikbuzz-live-sand.vercel.app/',
    liveNote: 'Demo uses simulated match data.',
    code: 'https://github.com/KrishTaliyan/krikbuzz-live',
    desktop: media('krikbuzz-desktop'),
    phone: media('krikbuzz-phone'),
    loop: media('krikbuzz-loop.mp4'),
    desktopAlt: 'Krikbuzz Live match screen with the score, win predictor, next-over prediction and Ask the match',
    phoneAlt: 'Krikbuzz Live match screen on a phone',
  },
  {
    slug: 'fin-scout',
    title: 'Fin-Scout',
    subtitle: 'AI investment research',
    category: 'AI',
    date: 'Jul 2026',
    role: 'Solo project',
    accent: '#60a5fa',
    accent2: '#22d3ee',
    summary:
      'AI-powered investment research desk: enter a company and it turns financial signals, competitive position, news and risks into a clear invest-or-pass verdict.',
    tags: ['AI', 'LangChain', 'Gemini', 'Finance'],
    live: 'https://fin-scout-phi.vercel.app/',
    liveNote: 'AI demo, not financial advice',
    code: 'https://github.com/KrishTaliyan/FinScout',
    desktop: media('finscout-desktop'),
    desktopAlt: 'Fin-Scout home page with the company search',
  },
]

export const moreProjects = [
  {
    title: 'NearBitez',
    subtitle: 'Food ordering app',
    date: 'Jun 2026',
    description:
      'Food ordering for customers and restaurant owners: restaurant discovery, cart and orders, with JWT sign-in, protected routes and a separate role for each side.',
    tags: ['React', 'React Native', 'Node.js', 'Express.js', 'MongoDB'],
    live: 'https://near-bitez.vercel.app/',
    code: 'https://github.com/sanjuvemula/NearBytes',
    credit: 'Team project. Code is in the sanjuvemula/NearBytes repository.',
    note: todo('Name your teammates and describe your part'),
    phones: [media('nearbitez-phone-1'), media('nearbitez-phone-2')],
  },
  {
    title: 'Startup-to-Corporate Connect',
    subtitle: 'Partnership platform',
    date: 'Nov 2025',
    description: 'Startups and corporates find partners through structured profiles and a dashboard for each role.',
    tags: ['MERN', 'JWT auth', 'Role-based access'],
    live: 'https://startup-to-corporate-project-fawn.vercel.app/',
    code: 'https://github.com/KrishTaliyan/Startup-to-Corporate-Project',
    image: media('startup'),
  },
  {
    title: 'PowerSense AI',
    subtitle: 'Outage dashboard',
    date: 'Feb 2026',
    description: 'Turns power-pole signals into a response path: spot the outage, send a crew and confirm the repair.',
    tags: ['MERN', 'AI insights', 'Network map'],
    live: 'https://power-sense-ai-gamma.vercel.app/',
    code: 'https://github.com/KrishTaliyan/PowerSense-AI',
    image: media('powersense'),
  },
  {
    title: 'Hack-Verge',
    subtitle: 'Hackathon platform',
    description: 'One place to organise, run and judge a hackathon, instead of scattered forms, chats and spreadsheets.',
    tags: ['MERN', 'Dashboards'],
    live: 'https://hack-verge-nine.vercel.app/',
    code: 'https://github.com/KrishTaliyan/Hack_Verge',
    image: media('hackverge'),
  },
  {
    title: 'AI Chatbot',
    subtitle: 'Voice assistant',
    description: 'A voice assistant powered by Gemini, with live conversation, a choice of voices and spoken replies.',
    tags: ['Gemini', 'Voice', 'Text to speech'],
    live: 'https://ai-chat-bot-beryl.vercel.app/',
    code: 'https://github.com/KrishTaliyan/AI_ChatBot',
    image: media('chatbot'),
  },
]

export const projects = [...featured, ...moreProjects]

// Dates are the ones printed on the certificates.
export const certifications = [
  {
    issuer: 'HKUST on Coursera',
    title: 'Software Engineering: Implementation and Testing',
    date: 'May 2024',
    image: media('cert-coursera'),
    verify: 'https://coursera.org/verify/34ZDSB2MSYV6',
  },
  {
    issuer: 'CipherSchools',
    title: 'Git and GitHub',
    date: 'Jun 2025',
    image: media('cert-github'),
    verify: 'https://www.cipherschools.com/certificate/preview?id=684823404f9ff73e6af30b83',
  },
  {
    issuer: 'AWS on Forage',
    title: 'Solutions Architecture Job Simulation',
    date: 'Dec 2024',
    image: media('cert-aws'),
  },
]

export const nav = [
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

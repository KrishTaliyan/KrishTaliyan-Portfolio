// All portfolio content lives here, so updating the site means editing this one file.
// Case study text lives in src/caseStudies.js.
//
// Anything set with todo('…') shows as an amber TODO in `npm run dev`. It never appears on the published site.
// Replace the whole todo(…) call with your real value to clear it.
const base = import.meta.env.BASE_URL

export const todo = (note) => ({ todo: note })

export const siteUrl = 'https://krishtaliyan.github.io/KrishTaliyan-Portfolio/'

export const profile = {
  name: 'Krish Taliyan',
  firstName: 'Krish',
  role: 'Full Stack Developer | Software Engineer',
  resume: `${base}Krish_Taliyan_Resume.pdf`,
  email: 'krishtaliyan132@gmail.com',
  location: 'Phagwara, Punjab, India',
  github: 'https://github.com/KrishTaliyan',
  linkedin: 'https://www.linkedin.com/in/krish-taliyan711/',
  linkedinLabel: 'in/krish-taliyan711',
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

export const stats = [{ value: '8.14', label: 'CGPA at LPU' }]

export const achievements = [
  { value: '300+', label: 'Coding problems solved', link: profile.leetcode, linkLabel: 'LeetCode' },
  { value: '5★', label: 'Gold rating in Java', link: profile.hackerrank, linkLabel: 'HackerRank' },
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

// Shown in this order everywhere: the hero list, the hero preview and the projects.
export const featured = [
  {
    slug: 'nearbitez',
    scene: 'nearbitez',
    flagship: true, // gets the large section above the other projects
    title: 'NearBitez',
    subtitle: 'Food ordering app',
    category: 'Full stack',
    date: 'Jun 2026',
    role: 'Team project',
    accent: '#2dd4bf',
    accent2: '#7dd3fc',
    summary:
      'Food ordering from kitchens close by, with separate sides for customers, restaurant owners and admins.',
    highlights: [
      ['Order tracking', 'updates live over Socket.IO'],
      ['Owner dashboard', 'for menu, orders, analytics and chat'],
      ['Tiffin plans', 'weekly or monthly meals from a home kitchen'],
      ['Fun Zone', 'food games that earn coupons and NearCoins'],
      ['Installable', 'with an offline fallback'],
      ['Sign-in', 'by email code or Google'],
    ],
    tags: ['React', 'React Native', 'Node.js', 'Express', 'Socket.IO', 'MongoDB', 'Cloudinary'],
    live: 'https://near-bitez.vercel.app/',
    liveNote: 'Screenshots show sample restaurants',
    code: 'https://github.com/KrishTaliyan/Near_Bitez',
    codePublic: false, // set to true once the repository is public
    desktop: media('nearbitez-desktop'),
    phone: media('nearbitez-phone-1'),
    phone2: media('nearbitez-phone-2'),
    loop: media('nearbitez-loop.mp4'),
    desktopAlt: 'NearBitez customer home page with search, cuisine filters, NearCoins and popular kitchens nearby',
    phoneAlt: 'NearBitez home screen on a phone',
    phone2Alt: 'NearBitez restaurant list on a phone, with ratings, delivery times and distances',
    // Shown on the case study page.
    screens: [
      {
        src: media('nearbitez-tracking'),
        title: 'Order tracking',
        text: 'Every step from placed to delivered, with the time it happened.',
        alt: 'NearBitez order page showing an order being prepared, with six status steps and a timeline',
      },
      {
        src: media('nearbitez-owner'),
        title: 'Owner dashboard',
        text: 'Incoming orders, today’s numbers and the switch that opens or closes the kitchen.',
        alt: 'NearBitez restaurant dashboard with the order queue, today’s sales and quick actions',
      },
    ],
  },
  {
    slug: 'krikbuzz-live',
    scene: 'krikbuzz',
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
    slug: 'opsrelay',
    scene: 'opsrelay',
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
    live: 'https://opsrelay-fb78.onrender.com/',
    liveNote: 'Demo accounts available',
    code: 'https://github.com/KrishTaliyan/OPSRELAY',
    desktop: media('opsrelay-desktop'),
    phone: media('opsrelay-phone'),
    loop: media('opsrelay-loop.mp4'),
    desktopAlt: 'OpsRelay engineer home page with the next deadline, active incidents and pending handoffs',
    phoneAlt: 'OpsRelay on a phone',
  },
  {
    slug: 'fin-scout',
    scene: 'finscout',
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
    desktopAlt: 'Fin-Scout research file for Infosys, with an invest verdict and a score of 78 out of 100',
  },
  {
    slug: 'email-scheduler',
    scene: 'email',
    caseStudy: false,
    title: 'Email Scheduler',
    subtitle: 'Bulk email scheduling',
    category: 'Backend',
    date: 'Oct 2026',
    accent: '#a78bfa',
    accent2: '#fbbf6b',
    summary:
      'Schedule an email to as many as 1,000 people. Each one is saved, queued and sent on time, within an hourly limit you set.',
    highlights: [
      ['Nothing gets lost', 'PostgreSQL holds the record, so the queue can be rebuilt from it'],
      ['No duplicate sends', 'stable job IDs and idempotency keys reject repeats'],
      ['Shared rate limit', 'Redis keeps every worker inside one hourly window'],
      ['Automatic retries', 'with growing delays, then a clear failed state'],
      ['CSV import', 'addresses are cleaned and deduplicated'],
      ['Google sign-in', 'with PKCE and an HttpOnly session cookie'],
    ],
    tags: ['TypeScript', 'React', 'Express', 'PostgreSQL', 'Prisma', 'BullMQ', 'Redis'],
    live: 'https://email-scheduler-orpin-delta.vercel.app/',
    liveHidden: true, // its /auth/status request never answers. Delete this line once the backend works again.
    liveNote: 'Live demo is offline for now',
    code: 'https://github.com/KrishTaliyan/Email-Scheduler',
    codePublic: false, // set to true once the repository is public
    flow: [
      ['Compose', 'Up to 1,000 recipients'],
      ['PostgreSQL', 'One row per email'],
      ['BullMQ', 'Waits for the send time'],
      ['Redis limit', 'Holds the hourly cap'],
      ['SMTP', 'Sent, or retried'],
    ],
  },
]

export const moreProjects = [
  {
    title: 'InnoBridge',
    accent: '#60a5fa',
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
    accent: '#34d399',
    subtitle: 'Outage dashboard',
    date: 'Feb 2026',
    description: 'Turns power-pole signals into a response path: spot the outage, send a crew and confirm the repair.',
    tags: ['MERN', 'AI insights', 'Network map'],
    live: 'https://power-sense-ai-gamma.vercel.app/',
    code: 'https://github.com/KrishTaliyan/PowerSense-AI',
    image: media('powersense'),
  },
  {
    title: 'HackVerge',
    accent: '#2dd4bf',
    subtitle: 'Hackathon platform',
    description: 'One place to organise, run and judge a hackathon, instead of scattered forms, chats and spreadsheets.',
    tags: ['MERN', 'Dashboards'],
    live: 'https://hack-verge-nine.vercel.app/',
    code: 'https://github.com/KrishTaliyan/Hack_Verge',
    image: media('hackverge'),
  },
  {
    title: 'AI Chatbot',
    accent: '#a78bfa',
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
    verify: todo('Add a public link for the AWS certificate, if Forage gives you one'),
  },
]

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'featured', label: 'Featured' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

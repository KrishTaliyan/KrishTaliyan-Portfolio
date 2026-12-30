// Case study text. Facts come from each project's README, ARCHITECTURE.md and source code.
// Set `draft` to false once Krish has read and corrected a page: it removes the TODO note.

import { todo } from './data'

export const caseStudies = {
  nearbitez: {
    draft: true,
    intro: 'Order from kitchens minutes away, not miles.',
    stack: {
      Web: 'React 19, Vite, Tailwind CSS, React Router, installable as a PWA',
      Mobile: 'React Native with Expo',
      Backend: 'Node.js, Express 5, Socket.IO, JSON Web Tokens, Google sign-in',
      Data: 'MongoDB with Mongoose, Cloudinary for images',
    },
    problem: [
      'Small local kitchens and tiffin services are hard to find in the big delivery apps, and food from far away arrives late and cold.',
      'NearBitez shows kitchens close to the customer. It has to serve three groups at once: customers who order and track, restaurant owners who run a menu and a queue of orders, and admins who look after the platform.',
    ],
    role: todo('NearBitez is a team project. Write what you personally built, for example the web app, the API, the dashboards or the mobile app. Use a list of paragraphs, like the other case studies.'),
    architecture: {
      caption: 'The website and the mobile app share one API. The server works out every price and decides who may change an order.',
      rows: [
        [
          { title: 'Web app', text: 'Customer, restaurant and admin' },
          { title: 'Mobile app', text: 'React Native, same API' },
        ],
        [
          { title: 'REST API', text: 'Menus, cart, checkout, rewards', key: true },
          { title: 'Socket.IO', text: 'A private room for each user' },
        ],
        [
          { title: 'MongoDB', text: 'Users, menus, orders, rewards' },
          { title: 'Cloudinary', text: 'Food and restaurant photos' },
        ],
      ],
      links: ['HTTPS + WebSocket', 'Mongoose'],
    },
    challenge: {
      title: 'Placing an order exactly once',
      body: [
        'One tap on “Place order” changes several records: the cart is emptied, a coupon is used, reward points are spent and the order is written. A double tap, or two customers using the last coupon together, could create two orders or give a discount away twice.',
        'Each step only succeeds if the record is still in the state the server just read. The cart can be claimed by one request, a coupon only below its usage limit, and points only while the balance covers them. The second tap finds the cart already taken and is refused.',
        'Every finished step also records how to undo itself. If a later one fails, the server runs those in turn, so the customer gets back the cart, the coupon and the points.',
      ],
    },
    decisions: [
      ['Prices come from the menu', 'The browser sends dishes and quantities. The server looks up each price and works out the fees, tax and discounts.'],
      ['Orders only move forward', 'A restaurant cannot skip a step. If two devices answer the same order at once, one succeeds and the other is told to refresh.'],
      ['The server picks the live room', 'A connection joins its own updates based on its verified login, so nobody can listen to another person’s orders.'],
      ['Live updates with a safety net', 'Status changes arrive over Socket.IO. The tracking page also checks again every few seconds, in case the connection drops.'],
    ],
    result: [
      'NearBitez is live on the web. It covers the whole path of an order: find a kitchen, order, track it, and review it afterwards. Restaurants and admins have their own dashboards.',
      'Automated tests cover the risky parts, such as double taps, shared coupons, points and who can see what.',
    ],
    improve: [
      'Add online payment. Orders are cash on delivery today.',
      'Give delivery partners a live location on the map.',
      'Publish the Android app on the Play Store.',
    ],
  },

  opsrelay: {
    draft: true,
    intro: 'Every incident has an owner. Every handoff has context.',
    stack: {
      Frontend: 'React 19, Vite, Tailwind CSS 4, React Router, TanStack Query, React Hook Form, Recharts',
      Backend: 'Node.js 22, Express 5, Mongoose, Zod, JSON Web Tokens',
      Data: 'MongoDB',
      Testing: 'Vitest, Supertest, React Testing Library, GitHub Actions',
    },
    problem: [
      'Incidents outlive shifts. When one engineer leaves and another arrives, the investigation so far, the blockers and the next step usually travel through chat messages or memory.',
      'Work gets repeated, and nobody can say for certain who was responsible.',
    ],
    role: [
      'I designed and built OpsRelay on my own: the data model, the API and its permission rules, the React interface, the tests and the deployment.',
    ],
    architecture: {
      caption: 'The server decides every permission and freezes the handoff. The browser sends only incident IDs and the engineer’s notes.',
      rows: [
        [{ title: 'React app', text: 'Router, TanStack Query, forms' }],
        [
          { title: 'Middleware', text: 'Origin check, session, role, Zod validation' },
          { title: 'Controllers', text: 'HTTP in and out' },
          { title: 'Services and policies', text: 'Business rules, snapshots, SLA', key: true },
        ],
        [{ title: 'MongoDB', text: 'Incidents, handoffs, audit trail' }],
      ],
      links: ['JSON + HttpOnly cookie', 'Mongoose'],
    },
    challenge: {
      title: 'Handing over live incidents without losing the record',
      body: [
        'A handoff has to do two opposite things. It must stay exactly as it was when it was published, and the incidents inside it must keep moving under a new owner.',
        'Publishing makes the server copy each incident from the database into the handoff: severity, status, assignee, deadline and the latest investigation note. Names are stored as text, so renaming a service later does not rewrite history. The page then shows what has changed since, next to the frozen copy.',
        'Accepting is the risky moment. Each step updates one document only if it is still in the expected state, so when two people accept at once, exactly one succeeds. The handoff and the incidents it moves share a MongoDB transaction.',
      ],
    },
    decisions: [
      ['Permissions come from the server', 'Detail responses include what the user may do, worked out by the same policy code that enforces it. The interface only shows or hides actions.'],
      ['SLA state is calculated, not stored', 'It depends on the clock, so it is worked out on read and can never be stale.'],
      ['Gaps never block publishing', 'The continuity check lists open questions, such as “9 of 11 answered”, and leaves the decision to the engineer.'],
      ['One history entry per change', 'Every incident change is recorded with its author and time in an append-only audit trail.'],
    ],
    result: [
      'OpsRelay is live with demo accounts for a viewer and an engineer. It covers the full path: report an incident, hand it over, accept it, resolve it and write the postmortem.',
      'The README records 210 passing tests: 159 on the server and 51 on the client. GitHub Actions runs them on every push to main.',
    ],
    improve: [
      'Connect real alerting tools. Today, incidents come only from what people record.',
      'Send email or push notifications, so a waiting handoff reaches the next engineer outside the app.',
      'Match similar incidents by meaning. The current version compares tags, title words and service.',
    ],
  },

  'krikbuzz-live': {
    draft: true,
    intro: 'Your match. Your moment. Live.',
    stack: {
      Frontend: 'React, Vite, Tailwind CSS, React Router, Framer Motion',
      Backend: 'Node.js 22, Express 5, native WebSockets (ws), Web Push',
      Data: 'MongoDB, Redis pub/sub for more than one server',
      AI: 'Gemini, through an OpenAI-compatible API',
      Testing: 'Vitest, Supertest, mongodb-memory-server',
    },
    problem: [
      'Fans often follow a match on a phone, on a connection that drops. Most of what they miss is gone when they come back: the score has moved and the balls in between are lost.',
      'Krikbuzz Live keeps every fan on the same ball, and gives them something to do between deliveries. I built it for Round 2 of India AI Open.',
    ],
    role: [
      'I designed and built Krikbuzz Live on my own: the ball simulator, the WebSocket server, predictions and scoring, the AI features and the installable React app.',
    ],
    architecture: {
      caption: 'Each ball is stored before it is announced. That order is what makes the replay reliable.',
      rows: [
        [{ title: 'Fan’s browser', text: 'Remembers the last ball it saw' }],
        [
          { title: 'WebSocket hub', text: 'Sends live balls, replays missed ones', key: true },
          { title: 'REST API', text: 'Accounts, predictions, chat' },
          { title: 'Ball simulator', text: 'Stores a ball, then announces it' },
        ],
        [
          { title: 'MongoDB', text: 'Balls, predictions, chat' },
          { title: 'AI provider', text: 'Moderation, commentary, answers' },
        ],
      ],
      links: ['HTTPS + WebSocket', 'Store first, then publish'],
    },
    challenge: {
      title: 'Never miss a ball, never show one twice',
      body: [
        'The obvious approach is to read the missed balls from the database, then subscribe to live ones. It loses any ball bowled between those two steps.',
        'Krikbuzz does it the other way round. A returning fan joins the live room first, and new balls wait in a buffer. The server then reads the missed balls from MongoDB, sends them in order, and empties the buffer while skipping anything already sent.',
        'Every ball has an increasing number, and each connection remembers the last one it sent. Because a ball is saved before it is announced, it is always in the database, the buffer or both.',
      ],
    },
    decisions: [
      ['The AI never writes a number', 'For “Ask the match”, the model picks which fact answers the question and leaves a placeholder. The server fills in the value, or says it could not check.'],
      ['The score is rebuilt from the balls', 'There is no separate total to drift. One stored list of deliveries is the only source of truth.'],
      ['Slow connections are dropped, not queued', 'Server memory stays limited, and the replay catches the fan up when they reconnect.'],
      ['The match locks predictions, not a timer', 'A pick closes on the first ball of the over, so nobody can predict an over they have seen start.'],
    ],
    result: [
      'The demo match plays in a loop, so there is always a game to follow.',
      'In a load test against the live server on 26 December, 50 fans received every ball in order, with half of the deliveries arriving within 165 ms. Ten fans who dropped off caught up with no gaps or duplicates.',
    ],
    improve: [
      'Connect a real match feed. The rules engine already works from stored balls, whatever their source.',
      'Cache recent balls in memory, so many fans reconnecting at once do not repeat the same database query.',
      'Remove the single point of failure: one server still bowls every ball.',
    ],
  },

  'fin-scout': {
    draft: true,
    intro: 'From a company name to a reasoned verdict.',
    stack: {
      Frontend: 'React, Vite, Tailwind CSS, React Router, Axios',
      Backend: 'Node.js, Express, Zod',
      AI: 'LangChain.js, Google Gemini, Google Search grounding',
    },
    problem: [
      'A first look at a company means collecting its finances, position, news and risks from many places, then weighing them against each other.',
      'A general chatbot can do some of this, but it answers in loose text, and it can write a confident profile of a company that does not exist.',
    ],
    role: ['I built Fin-Scout on my own: the React dashboard, the Express API, and the LangChain and Gemini workflow behind it.'],
    architecture: {
      caption: 'Facts and judgment are separate steps, and both must match a schema before anything reaches the page.',
      rows: [
        [{ title: 'React dashboard', text: 'Shows facts first, then the verdict' }],
        [
          { title: 'Research notes', text: 'Gemini with Google Search' },
          { title: 'Fact sheet', text: 'Structured and checked with Zod', key: true },
          { title: 'Judgment', text: 'Four scores, then Invest or Pass' },
        ],
        [{ title: 'Google Gemini', text: 'Through LangChain.js' }],
      ],
      links: ['Company name', 'Structured output'],
    },
    challenge: {
      title: 'Getting a dependable answer out of a language model',
      body: [
        'The dashboard needs the same fields every time, so loose text was not enough. Gemini has to return data that matches a Zod schema, and the server rejects or cleans up anything that does not.',
        'The work is split in two. The first step only collects facts and may not give opinions. The second step scores those facts and may not add new ones.',
        'The first step also decides whether the company is real. If it is not, the second model call is skipped and the page says so, instead of scoring an invented profile.',
      ],
    },
    decisions: [
      ['Show facts before the verdict', 'The fact sheet appears as soon as it is ready, so there is something to read while the scores are worked out.'],
      ['Search has a time limit', 'If Google Search grounding takes longer than seven seconds, the app continues with the model alone.'],
      ['Weak evidence means Pass', 'The model is told to prefer Pass when facts are thin, and to report low confidence.'],
      ['No database', 'Recent searches stay in the browser and reports are cached for 30 minutes. That kept the first version simple.'],
    ],
    result: [
      'Fin-Scout is live. It returns a full report with a score, an Invest or Pass verdict, a confidence level, and a place to ask follow-up questions.',
    ],
    improve: [
      'Show the source beside each fact, so readers can check it.',
      'Take prices and financial figures from a market data API instead of the model.',
      'Save reports to an account. They currently disappear when the page is refreshed.',
    ],
  },
}

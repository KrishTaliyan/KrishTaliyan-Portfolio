import { useEffect, useRef, useState } from 'react'
import { profile, projects, skillGroups, timeline } from '../data'
import { scrollToId } from '../lib/scroll'

const commands = {
  help: () => [
    'Available commands:',
    '  whoami      — a quick intro',
    '  skills      — my tech stack',
    '  projects    — things I have built',
    '  education   — where I study',
    '  contact     — how to reach me',
    '  resume      — download my resume',
    '  goto <section> — jump to a section (projects, skills, contact…)',
    '  clear       — clear the screen',
  ],
  whoami: () => [
    `${profile.name} — ${profile.role}`,
    'I build real-time apps, role-based platforms and AI tools.',
    'B.Tech CSE student at LPU · 300+ LeetCode problems · 5★ Java on HackerRank.',
  ],
  skills: () => skillGroups.map((g) => `${g.title.padEnd(15)} ${g.items.join(', ')}`),
  projects: () => [
    ...projects.map((p) => `• ${p.title.padEnd(20)} ${p.liveHidden ? p.liveNote : p.live}`),
    'Tip: type "goto projects" to see them in detail.',
  ],
  education: () => timeline.filter((t) => t.kind === 'Education').map((t) => `${t.when.padEnd(20)} ${t.title}`),
  contact: () => [`email     ${profile.email}`, `github    ${profile.github}`, `linkedin  ${profile.linkedin}`],
  resume: () => {
    const a = document.createElement('a')
    a.href = profile.resume
    a.download = 'Krish_Taliyan_Resume.pdf'
    a.click()
    return ['Downloading resume…']
  },
  ls: () => ['about.md  skills.json  projects/  resume.pdf  contact.txt'],
  date: () => [new Date().toString()],
  sudo: () => ['Nice try 😄 — but you can just email me: ' + profile.email],
  hire: () => ['Excellent choice! 🎉 Opening the contact section…', () => scrollToId('contact')],
}

const intro = [
  { type: 'out', text: `Welcome to krish.sh — an interactive résumé.` },
  { type: 'out', text: `Type "help" to see what I can do. Try "whoami" or "projects".` },
]

export default function Terminal() {
  const [lines, setLines] = useState(intro)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [hIndex, setHIndex] = useState(-1)
  const bodyRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    const el = bodyRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines])

  const run = (raw) => {
    const cmd = raw.trim()
    const [name, ...args] = cmd.toLowerCase().split(/\s+/)
    const next = [...lines, { type: 'in', text: cmd }]
    if (!cmd) return setLines(next)
    if (name === 'clear') return setLines([])
    if (name === 'goto') {
      const target = args[0]
      const id = target === 'certs' ? 'achievements' : target
      if (id && document.getElementById(id)) {
        scrollToId(id)
        return setLines([...next, { type: 'out', text: `Jumping to #${target}…` }])
      }
      return setLines([...next, { type: 'err', text: 'Usage: goto home | about | featured | projects | skills | journey | achievements | contact' }])
    }
    const fn = commands[name]
    if (!fn) return setLines([...next, { type: 'err', text: `command not found: ${name}. Type "help".` }])
    const out = fn(args)
    out.filter((o) => typeof o === 'function').forEach((f) => setTimeout(f, 500))
    setLines([...next, ...out.filter((o) => typeof o === 'string').map((text) => ({ type: 'out', text }))])
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      run(input)
      if (input.trim()) setHistory((h) => [input, ...h])
      setInput('')
      setHIndex(-1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const i = Math.min(hIndex + 1, history.length - 1)
      if (history[i] !== undefined) {
        setHIndex(i)
        setInput(history[i])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const i = hIndex - 1
      setHIndex(Math.max(i, -1))
      setInput(i >= 0 ? history[i] : '')
    } else if (e.key === 'Tab') {
      const match = [...Object.keys(commands), 'clear', 'goto'].find((c) => c.startsWith(input.trim().toLowerCase()))
      // Only complete a half-typed command. Otherwise Tab moves on as usual.
      if (match && input.trim() && match !== input.trim()) {
        e.preventDefault()
        setInput(match)
      }
    }
  }

  const suggestions = ['help', 'whoami', 'skills', 'projects', 'contact']

  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0a0c12] focus-within:border-mint-300">
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="ml-3 font-mono text-xs text-slate-400">krish@portfolio: ~</span>
      </div>
      <div
        ref={bodyRef}
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
        data-lenis-prevent
        className="terminal-scroll h-80 cursor-text overflow-y-auto p-4 font-mono text-[13px] leading-relaxed"
      >
        <div role="log" aria-label="Terminal output">
        {lines.map((l, i) => (
          <div key={i} className="whitespace-pre-wrap break-words">
            {l.type === 'in' ? (
              <span>
                <span className="text-mint-400">➜</span> <span className="text-iris-300">~</span>{' '}
                <span className="text-white">{l.text}</span>
              </span>
            ) : (
              <span className={l.type === 'err' ? 'text-rose-400' : 'text-slate-300'}>{l.text}</span>
            )}
          </div>
        ))}
        </div>
        <div className="flex items-center">
          <span aria-hidden="true">
            <span className="text-mint-400">➜</span>&nbsp;<span className="text-iris-300">~</span>&nbsp;
          </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            className="min-w-0 flex-1 bg-transparent text-base text-white caret-mint-400 outline-none focus-visible:outline-none sm:text-[13px]"
            aria-label="Terminal input"
            spellCheck="false"
            autoComplete="off"
            autoCapitalize="off"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-white/[0.07] px-4 py-3">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              run(s)
              inputRef.current?.focus({ preventScroll: true })
            }}
            className="min-h-9 rounded-md border border-white/20 px-3 font-mono text-xs text-slate-300 transition hover:border-mint-400/50 hover:text-mint-300"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}

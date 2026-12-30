import { useEffect, useRef, useState } from 'react'
import { profile, web3formsKey } from '../data'
import { CheckIcon, CopyIcon, GithubIcon, LinkedinIcon, MailIcon, SendIcon } from './Icons'
import Todo from './Todo'

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: MailIcon, copy: true },
  { label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin, icon: LinkedinIcon },
  { label: 'GitHub', value: 'KrishTaliyan', href: profile.github, icon: GithubIcon },
]

const inputCls =
  'w-full rounded-xl border border-white/30 bg-ink-950 px-4 py-3 text-base text-white placeholder:text-slate-400 transition hover:border-white/50 focus:border-mint-300'

const empty = { name: '', email: '', message: '' }
const MIN_FILL_MS = 3000 // people need longer than this to write a message, simple bots do not

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | loading | success | error | mail
  const trap = useRef(null)
  const openedAt = useRef(0)
  const result = useRef(null)

  useEffect(() => {
    openedAt.current = Date.now()
  }, [])

  useEffect(() => {
    if (status === 'success' || status === 'error') result.current?.focus()
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard blocked: the email link still works */
    }
  }

  const subject = `Portfolio message from ${form.name.trim()}`

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'loading') return

    // Spam check: a hidden box only bots tick, and a form filled in impossibly fast.
    if (trap.current.checked || Date.now() - openedAt.current < MIN_FILL_MS) return setStatus('error')

    if (!web3formsKey) {
      const body = `${form.message}\n\n${form.name}\n${form.email}`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return setStatus('mail')
    }

    setStatus('loading')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: web3formsKey, subject, from_name: form.name, ...form, botcheck: false }),
        signal: AbortSignal.timeout(15000),
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error(data.message)
      setForm(empty)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const loading = status === 'loading'

  return (
    <section data-scene="contact" id="contact" className="section" aria-labelledby="contact-title">
      <div className="container-x">
        <h2 id="contact-title" className="heading contact-heading">
          Let&apos;s talk
        </h2>
      </div>
      <div className="container-x mt-10 grid gap-12 sm:mt-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="text-shade relative z-10">
          <p className="lede">Hiring for an internship or a full-time role? Send me a message, or write to me directly.</p>
          <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {channels.map((c) => (
              <li key={c.label} className="flex items-center gap-4">
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group flex min-h-16 min-w-0 flex-1 items-center gap-4"
                >
                  <c.icon className="h-5 w-5 shrink-0 text-slate-300" />
                  <span className="min-w-0">
                    <span className="block text-sm text-slate-400">{c.label}</span>
                    <span className="block break-words font-medium text-white group-hover:underline">{c.value}</span>
                  </span>
                </a>
                {c.copy && (
                  <button type="button" onClick={copy} aria-label="Copy email address" className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white">
                    {copied ? <CheckIcon className="h-5 w-5 text-mint-300" /> : <CopyIcon className="h-5 w-5" />}
                  </button>
                )}
              </li>
            ))}
          </ul>
          <p className="sr-only" role="status">
            {copied ? 'Email address copied' : ''}
          </p>
        </div>

        <div className="panel p-6 sm:p-8">
          {status === 'success' ? (
            <div ref={result} tabIndex={-1} role="status" className="flex min-h-72 flex-col items-start justify-center">
              <CheckIcon className="h-10 w-10 text-mint-300" />
              <h3 className="mt-4 text-2xl font-semibold text-white">Message sent</h3>
              <p className="mt-2 text-slate-300">Thank you. I&apos;ll reply to the email address you gave.</p>
              <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-6">
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} aria-busy={loading} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">Your name</span>
                  <input required name="name" autoComplete="name" maxLength={100} value={form.name} onChange={set('name')} className={inputCls} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">Your email</span>
                  <input required type="email" name="email" autoComplete="email" maxLength={200} value={form.email} onChange={set('email')} className={inputCls} />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Message</span>
                <textarea required name="message" rows={6} maxLength={5000} value={form.message} onChange={set('message')} className={`${inputCls} resize-y`} />
              </label>
              <input ref={trap} type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              <button type="submit" disabled={loading} className="btn bg-white text-ink-950 hover:bg-slate-200 disabled:cursor-wait disabled:opacity-70">
                {loading ? 'Sending…' : 'Send message'} <SendIcon className="h-4 w-4" />
              </button>

              {status === 'error' && (
                <p ref={result} tabIndex={-1} role="alert" className="rounded-xl border border-rose-300/50 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
                  Your message was not sent. Please try again, or email me at{' '}
                  <a href={`mailto:${profile.email}`} className="underline">
                    {profile.email}
                  </a>
                  .
                </p>
              )}
              {status === 'mail' && (
                <p role="status" className="text-sm text-slate-300">
                  Your email app should open with the message ready to send. If it didn&apos;t, email me at {profile.email}.
                </p>
              )}
              {!web3formsKey && (
                <div>
                  <Todo note="Add a Web3Forms key in src/data.js. Until then this form opens an email app." />
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

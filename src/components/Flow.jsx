/** A project shown as the path its data takes. Used where the backend is the interesting part. */
export default function Flow({ steps, className = '' }) {
  return (
    <ol className={`flow grid gap-2 ${className}`}>
      {steps.map(([title, text], i) => (
        <li
          key={title}
          style={{ '--i': i, marginLeft: `${i * 4.5}%`, marginRight: `${(steps.length - 1 - i) * 4.5}%` }}
          className="relative flex items-baseline justify-between gap-4 rounded-lg border border-white/15 bg-[#0b0a18]/90 px-5 py-3.5"
        >
          <span className="font-semibold text-white">{title}</span>
          <span className="text-right text-sm text-slate-300">{text}</span>
        </li>
      ))}
    </ol>
  )
}

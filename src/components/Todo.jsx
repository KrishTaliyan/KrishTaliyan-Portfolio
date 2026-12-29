/** Visible reminder for content only Krish can supply. Renders nothing for normal values. */
export default function Todo({ note, className = '' }) {
  if (!note) return null
  return (
    <p className={`inline-block rounded-lg border border-dashed border-amber-300/70 bg-amber-300/10 px-3 py-1.5 font-mono text-xs text-amber-200 ${className}`}>
      TODO: {typeof note === 'string' ? note : note.todo}
    </p>
  )
}

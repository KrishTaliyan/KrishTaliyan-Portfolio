import { profile } from '../data'

const links = [
  ['GitHub', profile.github],
  ['LinkedIn', profile.linkedin],
  ['LeetCode', profile.leetcode],
  ['HackerRank', profile.hackerrank],
  ['Email', `mailto:${profile.email}`],
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-8">
      <div className="container-x flex flex-col justify-between gap-4 text-sm text-slate-400 md:flex-row md:items-center">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React and Tailwind CSS.
        </p>
        <ul className="flex flex-wrap gap-x-6">
          {links.map(([label, href]) => (
            <li key={label}>
              <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex min-h-11 items-center transition hover:text-white">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const links = ['About', 'Skills', 'Projects', 'Journey', 'Contact']

export default function Nav() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const watcher = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    document.querySelectorAll('section[id]').forEach(s => watcher.observe(s))
    return () => watcher.disconnect()
  }, [])

  return (
    <nav className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-4 py-3 text-sm font-semibold">
        {links.map(l => {
          const id = l.toLowerCase()
          return (
            <a key={id} href={`#${id}`} className={`relative rounded-full px-3 py-2 ${active === id ? 'text-white' : ''}`}>
              {active === id && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-accent" />}
              <span className="relative">{l}</span>
            </a>
          )
        })}
        <a href="/resume.pdf" download className="ml-auto rounded-full border border-ink px-4 py-2">Resume</a>
      </div>
    </nav>
  )
}
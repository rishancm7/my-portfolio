import { useState } from 'react'
import { about, skills, projects, email, socials } from '../data'
import Section from './Section'

const commands = {
  help: 'Commands: about, skills, projects, contact, clear',
  about,
  skills: skills.flatMap(s => s.items).join(', '),
  projects: projects.map(p => `${p.title}: ${p.link}`).join('\n'),
  contact: [email, ...socials.map(s => s.url)].join('\n'),
}

export default function Terminal() {
  const [lines, setLines] = useState(['Type help to see the commands.'])
  const [input, setInput] = useState('')

  function run(text) {
    const cmd = text.trim().toLowerCase()
    if (!cmd) return
    setInput('')
    if (cmd === 'clear') return setLines([])
    setLines(l => [...l, `$ ${cmd}`, Object.hasOwn(commands, cmd) ? commands[cmd] : 'Unknown command. Type help.'])
  }

  return (
    <Section id="console" title="Ask my terminal">
      <div className="overflow-hidden rounded-2xl bg-ink font-mono text-sm text-white">
        <div aria-live="polite" className="flex h-60 flex-col-reverse overflow-y-auto p-5">
          <div>{lines.map((l, i) => <p key={i} className="mb-2 break-words whitespace-pre-wrap">{l}</p>)}</div>
        </div>
        <form onSubmit={e => { e.preventDefault(); run(input) }} className="flex gap-2 border-t border-white/15 p-4">
          <span>$</span>
          <input value={input} onChange={e => setInput(e.target.value)} aria-label="Terminal command" placeholder="type a command" className="w-full bg-transparent" />
        </form>
        <div className="flex flex-wrap gap-2 px-4 pb-4">
          {[...Object.keys(commands), 'clear'].map(c => <button key={c} onClick={() => run(c)} className="cursor-pointer rounded-full border border-white/30 px-3 py-1 hover:bg-accent">{c}</button>)}
        </div>
      </div>
    </Section>
  )
}
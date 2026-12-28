import { useState } from 'react'
import { email, socials } from '../data'
import Section from './Section'

// Free key from https://web3forms.com (enter your Gmail there)
const ACCESS_KEY = 'PASTE_YOUR_ACCESS_KEY'
const field = 'mt-2 w-full rounded-xl border border-ink/25 bg-white px-4 py-3'

export default function Contact() {
  const [status, setStatus] = useState('idle')

  async function send(e) {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)
    data.append('access_key', ACCESS_KEY)
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const result = await res.json()
      if (!result.success) throw new Error()
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact" title="Let’s work together">
      <p className="text-lg">Have a job, a project or a question? Send me a message or email <a href={`mailto:${email}`} className="break-all text-accent underline">{email}</a>.</p>
      <form onSubmit={send} className="mt-8 grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label>Your name<input className={field} name="name" required /></label>
          <label>Email address<input className={field} type="email" name="email" required /></label>
        </div>
        <label>Subject<input className={field} name="subject" required /></label>
        <label>Message<textarea className={field} name="message" rows={5} required /></label>
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />
        <button disabled={status === 'sending'} className="cursor-pointer justify-self-start rounded-full bg-accent px-7 py-3 font-semibold text-white disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" className="text-sm">
          {status === 'sent' && 'Message sent. I’ll reply by email.'}
          {status === 'error' && `Message not sent. Please email ${email} instead.`}
        </p>
      </form>
      <div className="flex gap-5 font-semibold">
        {socials.map(s => <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="hover:text-accent">{s.name}</a>)}
      </div>
    </Section>
  )
}
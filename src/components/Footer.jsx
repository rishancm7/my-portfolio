import { motion } from 'motion/react'
import { name } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-ink/15">
      <motion.a href="#contact" initial={{ scale: 0.6 }} whileInView={{ scale: 1 }} whileHover={{ rotate: -3 }} className="block py-24 text-center font-display text-[12vw] font-extrabold text-accent">
        Say hello
      </motion.a>
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-4 px-6 py-8 text-sm">
        <p>© {new Date().getFullYear()} {name}</p>
        <button onClick={() => window.scrollTo({ top: 0 })} className="cursor-pointer font-semibold">Back to top</button>
      </div>
    </footer>
  )
}
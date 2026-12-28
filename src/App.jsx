import { useState, useEffect } from 'react'
import { about, skills, email, projects, socials } from './data'

function App() {



  const [dark, setDark] = useState(() => localStorage.getItem('dark') === 'true')

useEffect(() => {
  localStorage.setItem('dark', dark)
}, [dark])

  
    return (
  <div className={dark ? 'dark' : ''}>
    <main className="mx-auto min-h-screen max-w-2xl p-8 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <header className="mb-8 flex items-center justify-between">
        <img
  src="/me.jpg"
  alt="Portrait of Rishan"
  className="mb-3 h-20 w-20 rounded-full object-cover"
/>
        <div>
          <h1 className="text-4xl font-bold">MUHAMMAD RISHAN CM</h1>
          <p className="text-gray-600 dark:text-gray-400">FullStack Developer</p>
        </div>
        <button
          onClick={() => setDark(!dark)}
          className="rounded-md border border-gray-400 px-3 py-1 text-sm"
        >
          {dark ? 'Light' : 'Dark'} mode
        </button>
      </header>

      {/* your About and Skills sections stay here */}

        <section className="mb-8">
        <h2 className="mb-2 text-2xl font-bold">About</h2>
        <p className="text-gray-600">{about}</p>
      </section>

      <section className="mb-8">
        <h2 className="mb-2 text-2xl font-bold">Skills</h2>
        <ul className="flex flex-wrap gap-2">
          {skills.map(skill => (
            <li
              key={skill}
              className="rounded-full border border-gray-400 px-3 py-1 text-sm"
            >
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
  <h2 className="mb-2 text-2xl font-bold">Projects</h2>
  <div className="grid gap-4 sm:grid-cols-2">
    {projects.map(p => (
      <div
        key={p.id}
        className="rounded-lg border border-gray-300 p-4 transition hover:shadow-md dark:border-gray-700"
      >
        <h3 className="text-lg font-semibold">{p.title}</h3>
        <p className="mb-3 text-gray-600 dark:text-gray-400">{p.description}</p>
        <a
          href={p.link}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 underline dark:text-blue-400"
        >
          View code
        </a>
      </div>
    ))}
  </div>
</section>
      <section className="mb-8">
  <h2 className="mb-2 text-2xl font-bold">Contact</h2>
  <a
    href={`mailto:${email}`}
    className="text-blue-600 underline hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
  >
    {email}
  </a>
  <ul className="mt-3 flex gap-4">
  {socials.map(s => (
    <li key={s.name}>
      <a href={s.url} target="_blank" rel="noreferrer" className="underline">
        {s.name}
      </a>
    </li>
  ))}
</ul>
</section>

<footer className="border-t border-gray-300 pt-4 text-sm text-gray-500 dark:border-gray-700">
  © {new Date().getFullYear()} MUHAMMAD RISHAN CM
</footer>



    </main>
  </div>
)

}

export default App
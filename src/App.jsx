import { MotionConfig } from 'motion/react'
import Nav from './components/Nav'
import Header from './components/Header'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Terminal from './components/Terminal'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Effects from './components/Effects'


export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip font-sans text-ink">
        <Nav />
        <main className="mx-auto max-w-5xl px-6">
          <Header />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Effects />
          
          <Terminal />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
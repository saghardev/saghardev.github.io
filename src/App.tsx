import { useCallback, useEffect, useState } from 'react'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats, { Marquee } from './components/Stats'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact, { Footer } from './components/Contact'
import { initLenis } from './lib/scroll'

export default function App() {
  // Show the boot loader once per browser session.
  const [ready, setReady] = useState(() => sessionStorage.getItem('booted') === '1')
  const done = useCallback(() => {
    sessionStorage.setItem('booted', '1')
    setReady(true)
  }, [])

  useEffect(() => {
    initLenis()
  }, [])

  return (
    <div className="noise">
      {!ready && <Loader onDone={done} />}
      <Cursor />
      <Navbar show={ready} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <Stats />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

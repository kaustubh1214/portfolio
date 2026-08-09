import { useEffect } from 'react'
import Navbar from './components/Navbar'
import ScrollRail from './components/ScrollRail'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    // Clear hash and scroll to top on refresh
    if (window.location.hash) {
      window.history.replaceState(null, document.title, window.location.pathname)
    }
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="page">
      <Navbar />
      <ScrollRail />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App

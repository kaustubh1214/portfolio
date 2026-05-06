import { useEffect, useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StoryDivider from './components/StoryDivider'
import FloatingParticles from './components/FloatingParticles'

function App() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  useEffect(() => {
    // Clear hash and scroll to top on refresh
    if (window.location.hash) {
      window.history.replaceState(null, document.title, window.location.pathname);
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative noise-overlay" ref={containerRef}>
      {/* Scroll Progress Bar */}
      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
      />

      {/* Animated Background */}
      <div className="animated-bg" />

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Navbar />
        <main>
          <Hero />
          <StoryDivider text="The journey begins with a question: Who am I?" />
          <About />
          <StoryDivider text="Every great builder needs the right tools..." />
          <Skills />
          <StoryDivider text="And here's what those tools have created..." />
          <Projects />
          <StoryDivider text="Where it all started — the real-world grind..." />
          <Experience />
          <StoryDivider text="The foundation that made it all possible..." />
          <Education />
          <StoryDivider text="The next chapter begins with you..." />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </div>
  )
}

export default App

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Background from './components/Background'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Coding from './components/Coding'
import Contact from './components/Contact'
import './index.css'

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', updateMousePosition)
    return () => {
      window.removeEventListener('mousemove', updateMousePosition)
    }
  }, [])

  const cursorVariants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      transition: {
        type: "smooth",
        duration: 0.1,
      }
    }
  }

  return (
    <div className="text-offwhite font-sans selection:bg-primary/30 selection:text-primary relative overflow-x-hidden">
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-primary pointer-events-none z-[100] hidden md:block mix-blend-screen"
        variants={cursorVariants}
        animate="default"
      />
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-mint rounded-full pointer-events-none z-[100] hidden md:block"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          transition: { type: "tween", duration: 0 }
        }}
      />

      <Background />
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Coding />
        <Contact />
      </main>

      <footer className="py-8 text-center border-t border-primary/10 bg-navy/50 backdrop-blur-sm z-10 relative">
        <p className="text-gray-500">
          © {new Date().getFullYear()} Manimaran M. All rights reserved.
        </p>
        <p className="text-sm text-gray-600 mt-2">
          Designed with React & Tailwind CSS
        </p>
      </footer>
    </div>
  )
}

export default App

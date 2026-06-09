import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Tools from './components/Tools'
import Internship from './components/Internship'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ParticleBackground from './components/ParticleBackground'

function App() {
  const [cursorPosition, setCursorPosition] = useState({ x: -200, y: -200 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      <div
        className="cursor-glow"
        style={{
          left: cursorPosition.x - 150,
          top: cursorPosition.y - 150,
        }}
      />
      <ParticleBackground />
      <Navbar />
      <main className="main-container">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Tools />
        <Internship />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

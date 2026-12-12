import { MotionConfig } from 'motion/react'
import { profile } from './data'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import { container } from './components/ui'

export default function App() {
  return (
    // reducedMotion="user" turns off movement for visitors who ask their device for less motion
    <MotionConfig reducedMotion="user">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to projects
      </a>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Projects />
        <Skills />
        <Experience />
        <About />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className={`${container} flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between`}>
          <span>
            © {new Date().getFullYear()} {profile.fullName}
          </span>
          <a
            href="https://github.com/gangadhar-patamsetti/gangadhar-patamsetti.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text"
          >
            Source code on GitHub
          </a>
        </div>
      </footer>
    </MotionConfig>
  )
}

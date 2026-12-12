import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { nav, profile } from '../data'
import { Close, Download, Menu } from '../icons'
import { container } from './ui'

/** Tracks which section is currently in the middle of the screen. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

const ids = nav.map((n) => n.id)

export default function Navbar() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-bg/75 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className={`${container} flex h-[4.25rem] items-center justify-between`}>
        <a href="#home" className="flex items-center gap-2.5" aria-label="Gangadhar Patamsetti, back to top">
          <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-blue to-violet font-display text-sm font-bold text-white">
            GP
          </span>
          <span className="hidden font-display font-semibold sm:block">{profile.name}</span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full bg-white/[0.03] p-1 ring-1 ring-line">
            {nav.map((n) => (
              <li key={n.id} className="relative">
                {active === n.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-line-strong"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  className={`relative block rounded-full px-4 py-1.5 text-[0.93rem] transition-colors ${
                    active === n.id ? 'text-text' : 'text-muted hover:text-text'
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            download={profile.resumeFileName}
            className="hidden items-center gap-2 rounded-xl bg-white/[0.06] px-4 py-2 text-[0.93rem] font-medium ring-1 ring-line-strong transition hover:bg-white/[0.1] sm:inline-flex"
          >
            <Download width={16} height={16} />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-xl text-text ring-1 ring-line lg:hidden"
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden lg:hidden"
          >
            <ul className={`${container} flex flex-col gap-1 pt-2 pb-5`}>
              {nav.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      // Close the menu first, then scroll, so the closing animation doesn't cancel the scroll
                      e.preventDefault()
                      setOpen(false)
                      history.replaceState(null, '', `#${n.id}`)
                      requestAnimationFrame(() => document.getElementById(n.id)?.scrollIntoView({ behavior: 'smooth' }))
                    }}
                    className={`flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium ${
                      active === n.id ? 'bg-white/[0.06] text-text' : 'text-muted'
                    }`}
                  >
                    {n.label}
                    {active === n.id && <span className="size-1.5 rounded-full bg-blue" aria-hidden />}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={profile.resume}
                  download={profile.resumeFileName}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue to-violet font-semibold text-white"
                >
                  <Download width={17} height={17} />
                  Download resume
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

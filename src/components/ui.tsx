import { motion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'

export const container = 'mx-auto w-full max-w-6xl px-5 sm:px-8'

const ease = [0.22, 1, 0.36, 1] as const

/** Fades and lifts its content once, when it first scrolls into view. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Parent and child variants for staggered reveals. */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

export const rise: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
}

export function Section({
  id,
  title,
  intro,
  children,
  className = '',
}: {
  id: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`relative py-14 sm:py-16 lg:py-20 ${className}`}>
      <div className={container}>
        <Reveal className="mb-8 max-w-2xl sm:mb-10">
          <h2 className="text-[1.75rem] leading-tight font-bold sm:text-4xl">{title}</h2>
          {intro && <p className="mt-3 text-muted sm:text-[1.05rem]">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md bg-white/[0.05] px-2.5 py-1 font-mono text-[0.8rem] leading-none text-[#c9d1e0] ring-1 ring-line">
      {children}
    </span>
  )
}

const btnBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-semibold transition duration-200 ease-out'

export const btn = {
  primary: `${btnBase} bg-gradient-to-r from-blue to-violet text-white shadow-[0_8px_30px_-8px_rgb(57_120_246/0.6)] hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-10px_rgb(145_103_248/0.7)]`,
  secondary: `${btnBase} bg-white/[0.04] text-text ring-1 ring-line-strong hover:-translate-y-0.5 hover:bg-white/[0.08]`,
}

export function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="grid size-11 place-items-center rounded-xl text-muted ring-1 ring-line transition duration-200 hover:-translate-y-0.5 hover:text-text hover:ring-line-strong"
    >
      {children}
    </a>
  )
}

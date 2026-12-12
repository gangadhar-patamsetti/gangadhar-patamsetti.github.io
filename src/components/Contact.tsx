import { useState } from 'react'
import { profile } from '../data'
import { Check, Copy, Download, GitHub, LinkedIn, Mail } from '../icons'
import { btn, container, Reveal } from './ui'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const links = [
    { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedIn width={19} height={19} />, external: true },
    { label: 'GitHub', href: profile.github, icon: <GitHub width={20} height={20} />, external: true },
  ]

  return (
    <section id="contact" className="relative py-14 sm:py-16 lg:py-20">
      <div className={container}>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-card px-4 py-12 text-center ring-1 ring-line sm:px-12 sm:py-14">
            <div aria-hidden className="hero-grid absolute inset-0" />
            <div aria-hidden className="glow-blue absolute -bottom-48 -left-24 size-[30rem] rounded-full blur-2xl" />
            <div aria-hidden className="glow-violet absolute -top-48 -right-24 size-[30rem] rounded-full blur-2xl" />

            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-[1.85rem] leading-[1.1] font-bold sm:text-5xl">
                Let's build something <span className="text-gradient">great together</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted sm:text-[1.05rem]">
                Have a role, a project or a question? Email is the quickest way to reach me.
              </p>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <a href={`mailto:${profile.email}`} className={`${btn.primary} text-[0.95rem] max-sm:px-3 sm:text-base`}>
                  <Mail className="hidden shrink-0 sm:block" />
                  <span className="break-all">{profile.email}</span>
                </a>
                <button type="button" onClick={copyEmail} className={btn.secondary} aria-live="polite">
                  {copied ? <Check className="text-emerald-300" /> : <Copy />}
                  {copied ? 'Copied' : 'Copy email'}
                </button>
              </div>

              <ul className="mt-6 flex flex-wrap justify-center gap-3">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 rounded-xl px-4 text-muted ring-1 ring-line transition hover:-translate-y-0.5 hover:text-text hover:ring-line-strong"
                    >
                      {l.icon}
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={profile.resume}
                    download={profile.resumeFileName}
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl px-4 text-muted ring-1 ring-line transition hover:-translate-y-0.5 hover:text-text hover:ring-line-strong"
                  >
                    <Download width={18} height={18} />
                    Resume (PDF)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

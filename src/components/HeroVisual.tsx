import { motion, useReducedMotion } from 'motion/react'

// A simplified trace of a real PinePeople request, drawn as the hero visual.
const steps = [
  { title: 'React + TypeScript', detail: 'GET /api/leaves' },
  { title: 'Spring Security', detail: 'JWT verified · role checked' },
  { title: 'Tenant filter', detail: 'scoped to one company' },
  { title: 'Leave service', detail: 'policies · balances' },
  { title: 'Redis (Valkey)', detail: 'served from cache', badge: 'cache hit' },
]

const START = 0.7
const GAP = 0.32

export default function HeroVisual() {
  const reduce = useReducedMotion()
  const total = START + steps.length * GAP

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-blue/25 via-transparent to-violet/25 blur-2xl" />

      <figure className="gradient-border relative rounded-3xl bg-card/90 p-5 shadow-2xl shadow-black/40 backdrop-blur sm:p-7">
        <figcaption className="flex items-center justify-between font-mono text-xs text-muted sm:text-[0.8rem]">
          <span>pinepeople / request-flow</span>
          <span className="flex items-center gap-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-blue" />
            </span>
            live product
          </span>
        </figcaption>

        <ol className="relative mt-6 space-y-3">
          {/* Track line and the pulse that travels down it once */}
          <span aria-hidden className="absolute top-5 bottom-5 left-[15px] w-px bg-line-strong" />
          <motion.span
            aria-hidden
            className="absolute top-5 left-[15px] w-px origin-top bg-gradient-to-b from-blue to-violet"
            style={{ bottom: '1.25rem' }}
            initial={{ scaleY: reduce ? 1 : 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: steps.length * GAP, delay: START, ease: 'linear' }}
          />

          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              className="relative flex items-start gap-4"
              initial={{ opacity: reduce ? 1 : 0.35 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: START + i * GAP }}
            >
              <motion.span
                aria-hidden
                className="relative z-10 mt-1 grid size-[31px] shrink-0 place-items-center rounded-full bg-bg-2 ring-1 ring-line-strong"
                initial={{ boxShadow: '0 0 0 0 rgba(57,120,246,0)' }}
                animate={{ boxShadow: reduce ? 'none' : ['0 0 0 0 rgba(57,120,246,0)', '0 0 0 6px rgba(57,120,246,0.25)', '0 0 0 0 rgba(57,120,246,0)'] }}
                transition={{ duration: 0.7, delay: START + i * GAP }}
              >
                <span className="size-2 rounded-full bg-gradient-to-br from-blue to-violet" />
              </motion.span>
              <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl bg-white/[0.03] px-4 py-3 ring-1 ring-line">
                <div className="min-w-0">
                  <p className="font-display font-semibold leading-snug">{s.title}</p>
                  <p className="font-mono text-[0.78rem] text-muted">{s.detail}</p>
                </div>
                {s.badge && (
                  <motion.span
                    className="rounded-md bg-blue/15 px-2 py-0.5 font-mono text-xs text-[#8fb0ff] ring-1 ring-blue/30"
                    initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: total + 0.1 }}
                  >
                    {s.badge}
                  </motion.span>
                )}
              </div>
            </motion.li>
          ))}
        </ol>

        <motion.div
          className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-violet/10 px-4 py-3 ring-1 ring-violet/25"
          initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: total + 0.35, duration: 0.5 }}
        >
          <span className="font-display text-[0.95rem] font-semibold">Razorpay webhook</span>
          <span className="font-mono text-[0.78rem] text-[#c4b0ff]">repeat event → skipped (idempotent)</span>
        </motion.div>
      </figure>
    </motion.div>
  )
}

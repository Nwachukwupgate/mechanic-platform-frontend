import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { CheckCircle2, ShieldCheck, Star } from 'lucide-react'
import { PhoneFrame, ScreenMap } from './PhoneScreens'
import { AppQr, StoreBadges } from './StoreBadges'
import { useReducedMotion } from '../lib/motion'
import type { Stat, Testimonial } from '../content/proof'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function SectionHead({
  eyebrow,
  title,
  lead,
  center = false,
  light = false,
}: {
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  center?: boolean
  light?: boolean
}) {
  return (
    <div data-reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && <p className={`mk-eyebrow ${light ? '!text-primary-300' : ''}`}>{eyebrow}</p>}
      <h2 className={`mk-h2 mt-3 ${light ? '!text-white' : ''}`}>{title}</h2>
      {lead && <p className={`mk-lead mt-4 ${light ? '!text-slate-300' : ''}`}>{lead}</p>}
    </div>
  )
}

/** Phone with floating cards, animated in on load. */
export function HeroVisual() {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useIsoLayoutEffect(() => {
    if (reduced || !root.current) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('[data-hero-phone]', { y: 60, autoAlpha: 0, duration: 1.1 })
        .from('[data-hero-phone] [data-a]', { autoAlpha: 0, scale: 0.6, y: 10, stagger: 0.08, duration: 0.5, ease: 'back.out(2)' }, '-=0.5')
        .from('[data-hero-card]', { autoAlpha: 0, y: 24, scale: 0.9, stagger: 0.15, duration: 0.7, ease: 'back.out(1.6)' }, '-=0.6')
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <div ref={root} className="relative mx-auto h-[540px] w-full max-w-[460px] sm:h-[600px]">
      <div className="absolute inset-0 m-auto h-[420px] w-[420px] rounded-full bg-gradient-to-br from-primary-200/60 to-accent-200/50 blur-3xl" aria-hidden />
      <div className="absolute left-1/2 top-0 -translate-x-1/2">
        <div data-hero-phone>
          <div className="origin-top scale-[0.82] sm:scale-90 rotate-[-4deg]">
            <PhoneFrame>
              <ScreenMap />
            </PhoneFrame>
          </div>
        </div>
      </div>

      <div data-hero-card className="absolute left-0 top-[18%] sm:-left-4">
        <div className="mk-drift flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 shadow-lift ring-1 ring-slate-100 backdrop-blur">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-50 text-primary-700">
            <ShieldCheck className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="text-sm font-bold text-slate-900">Verified mechanic</p>
            <p className="flex items-center gap-1 text-xs text-slate-500">
              <Star className="h-3 w-3 fill-accent-500 text-accent-500" aria-hidden /> 4.8 · 2.1 km away
            </p>
          </div>
        </div>
      </div>

      <div data-hero-card className="absolute right-0 top-[46%] sm:-right-6">
        <div className="mk-drift rounded-2xl bg-white/95 p-4 shadow-lift ring-1 ring-slate-100 backdrop-blur [animation-delay:-2s]">
          <p className="text-xs font-semibold text-slate-500">Quote · itemised</p>
          <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-slate-900">₦38,500</p>
          <div className="mt-2 space-y-1 text-xs text-slate-600">
            <p className="flex justify-between gap-6"><span>Parts</span><span className="font-semibold">₦24,500</span></p>
            <p className="flex justify-between gap-6"><span>Labour</span><span className="font-semibold">₦12,000</span></p>
          </div>
        </div>
      </div>

      <div data-hero-card className="absolute bottom-6 left-2 sm:left-0">
        <div className="mk-drift flex items-center gap-2.5 rounded-2xl bg-slate-950 px-4 py-3 text-white shadow-lift [animation-delay:-4s]">
          <CheckCircle2 className="h-5 w-5 text-primary-400" aria-hidden />
          <p className="text-sm font-semibold">Paid securely with Paystack</p>
        </div>
      </div>
    </div>
  )
}

/** Big green band that sends visitors to the app stores. */
export function DownloadBand({
  title = 'Get Denicksen Auto on your phone',
  body = 'Post a job in two minutes, compare quotes in naira, and keep every repair in one place.',
}: {
  title?: string
  body?: string
}) {
  return (
    <section className="py-12 md:py-16 bg-white" aria-labelledby="download-title">
      <div className="mk-wrap">
        <div
          data-reveal
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-700 via-primary-800 to-[#021f12] px-6 py-14 sm:px-12 md:py-16 lg:px-16"
        >
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-500/25 blur-3xl" aria-hidden />
          <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-primary-400/20 blur-3xl" aria-hidden />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 id="download-title" className="text-3xl md:text-[2.5rem] md:leading-tight font-extrabold tracking-tight text-white">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-lg text-primary-100/90">{body}</p>
              <StoreBadges tone="light" className="mt-8" />
            </div>
            <AppQr />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Counts up once visible. Stats with no confirmed value are not shown at all. */
export function StatsRow({ stats }: { stats: Stat[] }) {
  const shown = stats.filter((s) => s.value != null)
  if (shown.length === 0) return null
  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="mk-wrap grid gap-8 sm:grid-cols-3">
        {shown.map((s) => (
          <div key={s.label} data-reveal className="text-center">
            <p className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 tabular-nums">
              <CountUp to={s.value as number} decimals={s.decimals ?? 0} />
              <span className="text-primary-600">{s.suffix}</span>
            </p>
            <p className="mt-2 text-slate-600">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function CountUp({ to, decimals }: { to: number; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [val, setVal] = useState(to)
  const reduced = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el || reduced || !('IntersectionObserver' in window)) return
    setVal(0)
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const obj = { v: 0 }
      gsap.to(obj, { v: to, duration: 1.6, ease: 'power2.out', onUpdate: () => setVal(obj.v) })
    })
    io.observe(el)
    return () => io.disconnect()
  }, [to, reduced])
  return <span ref={ref}>{val.toLocaleString('en-NG', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span>
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null
  return (
    <section className="mk-section bg-white" aria-labelledby="testimonials-title">
      <div className="mk-wrap">
        <SectionHead eyebrow="From the community" title={<span id="testimonials-title">Drivers and mechanics on Denicksen Auto</span>} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map((t, i) => (
            <figure
              key={t.name}
              data-reveal
              style={{ ['--reveal-delay' as string]: `${i * 100}ms` }}
              className="rounded-3xl border border-slate-200/80 bg-[#f7faf8] p-8"
            >
              <div className="flex gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-accent-500 text-accent-500" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-5 text-lg leading-relaxed text-slate-800">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.avatar && <img src={t.avatar} alt="" className="h-11 w-11 rounded-full object-cover" loading="lazy" />}
                <span>
                  <span className="block font-bold text-slate-900">{t.name}</span>
                  <span className="text-sm text-slate-500">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Hero for inner pages. */
export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50/80 to-white pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-primary-200/30 blur-3xl" aria-hidden />
      <div className="relative mk-wrap">
        <div className="max-w-3xl animate-fade-in-up">
          <p className="mk-eyebrow">{eyebrow}</p>
          <h1 className="mk-h1 mt-4">{title}</h1>
          {lead && <p className="mk-lead mt-6 max-w-2xl">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}

export function FeatureCard({ icon, title, body, delay = 0 }: { icon: ReactNode; title: string; body: string; delay?: number }) {
  return (
    <div
      data-reveal
      style={{ ['--reveal-delay' as string]: `${delay}ms` }}
      className="group rounded-3xl border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-50 text-primary-700 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white">
        {icon}
      </span>
      <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-slate-600 leading-relaxed">{body}</p>
    </div>
  )
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-4 hover:decoration-primary-600">
      {children}
    </Link>
  )
}

import { useEffect, useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PhoneFrame } from './PhoneScreens'
import { useMotionMode, useReducedMotion } from '../lib/motion'

export type StoryStep = { title: string; body: string; Screen: ComponentType }

type Props = {
  id?: string
  eyebrow: string
  title: ReactNode
  lead?: string
  steps: StoryStep[]
  tone?: 'primary' | 'accent'
}

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Shrink the phone on short desktop screens so the whole pinned scene fits. */
function usePhoneScale() {
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const read = () => setScale(Math.min(1, Math.max(0.68, (window.innerHeight - 190) / 644)))
    read()
    window.addEventListener('resize', read)
    return () => window.removeEventListener('resize', read)
  }, [])
  return scale
}

/**
 * The app explained as a phone that plays through each step. On large screens the section pins and the phone
 * plays as the visitor scrolls; on phones, touch screens and with reduced motion it is a simple list of steps.
 */
export default function AppStory(props: Props) {
  const mode = useMotionMode()
  return mode === 'scroll' ? <PinnedStory {...props} /> : <StackedStory {...props} />
}

function Head({ eyebrow, title, lead, center = false }: { eyebrow: string; title: ReactNode; lead?: string; center?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}>
      <p className="mk-eyebrow">{eyebrow}</p>
      <h2 className="mk-h2 mt-3">{title}</h2>
      {lead && <p className="mk-lead mt-4">{lead}</p>}
    </div>
  )
}

function PinnedStory({ id, eyebrow, title, lead, steps, tone = 'primary' }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const jumpTo = useRef<(i: number) => void>(() => {})
  const scale = usePhoneScale()
  const accentBar = tone === 'primary' ? 'bg-primary-600' : 'bg-accent-600'
  const accentText = tone === 'primary' ? 'text-primary-700' : 'text-accent-700'
  const accentDot = tone === 'primary' ? 'bg-primary-600 ring-primary-100' : 'bg-accent-600 ring-accent-100'

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const el = root.current
    if (!el) return
    const ctx = gsap.context(() => {
      const scenes = gsap.utils.toArray<HTMLElement>('[data-scene]', el)
      const n = scenes.length
      gsap.set(scenes, { autoAlpha: 0 })
      gsap.set(scenes[0], { autoAlpha: 1 })

      // First scene plays as the section arrives, before the pin starts.
      gsap.from(scenes[0].querySelectorAll('[data-a]'), {
        autoAlpha: 0,
        y: 16,
        stagger: 0.06,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 65%' },
      })

      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
      const starts: number[] = [0]
      tl.to({}, { duration: 0.8 })
      for (let i = 1; i < n; i++) {
        tl.to(scenes[i - 1], { autoAlpha: 0, y: -24, scale: 0.97, duration: 0.35, ease: 'power1.in' })
        starts.push(tl.duration())
        tl.fromTo(scenes[i], { autoAlpha: 0, y: 30, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.4 }, '<0.1')
        tl.from(scenes[i].querySelectorAll('[data-a]'), { autoAlpha: 0, y: 16, stagger: 0.07, duration: 0.35 }, '<0.15')
        tl.to({}, { duration: 0.8 })
      }
      tl.fromTo('[data-progress]', { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: tl.duration() }, 0)

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: () => `+=${window.innerHeight * n * 0.85}`,
        pin: true,
        scrub: 0.6,
        animation: tl,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          // Use the scroll position, not tl.time(): the scrubbed timeline lags a little behind the scroll.
          const t = self.progress * tl.duration()
          let idx = 0
          for (let i = 0; i < starts.length; i++) if (t >= starts[i] - 0.05) idx = i
          setActive((a) => (a === idx ? a : idx))
        },
      })

      jumpTo.current = (i: number) => {
        const target = st.start + ((starts[i] + 0.45) / tl.duration()) * (st.end - st.start)
        window.scrollTo({ top: target, behavior: 'smooth' })
      }
    }, el)
    return () => ctx.revert()
  }, [steps.length])

  return (
    <section id={id} className="relative bg-[#f2f7f4]" aria-label={typeof title === 'string' ? title : eyebrow}>
      <div ref={root} className="h-screen overflow-hidden pt-[4.5rem]">
        <div className="mk-wrap grid h-full grid-cols-[1fr_auto] items-center gap-16 xl:gap-24">
          <div>
            <Head eyebrow={eyebrow} title={title} lead={lead} />
            <ol className="relative mt-10 max-w-lg">
              <span className="absolute left-[11px] top-3 bottom-3 w-0.5 bg-slate-200" aria-hidden />
              <span data-progress className={`absolute left-[11px] top-3 bottom-3 w-0.5 origin-top ${accentBar}`} aria-hidden />
              {steps.map((s, i) => {
                const on = i === active
                return (
                  <li key={s.title} className="relative pl-10">
                    <button
                      type="button"
                      onClick={() => jumpTo.current(i)}
                      className="group block w-full py-2.5 text-left"
                      aria-current={on ? 'step' : undefined}
                    >
                      <span
                        className={`absolute left-0 top-3 grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold transition-all duration-300 ${
                          i <= active ? `${accentDot} text-white ring-4` : 'bg-white text-slate-400 ring-2 ring-slate-200'
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className={`block text-lg font-bold transition-colors ${on ? 'text-slate-900' : 'text-slate-400 group-hover:text-slate-600'}`}>
                        {s.title}
                      </span>
                      <span
                        className={`grid transition-all duration-500 ${on ? 'grid-rows-[1fr] opacity-100 mt-1.5' : 'grid-rows-[0fr] opacity-0'}`}
                      >
                        <span className="overflow-hidden text-slate-600 leading-relaxed">{s.body}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="relative" style={{ width: 300 * scale, height: 620 * scale }}>
            <div
              className={`absolute -inset-16 rounded-full blur-3xl ${tone === 'primary' ? 'bg-primary-300/30' : 'bg-accent-300/30'}`}
              aria-hidden
            />
            <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
              <PhoneFrame>
                {steps.map(({ Screen, title: t }, i) => (
                  <div key={t} data-scene className="absolute inset-0" aria-hidden={i !== active}>
                    <Screen />
                  </div>
                ))}
              </PhoneFrame>
              <p className={`mt-5 text-center text-sm font-semibold ${accentText}`} aria-live="polite">
                Step {active + 1} of {steps.length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function StackedStory({ id, eyebrow, title, lead, steps, tone = 'primary' }: Props) {
  const num = tone === 'primary' ? 'bg-primary-600' : 'bg-accent-600'
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  // Phones: play each screen's parts in once it scrolls into view (no pinning, no scrubbing).
  useEffect(() => {
    const el = root.current
    if (!el || reduced || !('IntersectionObserver' in window)) return
    const phones = Array.from(el.querySelectorAll<HTMLElement>('[data-story-phone]'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          io.unobserve(e.target)
          gsap.fromTo(
            e.target.querySelectorAll('[data-a]'),
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, stagger: 0.09, duration: 0.5, delay: 0.25, ease: 'power2.out' },
          )
        })
      },
      { threshold: 0.35 },
    )
    phones.forEach((p) => {
      gsap.set(p.querySelectorAll('[data-a]'), { autoAlpha: 0 })
      io.observe(p)
    })
    return () => {
      io.disconnect()
      phones.forEach((p) => gsap.set(p.querySelectorAll('[data-a]'), { clearProps: 'all' }))
    }
  }, [reduced])

  return (
    <section ref={root} id={id} className="mk-section bg-[#f2f7f4]">
      <div className="mk-wrap">
        <div data-reveal>
          <Head eyebrow={eyebrow} title={title} lead={lead} center />
        </div>
        <ol className="mt-14 space-y-16 md:space-y-24">
          {steps.map(({ title: t, body, Screen }, i) => (
            <li key={t} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
              <div data-reveal className={`text-center md:text-left ${i % 2 ? 'md:order-2' : ''}`}>
                <span className={`inline-grid h-10 w-10 place-items-center rounded-xl text-white font-bold ${num}`}>{i + 1}</span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">{t}</h3>
                <p className="mx-auto mt-3 max-w-md text-slate-600 leading-relaxed md:mx-0">{body}</p>
              </div>
              <div data-reveal data-story-phone className="mx-auto" style={{ width: 255, height: 527 }} aria-hidden>
                <div className="origin-top-left" style={{ transform: 'scale(0.85)' }}>
                  <PhoneFrame>
                    <Screen />
                  </PhoneFrame>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

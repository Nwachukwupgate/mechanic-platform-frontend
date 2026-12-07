import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2, MapPin, Smartphone, Star, Wrench } from 'lucide-react'
import RoadsideScene from './RoadsideScene'
import { useMotionMode, useReducedMotion } from '../lib/motion'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

const STAGES = [
  { title: 'Broken down', body: 'Steam from the bonnet, hazards on. Post the job from the roadside with a photo.' },
  { title: 'Mechanic booked', body: 'Accept a quote and a verified mechanic heads straight to you.' },
  { title: 'Fixed on the spot', body: 'They diagnose and repair the fault where you are, and keep you updated in the app.' },
  { title: 'Back on the road', body: 'Pay securely in the app, rate the job, and drive on.' },
]

/** Build the four-beat timeline. Returns it with the time each beat starts. */
function buildTimeline(root: HTMLElement) {
  const q = gsap.utils.selector(root)
  const chips = q('[data-chip]')
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power1.inOut' } })
  const starts: number[] = []

  const swapChip = (from: number | null, to: number) => {
    if (from != null) tl.to(chips[from], { autoAlpha: 0, y: -10, duration: 0.25 })
    tl.fromTo(chips[to], { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.3 }, from != null ? '<0.1' : undefined)
  }

  // Beat 1: broken down. The van and the mechanic are out of shot.
  gsap.set(q('[data-van]'), { x: -460 })
  gsap.set(q('[data-mech]'), { x: -470, autoAlpha: 0 })
  gsap.set(q('[data-hood]'), { rotation: 0, transformOrigin: '0% 100%' })
  starts.push(0)
  gsap.set(chips, { autoAlpha: 0 })
  gsap.set(chips[0], { autoAlpha: 1 })
  tl.fromTo(q('[data-arm="driver"]'), { rotation: 0 }, { rotation: -70, transformOrigin: '20% 5%', duration: 0.35 })
  tl.to({}, { duration: 0.7 })

  // Beat 2: the van arrives.
  starts.push(tl.duration())
  swapChip(0, 1)
  tl.to(q('[data-arm="driver"]'), { rotation: 0, duration: 0.3 }, '<')
  tl.fromTo(q('[data-van]'), { x: -460 }, { x: 0, duration: 1.4, ease: 'power2.out' }, '<')
  tl.fromTo(q('[data-wheel="van"]'), { rotation: 0 }, { rotation: 900, transformOrigin: '50% 50%', duration: 1.4, ease: 'power2.out' }, '<')
  tl.to({}, { duration: 0.3 })

  // Beat 3: the mechanic walks over and fixes it.
  starts.push(tl.duration())
  swapChip(1, 2)
  tl.to(q('[data-mech]'), { autoAlpha: 1, duration: 0.15 }, '<')
  tl.to(q('[data-mech]'), { x: 0, duration: 1, ease: 'none' })
  tl.to(q('[data-mech-body]'), { y: -4, duration: 0.1, repeat: 9, yoyo: true, ease: 'sine.inOut' }, '<')
  tl.to(q('[data-hood]'), { rotation: -42, duration: 0.35 })
  tl.fromTo(q('[data-arm="mech"]'), { rotation: 0 }, { rotation: -40, transformOrigin: '20% 5%', duration: 0.15, repeat: 7, yoyo: true })
  tl.fromTo(q('[data-chip-bar]'), { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 1.2, ease: 'none' }, '<')
  tl.fromTo(q('[data-sparks]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, repeat: 7, yoyo: true }, '<0.1')
  tl.to(q('[data-smoke]'), { autoAlpha: 0, duration: 0.6 }, '<0.3')
  tl.to(q('[data-hood]'), { rotation: 0, duration: 0.3 })

  // Beat 4: fixed. Hazards off, driver gets in, mechanic steps back and waves, car drives off.
  starts.push(tl.duration())
  swapChip(2, 3)
  tl.to(q('[data-hazards]'), { autoAlpha: 0, duration: 0.2 }, '<')
  tl.to(q('[data-driver]'), { autoAlpha: 0, x: -40, duration: 0.4 }, '<')
  tl.to(q('[data-mech]'), { x: -330, duration: 0.8, ease: 'none' }, '<')
  tl.to(q('[data-mech-body]'), { y: -4, duration: 0.1, repeat: 7, yoyo: true, ease: 'sine.inOut' }, '<')
  tl.to(q('[data-car]'), { x: 900, duration: 1.5, ease: 'power2.in' })
  tl.to(q('[data-wheel="car"]'), { rotation: 1080, transformOrigin: '50% 50%', duration: 1.5, ease: 'power2.in' }, '<')
  tl.to(q('[data-arm="mech"]'), { rotation: -150, transformOrigin: '20% 5%', duration: 0.2, repeat: 5, yoyo: true }, '<0.2')
  tl.to({}, { duration: 0.6 })

  return { tl, starts }
}

function stageAt(t: number, starts: number[]) {
  let idx = 0
  for (let i = 0; i < starts.length; i++) if (t >= starts[i] - 0.02) idx = i
  return idx
}

/**
 * The roadside story. Large screens: pinned and played by scrolling. Phones and touch screens: plays by itself
 * on a loop while in view. Reduced motion: a still frame of the repair.
 */
export default function RoadsideStory() {
  const mode = useMotionMode()
  const reduced = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const pinned = mode === 'scroll'

  useIsoLayoutEffect(() => {
    const root = stage.current
    if (!root) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const { tl, starts } = buildTimeline(root)
      const update = (t: number) => setActive((a) => {
        const i = stageAt(t, starts)
        return a === i ? a : i
      })

      if (reduced) {
        tl.seek(starts[2] + 2.2)
        update(starts[2])
        return
      }

      if (pinned && section.current) {
        ScrollTrigger.create({
          trigger: section.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 3}`,
          pin: true,
          scrub: 0.6,
          animation: tl,
          invalidateOnRefresh: true,
          onUpdate: (self) => update(self.progress * tl.duration()),
        })
        return
      }

      // Not pinned: play on a loop while the scene is on screen.
      tl.eventCallback('onUpdate', () => update(tl.time()))
      tl.repeat(-1).repeatDelay(1.2)
      ScrollTrigger.create({
        trigger: root,
        start: 'top 85%',
        end: 'bottom 15%',
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      })
    }, section)
    return () => ctx.revert()
  }, [pinned, reduced])

  const chipBase =
    'absolute left-[3%] top-[6%] flex items-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl bg-white/95 px-2.5 py-1.5 sm:px-4 sm:py-3 shadow-lift ring-1 ring-slate-100 backdrop-blur [&_svg]:max-sm:h-4 [&_svg]:max-sm:w-4 [&>span:first-child]:max-sm:h-7 [&>span:first-child]:max-sm:w-7 [&>span:last-child]:max-sm:text-xs'

  return (
    <section
      ref={section}
      className={`relative overflow-hidden bg-white ${pinned ? 'h-screen pt-[4.5rem]' : 'mk-section'}`}
      aria-labelledby="roadside-title"
    >
      <div className={`mk-wrap flex flex-col ${pinned ? 'h-full justify-center py-6' : ''}`}>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mk-eyebrow">The rescue, start to finish</p>
            <h2 id="roadside-title" className="mk-h2 mt-3">
              Stuck at the roadside? <span className="text-primary-600">Help is on the way.</span>
            </h2>
          </div>
          <p className="max-w-sm text-slate-600">
            Mechanics come to you. No towing to a garage you don’t know, no guessing the price.
          </p>
        </div>

        <div
          ref={stage}
          className="relative mx-auto mt-6 w-full shrink-0 overflow-hidden rounded-[2rem] ring-1 ring-slate-200/80 shadow-soft"
          style={pinned ? { width: 'min(100%, calc((100vh - 390px) * 2.5))' } : undefined}
        >
          <div className="aspect-[1200/480] min-h-[190px]">
            <RoadsideScene />
          </div>

          <div data-chip className={chipBase}>
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-50 text-accent-700">
              <Smartphone className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-sm">
              <span className="block font-bold text-slate-900">Job posted</span>
              <span className="text-slate-500">Engine overheating · 2 photos</span>
            </span>
          </div>
          <div data-chip className={`${chipBase} invisible`}>
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-50 text-primary-700">
              <MapPin className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-sm">
              <span className="block font-bold text-slate-900">Emeka accepted</span>
              <span className="text-slate-500">Verified · arriving in 6 min</span>
            </span>
          </div>
          <div data-chip className={`${chipBase} invisible`}>
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-50 text-primary-700">
              <Wrench className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-sm">
              <span className="block font-bold text-slate-900">Replacing radiator hose</span>
              <span className="mt-1.5 block h-1.5 w-36 overflow-hidden rounded-full bg-slate-100">
                <span data-chip-bar className="block h-full w-full rounded-full bg-primary-500" />
              </span>
            </span>
          </div>
          <div data-chip className={`${chipBase} invisible`}>
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-600 text-white">
              <CheckCircle2 className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-sm">
              <span className="block font-bold text-slate-900">Fixed and paid · ₦24,000</span>
              <span className="flex gap-0.5 pt-0.5" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-accent-500 text-accent-500" aria-hidden />
                ))}
              </span>
            </span>
          </div>
        </div>

        <ol className="mx-auto mt-5 grid w-full shrink-0 grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4" style={pinned ? { width: 'min(100%, calc((100vh - 390px) * 2.5))' } : undefined}>
          {STAGES.map((s, i) => {
            const on = i === active
            const done = i < active
            return (
              <li key={s.title} aria-current={on ? 'step' : undefined}>
                <div className="h-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full bg-primary-600 transition-all duration-500 ${on || done ? 'w-full' : 'w-0'}`}
                  />
                </div>
                <p className={`mt-3 text-sm font-bold transition-colors ${on ? 'text-slate-900' : 'text-slate-400'}`}>
                  {i + 1}. {s.title}
                </p>
                <p className={`mt-1 text-sm leading-snug transition-colors ${on ? 'text-slate-600' : 'text-slate-400'}`}>{s.body}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

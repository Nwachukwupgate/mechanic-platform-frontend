import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Bell, CheckCircle2, MapPin, Navigation, Smartphone, Star, Wallet, Wrench, type LucideIcon } from 'lucide-react'
import RoadsideScene from './RoadsideScene'
import { useMotionMode, useReducedMotion } from '../lib/motion'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

type Variant = 'driver' | 'mechanic'

type Chip = {
  Icon: LucideIcon
  tone: 'accent' | 'primary' | 'solid'
  title: string
  sub?: string
  bar?: boolean
  stars?: boolean
}

type Copy = {
  eyebrow: string
  title: string
  highlight: string
  aside: string
  stages: { title: string; body: string }[]
  chips: Chip[]
}

const COPY: Record<Variant, Copy> = {
  driver: {
    eyebrow: 'The rescue, start to finish',
    title: 'Stuck at the roadside?',
    highlight: 'Help is on the way.',
    aside: 'Mechanics come to you. No towing to a garage you don’t know, no guessing the price.',
    stages: [
      { title: 'Broken down', body: 'Steam from the bonnet, hazards on. Post the job from the roadside with a photo.' },
      { title: 'Mechanic booked', body: 'Accept a quote and a verified mechanic heads straight to you.' },
      { title: 'Fixed on the spot', body: 'They diagnose and repair the fault where you are, and keep you updated in the app.' },
      { title: 'Back on the road', body: 'Pay securely in the app, rate the job, and drive on.' },
    ],
    chips: [
      { Icon: Smartphone, tone: 'accent', title: 'Job posted', sub: 'Engine overheating · 2 photos' },
      { Icon: MapPin, tone: 'primary', title: 'Emeka accepted', sub: 'Verified · arriving in 6 min' },
      { Icon: Wrench, tone: 'primary', title: 'Replacing radiator hose', bar: true },
      { Icon: CheckCircle2, tone: 'solid', title: 'Fixed and paid · ₦24,000', stars: true },
    ],
  },
  mechanic: {
    eyebrow: 'A job, start to finish',
    title: 'A driver nearby needs you.',
    highlight: 'Go and get paid.',
    aside: 'Jobs come to your phone with photos and a location. Quote, go, fix it, and the money lands in your wallet.',
    stages: [
      { title: 'New job nearby', body: 'A driver posts a breakdown near your workshop. You see the fault and photos, and send your quote.' },
      { title: 'On your way', body: 'They accept. You get their location and number, and head out in the van.' },
      { title: 'Fix it on the spot', body: 'Diagnose and repair at the roadside, and update the job status as you work.' },
      { title: 'Paid to your wallet', body: 'The driver pays in the app and rates you. Withdraw to your bank whenever you like.' },
    ],
    chips: [
      { Icon: Bell, tone: 'accent', title: 'New job · 2.1 km away', sub: 'Engine overheating · 2 photos' },
      { Icon: Navigation, tone: 'primary', title: 'Quote accepted', sub: 'Driving to Rumuola · 6 min' },
      { Icon: Wrench, tone: 'primary', title: 'Replacing radiator hose', bar: true },
      { Icon: Wallet, tone: 'solid', title: '₦24,000 added to your wallet', stars: true },
    ],
  },
}

/** Build the four-beat timeline for one version. Returns it with the time each beat starts. */
function buildTimeline(root: HTMLElement, variant: Variant) {
  const q = gsap.utils.selector(root)
  const chips = q('[data-chip]')
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power1.inOut' } })
  const starts: number[] = []
  const mechanic = variant === 'mechanic'

  const swapChip = (from: number, to: number) => {
    tl.to(chips[from], { autoAlpha: 0, y: -10, duration: 0.25 })
    tl.fromTo(chips[to], { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.3 }, '<0.1')
  }
  const walk = (reps: number) =>
    tl.to(q('[data-mech-body]'), { y: -4, duration: 0.1, repeat: reps, yoyo: true, ease: 'sine.inOut' }, '<')

  gsap.set(chips, { autoAlpha: 0 })
  gsap.set(chips[0], { autoAlpha: 1 })
  gsap.set(q('[data-hood]'), { rotation: 0, transformOrigin: '0% 100%' })

  // Beat 1
  starts.push(0)
  if (mechanic) {
    // At the workshop: the car is far down the road, out of shot. A job alert pops up over the mechanic.
    gsap.set(q('[data-world]'), { x: 800 })
    gsap.set(q('[data-far]'), { x: 320 })
    gsap.set(q('[data-mech]'), { x: -470, autoAlpha: 1 })
    tl.fromTo(q('[data-alert]'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' })
    tl.to(q('[data-alert]'), { rotation: 12, transformOrigin: '50% 50%', duration: 0.08, repeat: 5, yoyo: true })
    tl.to({}, { duration: 0.5 })
  } else {
    // Broken down. The van and the mechanic are out of shot.
    gsap.set(q('[data-van]'), { x: -460 })
    gsap.set(q('[data-mech]'), { x: -470, autoAlpha: 0 })
    tl.fromTo(q('[data-arm="driver"]'), { rotation: 0 }, { rotation: -70, transformOrigin: '20% 5%', duration: 0.35 })
    tl.to({}, { duration: 0.7 })
  }

  // Beat 2
  starts.push(tl.duration())
  swapChip(0, 1)
  if (mechanic) {
    // The mechanic gets in and the camera follows the van down the road to the car.
    tl.to(q('[data-alert]'), { autoAlpha: 0, duration: 0.2 }, '<')
    tl.to(q('[data-mech]'), { autoAlpha: 0, duration: 0.25 }, '<')
    tl.to(q('[data-world]'), { x: 0, duration: 1.8 })
    tl.to(q('[data-far]'), { x: 0, duration: 1.8 }, '<')
    tl.fromTo(q('[data-wheel="van"]'), { rotation: 0 }, { rotation: 1400, transformOrigin: '50% 50%', duration: 1.8 }, '<')
    tl.to(q('[data-van]'), { y: -2, duration: 0.08, repeat: 21, yoyo: true, ease: 'sine.inOut' }, '<')
    tl.to({}, { duration: 0.2 })
  } else {
    tl.to(q('[data-arm="driver"]'), { rotation: 0, duration: 0.3 }, '<')
    tl.fromTo(q('[data-van]'), { x: -460 }, { x: 0, duration: 1.4, ease: 'power2.out' }, '<')
    tl.fromTo(q('[data-wheel="van"]'), { rotation: 0 }, { rotation: 900, transformOrigin: '50% 50%', duration: 1.4, ease: 'power2.out' }, '<')
    tl.to({}, { duration: 0.3 })
  }

  // Beat 3: the mechanic walks over and fixes it.
  starts.push(tl.duration())
  swapChip(1, 2)
  tl.to(q('[data-mech]'), { autoAlpha: 1, duration: 0.15 }, '<')
  tl.to(q('[data-mech]'), { x: 0, duration: 1, ease: 'none' })
  walk(9)
  tl.to(q('[data-hood]'), { rotation: -42, duration: 0.35 })
  tl.fromTo(q('[data-arm="mech"]'), { rotation: 0 }, { rotation: -40, transformOrigin: '20% 5%', duration: 0.15, repeat: 7, yoyo: true })
  tl.fromTo(q('[data-chip-bar]'), { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 1.2, ease: 'none' }, '<')
  tl.fromTo(q('[data-sparks]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, repeat: 7, yoyo: true }, '<0.1')
  tl.to(q('[data-smoke]'), { autoAlpha: 0, duration: 0.6 }, '<0.3')
  tl.to(q('[data-hood]'), { rotation: 0, duration: 0.3 })

  // Beat 4: fixed. Hazards off, driver gets in, mechanic steps back and waves, car drives off.
  starts.push(tl.duration())
  swapChip(2, 3)
  if (mechanic) {
    // Payment coins rise from the job and fly up to the wallet card.
    const coins = q('[data-coin]')
    tl.fromTo(coins, { autoAlpha: 0, y: 0, scale: 0.5 }, { autoAlpha: 1, y: -60, scale: 1, transformOrigin: '50% 50%', stagger: 0.1, duration: 0.35, ease: 'back.out(2)' }, '<')
    tl.to(coins, { x: '-=520', y: -250, autoAlpha: 0, scale: 0.5, stagger: 0.1, duration: 0.6, ease: 'power2.in' })
  }
  tl.to(q('[data-hazards]'), { autoAlpha: 0, duration: 0.2 }, '<')
  tl.to(q('[data-driver]'), { autoAlpha: 0, x: -40, duration: 0.4 }, '<')
  tl.to(q('[data-mech]'), { x: -330, duration: 0.8, ease: 'none' }, '<')
  walk(7)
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

const TONES: Record<Chip['tone'], string> = {
  accent: 'bg-accent-50 text-accent-700',
  primary: 'bg-primary-50 text-primary-700',
  solid: 'bg-primary-600 text-white',
}

const chipBase =
  'absolute left-[3%] top-[6%] flex items-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl bg-white/95 px-2.5 py-1.5 sm:px-4 sm:py-3 shadow-lift ring-1 ring-slate-100 backdrop-blur [&_svg]:max-sm:h-4 [&_svg]:max-sm:w-4 [&>span:first-child]:max-sm:h-7 [&>span:first-child]:max-sm:w-7 [&>span:last-child]:max-sm:text-xs'

/**
 * The roadside story, told from the driver's or the mechanic's side. Large screens: pinned and played by
 * scrolling. Phones and touch screens: plays by itself on a loop while in view. Reduced motion: a still frame.
 */
export default function RoadsideStory({ variant = 'driver' }: { variant?: Variant }) {
  const copy = COPY[variant]
  const mode = useMotionMode()
  const reduced = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const pinned = mode === 'scroll'
  const titleId = `roadside-title-${variant}`
  const bar = variant === 'mechanic' ? 'bg-accent-600' : 'bg-primary-600'

  useIsoLayoutEffect(() => {
    const root = stage.current
    if (!root) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const { tl, starts } = buildTimeline(root, variant)
      const update = (t: number) =>
        setActive((a) => {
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
  }, [pinned, reduced, variant])

  const width = pinned ? { width: 'min(100%, calc((100vh - 390px) * 2.5))' } : undefined

  return (
    <section
      ref={section}
      className={`relative overflow-hidden bg-white ${pinned ? 'h-screen pt-[4.5rem]' : 'mk-section'}`}
      aria-labelledby={titleId}
      data-roadside={variant}
    >
      <div className={`mk-wrap flex flex-col ${pinned ? 'h-full justify-center py-6' : ''}`}>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className={`mk-eyebrow ${variant === 'mechanic' ? '!text-accent-700' : ''}`}>{copy.eyebrow}</p>
            <h2 id={titleId} className="mk-h2 mt-3">
              {copy.title} <span className={variant === 'mechanic' ? 'text-accent-600' : 'text-primary-600'}>{copy.highlight}</span>
            </h2>
          </div>
          <p className="max-w-sm text-slate-600">{copy.aside}</p>
        </div>

        <div
          ref={stage}
          className="relative mx-auto mt-6 w-full shrink-0 overflow-hidden rounded-[2rem] ring-1 ring-slate-200/80 shadow-soft"
          style={width}
        >
          <div className="aspect-[1200/480] min-h-[190px]">
            <RoadsideScene variant={variant} />
          </div>

          {copy.chips.map(({ Icon, tone, title, sub, bar: hasBar, stars }, i) => (
            <div key={title} data-chip className={`${chipBase} ${i > 0 ? 'invisible' : ''}`}>
              <span className={`grid h-9 w-9 place-items-center rounded-xl ${TONES[tone]}`}>
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="text-sm">
                <span className="block font-bold text-slate-900">{title}</span>
                {sub && <span className="text-slate-500">{sub}</span>}
                {hasBar && (
                  <span className="mt-1.5 block h-1.5 w-36 overflow-hidden rounded-full bg-slate-100">
                    <span data-chip-bar className="block h-full w-full rounded-full bg-primary-500" />
                  </span>
                )}
                {stars && (
                  <span className="flex gap-0.5 pt-0.5" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="h-3.5 w-3.5 fill-accent-500 text-accent-500" aria-hidden />
                    ))}
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>

        <ol className="mx-auto mt-5 grid w-full shrink-0 grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4" style={width}>
          {copy.stages.map((s, i) => {
            const on = i === active
            const done = i < active
            return (
              <li key={s.title} aria-current={on ? 'step' : undefined}>
                <div className="h-1 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${bar} transition-all duration-500 ${on || done ? 'w-full' : 'w-0'}`} />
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

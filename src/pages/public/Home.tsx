import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, BadgeCheck, Car, Lock, MessageCircle, Receipt, Wrench } from 'lucide-react'
import AppStory from '../../marketing/components/AppStory'
import RoadsideStory from '../../marketing/components/RoadsideStory'
import { DownloadBand, HeroVisual, SectionHead, StatsRow, Testimonials } from '../../marketing/components/Sections'
import { AppQr, StoreBadges } from '../../marketing/components/StoreBadges'
import { driverStory } from '../../marketing/content/stories'
import { stats, testimonials } from '../../marketing/content/proof'
import { usePageMeta } from '../../marketing/lib/usePageMeta'

const TRUST = [
  { Icon: BadgeCheck, title: 'Verified mechanics', body: 'Workshops are checked by our team before they show as verified.' },
  { Icon: Receipt, title: 'Itemised quotes in naira', body: 'Parts, labour and fees listed before you accept anything.' },
  { Icon: MessageCircle, title: 'Chat once you accept', body: 'Message and call your mechanic while the job is active.' },
  { Icon: Lock, title: 'Secure payment', body: 'Pay in the app through Paystack, with a receipt for every job.' },
]

export default function Home() {
  usePageMeta('home')
  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="relative -mt-[4.5rem] overflow-hidden bg-gradient-to-b from-primary-50 via-white to-white pt-[4.5rem]">
        <div className="absolute -right-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-primary-200/35 blur-3xl" aria-hidden />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-accent-200/30 blur-3xl" aria-hidden />
        <div className="relative mk-wrap grid items-center gap-10 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:pb-24">
          <div className="animate-fade-in-up">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-primary-800 shadow-sm ring-1 ring-primary-100">
              <span className="relative flex h-2 w-2">
                <span className="mk-ping absolute inset-0 rounded-full bg-primary-500" />
                <span className="relative h-2 w-2 rounded-full bg-primary-600" />
              </span>
              Now on iPhone and Android
            </p>
            <h1 className="mk-h1 mt-6">
              Car trouble?
              <br />
              Get a <span className="text-primary-600">trusted mechanic</span>, fast.
            </h1>
            <p className="mk-lead mt-6 max-w-xl">
              Describe the problem, compare itemised quotes in naira from verified mechanics near you, and pay securely when
              the job is done.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <StoreBadges />
              <AppQr tone="dark" />
            </div>
            <a href="#how-it-works" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary-700">
              See how it works <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-slate-100 bg-white py-12" aria-label="Why drivers trust us">
        <div className="mk-wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map(({ Icon, title, body }, i) => (
            <div key={title} data-reveal style={{ ['--reveal-delay' as string]: `${i * 80}ms` }} className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-700">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 className="font-bold text-slate-900">{title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <RoadsideStory />

      <AppStory
        id="how-it-works"
        eyebrow="How it works"
        title="From breakdown to back on the road"
        lead="Everything happens in one app, and you see the price before you agree to anything."
        steps={driverStory}
      />

      {/* Pricing teaser */}
      <section className="mk-section bg-white">
        <div className="mk-wrap grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="No surprises"
              title="You see the full price before you say yes"
              lead="Every quote lists parts, labour and any other fees. If the mechanic needs to see the car first, they offer a small inspection visit and send the full repair quote afterwards."
            />
            <div data-reveal className="mt-8">
              <Link to="/pricing" className="btn-light">
                How pricing works <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
          <div data-reveal className="relative">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-primary-100 to-accent-100/70 blur-xl" aria-hidden />
            <div className="relative rounded-3xl bg-white p-7 shadow-lift ring-1 ring-slate-100 md:p-9">
              <div className="flex items-center justify-between">
                <p className="font-bold text-slate-900">Brake repair quote</p>
                <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-700">Itemised</span>
              </div>
              <dl className="mt-6 space-y-3 text-[15px]">
                {[
                  ['Brake pads (front)', '₦18,000'],
                  ['Disc skimming', '₦6,500'],
                  ['Labour', '₦12,000'],
                  ['Other fees', '₦2,000'],
                ].map(([l, v]) => (
                  <div key={l} className="flex justify-between border-b border-dashed border-slate-200 pb-3">
                    <dt className="text-slate-600">{l}</dt>
                    <dd className="font-semibold text-slate-900">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex items-end justify-between">
                <p className="text-slate-600">You pay</p>
                <p className="text-3xl font-extrabold tracking-tight text-slate-900">₦38,500</p>
              </div>
              <p className="mt-4 text-xs text-slate-500">Example quote for illustration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Two sides */}
      <section className="mk-section bg-slate-950">
        <div className="mk-wrap">
          <SectionHead light eyebrow="One platform, two sides" title="Built for drivers and the mechanics who serve them" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                to: '/for-users',
                Icon: Car,
                tag: 'For drivers',
                title: 'Fix your car without the guesswork',
                body: 'Compare verified mechanics and clear prices, keep every repair and receipt in one place.',
                tone: 'from-primary-600/25',
              },
              {
                to: '/for-mechanics',
                Icon: Wrench,
                tag: 'For mechanics',
                title: 'Get serious jobs near your workshop',
                body: 'Quote on real requests with photos, get paid through the platform, withdraw to your bank.',
                tone: 'from-accent-600/25',
              },
            ].map(({ to, Icon, tag, title, body, tone }, i) => (
              <Link
                key={to}
                to={to}
                data-reveal
                style={{ ['--reveal-delay' as string]: `${i * 120}ms` }}
                className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${tone} to-transparent p-8 ring-1 ring-white/10 transition-all duration-300 hover:ring-white/25 md:p-10`}
              >
                <Icon className="h-8 w-8 text-white/90" aria-hidden />
                <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-white/60">{tag}</p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white md:text-3xl">{title}</h3>
                <p className="mt-3 max-w-md text-slate-300 leading-relaxed">{body}</p>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold text-white">
                  Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StatsRow stats={stats} />
      <Testimonials items={testimonials} />
      <DownloadBand />
    </div>
  )
}

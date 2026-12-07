import { Eye, Scale, ShieldCheck, Sparkles } from 'lucide-react'
import { DownloadBand, FeatureCard, PageHero, SectionHead } from '../../marketing/components/Sections'
import { site } from '../../marketing/content/site'
import { usePageMeta } from '../../marketing/lib/usePageMeta'

const VALUES = [
  { Icon: ShieldCheck, title: 'Trust', body: 'Mechanics are verified, every job can be rated, and both sides can ask us to step in.' },
  { Icon: Eye, title: 'Transparency', body: 'Prices in naira, itemised, and agreed before work starts.' },
  { Icon: Scale, title: 'Fairness', body: 'Mechanics set their own prices and keep what they charge for parts.' },
  { Icon: Sparkles, title: 'Simplicity', body: 'Post, compare, chat and pay in one app, without the back and forth.' },
]

export default function About() {
  usePageMeta('about')
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Car repairs should not depend on <span className="text-primary-600">who you know.</span>
          </>
        }
        lead={`${site.name} connects drivers with verified mechanics nearby, and makes every price clear before work begins.`}
      />

      <section className="mk-section !pt-4 bg-white">
        <div className="mk-wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Why we built it</h2>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              Most drivers find a mechanic through a friend of a friend, and agree a price over the phone without seeing what
              it covers. Good mechanics, meanwhile, struggle to reach new customers and to get paid on time.
            </p>
          </div>
          <div data-reveal style={{ ['--reveal-delay' as string]: '120ms' }}>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">What we do about it</h2>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              We give drivers one place to describe the problem, compare verified mechanics and itemised quotes, and pay
              securely. We give mechanics a steady stream of real jobs nearby, and payment through the platform.
            </p>
          </div>
        </div>
      </section>

      <section className="mk-section bg-[#f2f7f4]">
        <div className="mk-wrap">
          <SectionHead eyebrow="What we stand for" title="Our values" center />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ Icon, title, body }, i) => (
              <FeatureCard key={title} icon={<Icon className="h-6 w-6" aria-hidden />} title={title} body={body} delay={i * 80} />
            ))}
          </div>
          <p data-reveal className="mt-12 text-center text-sm text-slate-500">
            {site.name} is a product of {site.company}, based in {site.city}.
          </p>
        </div>
      </section>

      <DownloadBand />
    </>
  )
}

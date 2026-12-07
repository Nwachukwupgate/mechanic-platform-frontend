import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Banknote, ClipboardList, MapPin, MessageCircle, Star } from 'lucide-react'
import AppStory from '../../marketing/components/AppStory'
import RoadsideStory from '../../marketing/components/RoadsideStory'
import { DownloadBand, FeatureCard, PageHero, SectionHead } from '../../marketing/components/Sections'
import { StoreBadges } from '../../marketing/components/StoreBadges'
import { mechanicStory } from '../../marketing/content/stories'
import { usePageMeta } from '../../marketing/lib/usePageMeta'

const FEATURES = [
  { Icon: MapPin, title: 'Jobs near your workshop', body: 'Requests from drivers around you, with the car, the fault and photos.' },
  { Icon: ClipboardList, title: 'Quote your way', body: 'Itemise parts, add labour and fees, or offer an inspection visit first.' },
  { Icon: MessageCircle, title: 'Talk to serious customers', body: 'Chat and the customer’s number open once they accept your quote.' },
  { Icon: Banknote, title: 'Paid through the platform', body: 'In-app payments go to your wallet. Withdraw to your Nigerian bank account.' },
  { Icon: Star, title: 'Build your reputation', body: 'Every finished job can earn a rating that new customers see.' },
  { Icon: BadgeCheck, title: 'Stand out as verified', body: 'Upload your certificate and get the verified badge on your profile.' },
]

const JOIN = [
  { t: 'Sign up as a mechanic', b: 'Create your account with your workshop name and email.' },
  { t: 'Complete your profile', b: 'Add your services, location, phone number and certificate.' },
  { t: 'Get verified', b: 'Our team reviews your details and verifies your workshop.' },
  { t: 'Start quoting', b: 'Turn on availability and send quotes on jobs near you.' },
]

export default function ForMechanics() {
  usePageMeta('mechanics')
  return (
    <>
      <PageHero
        eyebrow="For mechanics"
        title={
          <>
            More good jobs. <span className="text-accent-600">Less chasing payment.</span>
          </>
        }
        lead="Denicksen Auto brings drivers who need work done to your workshop, lets you quote properly, and pays you through the platform."
      >
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link to="/register?role=mechanic" className="btn-gradient">
            Join as a mechanic <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <StoreBadges size="sm" />
        </div>
      </PageHero>

      <RoadsideStory variant="mechanic" />

      <section className="mk-section bg-[#f7faf8]">
        <div className="mk-wrap">
          <SectionHead eyebrow="What you get" title="Tools for running repair jobs properly" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ Icon, title, body }, i) => (
              <FeatureCard key={title} icon={<Icon className="h-6 w-6" aria-hidden />} title={title} body={body} delay={(i % 3) * 80} />
            ))}
          </div>
        </div>
      </section>

      <AppStory eyebrow="Your side of the app" title="From job request to bank account" steps={mechanicStory} tone="accent" />

      <section className="mk-section bg-white">
        <div className="mk-wrap grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHead
              eyebrow="Fair fees"
              title="We only charge on labour"
              lead="The platform fee is worked out on your labour, never on the parts you buy for the customer. That is why every quote needs a labour line."
            />
            <p data-reveal className="mt-6 text-slate-600 leading-relaxed">
              If a customer pays you cash, the fee for that job is added to your wallet as an amount owed, and you can settle
              it from the app.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {JOIN.map((s, i) => (
              <li key={s.t} data-reveal style={{ ['--reveal-delay' as string]: `${i * 80}ms` }} className="rounded-3xl border border-slate-200 bg-[#f7faf8] p-6">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-600 text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 font-bold text-slate-900">{s.t}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <DownloadBand title="Run your jobs from your phone" body="Get job alerts, send quotes and track your wallet wherever you are." />
    </>
  )
}

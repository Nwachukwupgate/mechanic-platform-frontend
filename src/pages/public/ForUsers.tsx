import { BadgeCheck, Camera, FileText, History, MapPin, ShieldAlert } from 'lucide-react'
import AppStory from '../../marketing/components/AppStory'
import RoadsideStory from '../../marketing/components/RoadsideStory'
import { DownloadBand, FeatureCard, PageHero, SectionHead } from '../../marketing/components/Sections'
import { StoreBadges } from '../../marketing/components/StoreBadges'
import { driverStory } from '../../marketing/content/stories'
import { usePageMeta } from '../../marketing/lib/usePageMeta'

const FEATURES = [
  { Icon: MapPin, title: 'Mechanics near you', body: 'See verified mechanics on a map or list, with ratings and distance, before you choose.' },
  { Icon: Camera, title: 'Photos, not phone calls', body: 'Show the problem with photos so mechanics can quote properly before they visit.' },
  { Icon: FileText, title: 'Quotes you can compare', body: 'Parts, labour and fees listed line by line in naira, side by side.' },
  { Icon: BadgeCheck, title: 'Verified workshops', body: 'Our team checks mechanics and their certificates before they show as verified.' },
  { Icon: History, title: 'Every repair on record', body: 'Your vehicles, past jobs and receipts, kept in one place.' },
  { Icon: ShieldAlert, title: 'Help when it goes wrong', body: 'Report a problem or open a dispute from the booking, and our team steps in.' },
]

export default function ForUsers() {
  usePageMeta('drivers')
  return (
    <>
      <PageHero
        eyebrow="For drivers"
        title={
          <>
            The mechanic you can trust, <span className="text-primary-600">at a price you can see.</span>
          </>
        }
        lead="Stop asking around for someone reliable. Post the problem, compare verified mechanics near you, and only pay for the work you agreed to."
      >
        <StoreBadges className="mt-9" />
      </PageHero>

      <RoadsideStory />

      <section className="mk-section bg-[#f7faf8]">
        <div className="mk-wrap">
          <SectionHead eyebrow="Why drivers use it" title="Made for how car repairs really go" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ Icon, title, body }, i) => (
              <FeatureCard key={title} icon={<Icon className="h-6 w-6" aria-hidden />} title={title} body={body} delay={(i % 3) * 80} />
            ))}
          </div>
        </div>
      </section>

      <AppStory eyebrow="Step by step" title="How a repair works" steps={driverStory} />
      <DownloadBand />
    </>
  )
}

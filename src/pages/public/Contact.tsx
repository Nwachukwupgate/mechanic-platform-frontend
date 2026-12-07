import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageHero, TextLink } from '../../marketing/components/Sections'
import { site } from '../../marketing/content/site'
import { usePageMeta } from '../../marketing/lib/usePageMeta'

export default function Contact() {
  usePageMeta('contact')
  const channels = [
    { Icon: Phone, label: 'Call us', value: site.phone, href: site.phoneHref },
    { Icon: Mail, label: 'Email us', value: site.email, href: `mailto:${site.email}` },
    ...(site.whatsapp
      ? [{ Icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: `https://wa.me/${site.whatsapp}` }]
      : []),
    { Icon: MapPin, label: 'Where we are', value: site.city, href: undefined },
  ]
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to us"
        lead={
          <>
            Questions about a booking, joining as a mechanic, or working with us. For a problem with a job, the quickest way
            is to report it from the booking in the app. You might also find the answer in the <TextLink to="/faq">FAQ</TextLink>.
          </>
        }
      />
      <section className="mk-section !pt-4 bg-white">
        <div className="mk-wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map(({ Icon, label, value, href }, i) => {
            const body = (
              <>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-50 text-primary-700">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <p className="mt-6 text-sm font-semibold text-slate-500">{label}</p>
                <p className="mt-1 text-lg font-bold text-slate-900 break-words">{value}</p>
              </>
            )
            const cls = 'block rounded-3xl border border-slate-200 bg-[#f7faf8] p-7 transition-all duration-300'
            return href ? (
              <a key={label} href={href} data-reveal style={{ ['--reveal-delay' as string]: `${i * 80}ms` }} className={`${cls} hover:-translate-y-1 hover:shadow-lift`}>
                {body}
              </a>
            ) : (
              <div key={label} data-reveal style={{ ['--reveal-delay' as string]: `${i * 80}ms` }} className={cls}>
                {body}
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}

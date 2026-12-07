import { Banknote, ClipboardCheck, Search, Wrench } from 'lucide-react'
import { DownloadBand, PageHero, SectionHead, TextLink } from '../../marketing/components/Sections'
import { usePageMeta } from '../../marketing/lib/usePageMeta'

const PATHS = [
  {
    tag: 'Repair quote',
    title: 'When the fault is clear',
    tone: 'primary',
    steps: [
      { Icon: ClipboardCheck, t: 'You get itemised quotes', b: 'Parts, labour and other fees, with the total in naira.' },
      { Icon: Wrench, t: 'You accept one, the work is done', b: 'Chat and call your mechanic while the job is active.' },
      { Icon: Banknote, t: 'You pay when it is done', b: 'In the app through Paystack, or cash in hand if you agreed that.' },
    ],
  },
  {
    tag: 'Inspection visit',
    title: 'When the car needs to be seen first',
    tone: 'accent',
    steps: [
      { Icon: Search, t: 'You pay a small inspection fee', b: 'The mechanic visits and diagnoses the fault.' },
      { Icon: ClipboardCheck, t: 'You get the full repair quote', b: 'Parts and labour listed, for you to accept or decline.' },
      { Icon: Banknote, t: 'You pay the balance', b: 'Only after you accept the repair quote.' },
    ],
  },
] as const

export default function Pricing() {
  usePageMeta('pricing')
  return (
    <>
      <PageHero
        eyebrow="How pricing works"
        title={
          <>
            Clear prices. <span className="text-primary-600">No surprises.</span>
          </>
        }
        lead="Mechanics set their own prices. Denicksen Auto makes sure you see them in full, line by line, before you agree to anything."
      />

      <section className="mk-section !pt-4 bg-white">
        <div className="mk-wrap grid gap-6 lg:grid-cols-2">
          {PATHS.map((p, i) => (
            <div
              key={p.tag}
              data-reveal
              style={{ ['--reveal-delay' as string]: `${i * 120}ms` }}
              className="rounded-[2rem] border border-slate-200 bg-[#f7faf8] p-8 md:p-10"
            >
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                  p.tone === 'primary' ? 'bg-primary-100 text-primary-800' : 'bg-accent-100 text-accent-800'
                }`}
              >
                {p.tag}
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">{p.title}</h2>
              <ol className="mt-8 space-y-6">
                {p.steps.map(({ Icon, t, b }) => (
                  <li key={t} className="flex gap-4">
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white ${
                        p.tone === 'primary' ? 'bg-primary-600' : 'bg-accent-600'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-bold text-slate-900">{t}</h3>
                      <p className="mt-1 text-slate-600">{b}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="mk-section bg-[#f2f7f4]">
        <div className="mk-wrap grid gap-12 lg:grid-cols-3">
          {[
            {
              t: 'If the price needs to change',
              b: 'If the mechanic finds more work is needed, they send an updated breakdown. Nothing changes until you accept it, and you can decline.',
            },
            {
              t: 'What the platform charges',
              b: 'Drivers see the mechanic’s total. The platform fee is taken from the mechanic’s labour, never from the parts they buy for you.',
            },
            {
              t: 'If something goes wrong',
              b: 'Report the job or open a dispute from the booking in the app, and our team will look into it with both sides.',
            },
          ].map((c, i) => (
            <div key={c.t} data-reveal style={{ ['--reveal-delay' as string]: `${i * 100}ms` }}>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900">{c.t}</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">{c.b}</p>
            </div>
          ))}
        </div>
        <div className="mk-wrap mt-14">
          <SectionHead title="Still have questions?" lead={<>Read the <TextLink to="/faq">FAQ</TextLink> or <TextLink to="/contact">talk to us</TextLink>.</>} />
        </div>
      </section>

      <DownloadBand />
    </>
  )
}

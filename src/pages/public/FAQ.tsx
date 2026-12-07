import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { DownloadBand, PageHero, TextLink } from '../../marketing/components/Sections'
import { faqGroups } from '../../marketing/content/faq'
import { usePageMeta } from '../../marketing/lib/usePageMeta'

export default function FAQ() {
  usePageMeta('faq')
  const [open, setOpen] = useState<string | null>(faqGroups[0].items[0].q)

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered"
        lead={
          <>
            Can’t find what you need? <TextLink to="/contact">Contact us</TextLink>.
          </>
        }
      />
      <section className="mk-section !pt-4 bg-white">
        <div className="mk-wrap max-w-3xl space-y-14">
          {faqGroups.map((g) => (
            <div key={g.title} data-reveal>
              <h2 className="mk-eyebrow">{g.title}</h2>
              <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                {g.items.map((item) => {
                  const isOpen = open === item.q
                  const id = `faq-${item.q.replace(/\W+/g, '-').toLowerCase()}`
                  return (
                    <div key={item.q}>
                      <h3>
                        <button
                          type="button"
                          onClick={() => setOpen(isOpen ? null : item.q)}
                          className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-bold text-slate-900 hover:text-primary-700"
                          aria-expanded={isOpen}
                          aria-controls={id}
                        >
                          {item.q}
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary-600' : ''}`}
                            aria-hidden
                          />
                        </button>
                      </h3>
                      <div
                        id={id}
                        className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'}`}
                      >
                        <p className="overflow-hidden text-slate-600 leading-relaxed">{item.a}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
      <DownloadBand />
    </>
  )
}

import type { ReactNode } from 'react'
import { PageHero, TextLink } from '../../marketing/components/Sections'
import { site } from '../../marketing/content/site'
import { usePageMeta } from '../../marketing/lib/usePageMeta'

const UPDATED = 'December 7, 2026'

function Clause({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
        {n}. {title}
      </h2>
      <div className="mt-3 space-y-3 text-slate-600 leading-relaxed">{children}</div>
    </section>
  )
}

export default function Terms() {
  usePageMeta('terms')
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of use" lead={`Last updated: ${UPDATED}`} />
      <article className="mk-section !pt-4 bg-white">
        <div className="mk-wrap max-w-3xl">
          <p className="text-lg text-slate-600 leading-relaxed">
            These terms apply when you use {site.name}, operated by {site.company} (“we”, “us”), on the web or in our mobile
            apps, as a driver (“customer”) or as a mechanic. By creating an account you agree to them. Please also read our{' '}
            <TextLink to="/privacy">privacy policy</TextLink>.
          </p>

          <Clause n={1} title="What we do">
            <p>
              {site.name} is a marketplace. We help customers find independent mechanics, receive quotes, communicate, and
              pay. Mechanics are not our employees. The repair agreement is between the customer and the mechanic.
            </p>
          </Clause>

          <Clause n={2} title="Accounts">
            <p>
              You must give accurate information and keep your login details safe. You are responsible for activity on your
              account. We may suspend or close accounts that break these terms, misuse the platform, or put others at risk.
            </p>
          </Clause>

          <Clause n={3} title="Quotes and bookings">
            <p>
              Mechanics set their own prices. A quote lists parts, labour and any other fees. A booking is confirmed when the
              customer accepts a quote. If more work is needed, the mechanic must send an updated breakdown, and the customer
              decides whether to accept it.
            </p>
            <p>
              An inspection visit is a paid visit to diagnose a fault. The inspection fee covers the visit and diagnosis. Any
              repair after it needs its own accepted quote.
            </p>
          </Clause>

          <Clause n={4} title="Payments and fees">
            <p>
              Payments made in the app are processed by Paystack. Customers may also agree to pay the mechanic directly and
              record it in the app. We charge mechanics a platform fee calculated on labour only. Where a customer pays the
              mechanic directly, the fee for that job is recorded as an amount the mechanic owes the platform.
            </p>
            <p>Mechanics can withdraw their available wallet balance to a Nigerian bank account in their name.</p>
          </Clause>

          <Clause n={5} title="Conduct">
            <p>
              Treat others with respect. Do not use the platform for fraud, harassment, or to arrange jobs off the platform to
              avoid fees. Contact details are shared only for active jobs and must not be used for anything else.
            </p>
          </Clause>

          <Clause n={6} title="Problems and disputes">
            <p>
              If something goes wrong with a job, report it or open a dispute from the booking. We will review the
              information from both sides and may decide on refunds or account action. Ratings must be honest and based on a
              real job.
            </p>
          </Clause>

          <Clause n={7} title="Liability">
            <p>
              Mechanics are responsible for the quality and safety of their work. To the extent the law allows, we are not
              liable for losses arising from a repair or from dealings between customers and mechanics. Nothing in these terms
              limits rights you have under Nigerian consumer protection law.
            </p>
          </Clause>

          <Clause n={8} title="Changes and contact">
            <p>
              We may update these terms and will show the new date at the top of this page. Questions? Email{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-primary-700 underline underline-offset-4">
                {site.email}
              </a>
              .
            </p>
          </Clause>
        </div>
      </article>
    </>
  )
}

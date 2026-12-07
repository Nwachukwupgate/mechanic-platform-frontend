import { useEffect, useState } from 'react'
import { PhoneFrame, ScreenQuotes } from '../../marketing/components/PhoneScreens'
import { AppQr, StoreBadge } from '../../marketing/components/StoreBadges'
import { detectPlatform, site } from '../../marketing/content/site'
import { usePageMeta } from '../../marketing/lib/usePageMeta'

/**
 * /app: the address the QR codes open. On a phone it sends the visitor straight to the right store;
 * elsewhere it shows both store buttons.
 */
export default function GetApp() {
  usePageMeta('app')
  const [redirecting, setRedirecting] = useState(false)

  useEffect(() => {
    const p = detectPlatform()
    if (!p) return
    setRedirecting(true)
    window.location.replace(site.stores[p])
  }, [])

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      <div className="absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-primary-200/35 blur-3xl" aria-hidden />
      <div className="relative mk-wrap grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <p className="mk-eyebrow">Get the app</p>
          <h1 className="mk-h1 mt-4">{site.name} on your phone</h1>
          <p className="mk-lead mt-6 max-w-lg">
            {redirecting
              ? 'Opening your app store…'
              : 'Free on iPhone and Android. Post a job, compare quotes in naira, and keep every repair in one place.'}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <StoreBadge platform="ios" />
            <StoreBadge platform="android" />
          </div>
          <div className="mt-8">
            <AppQr tone="dark" />
          </div>
        </div>
        <div className="mx-auto" style={{ width: 255, height: 527 }} aria-hidden>
          <div className="origin-top-left" style={{ transform: 'scale(0.85) rotate(3deg)' }}>
            <PhoneFrame>
              <ScreenQuotes />
            </PhoneFrame>
          </div>
        </div>
      </div>
    </section>
  )
}

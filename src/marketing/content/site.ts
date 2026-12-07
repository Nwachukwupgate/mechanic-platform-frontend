/**
 * Everything about the business that the marketing pages show.
 * Edit here, not in the page components.
 */
export const site = {
  name: 'Denicksen Auto',
  company: 'Denicksen Global Nig Ltd',
  tagline: 'Trusted mechanics near you, quoted in naira.',
  /** Public website address, used for canonical links, the sitemap and link previews. Set VITE_SITE_URL in Vercel. */
  url: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://denicksenauto.com',
  email: 'support@denicksenauto.com',
  phone: '+234 703 355 4731',
  phoneHref: 'tel:+2347033554731',
  /** WhatsApp number in international format without "+" (e.g. "2347033554731"). Null hides every WhatsApp button. */
  whatsapp: null as string | null,
  city: 'Port Harcourt, Nigeria',
  stores: {
    ios: 'https://apps.apple.com/app/id6760643784',
    android: 'https://play.google.com/store/apps/details?id=com.denicksenauto.mechanic',
  },
} as const

export type StorePlatform = 'ios' | 'android'

/** Guess the visitor's phone platform from the user agent. Null on desktop or on the server. */
export function detectPlatform(): StorePlatform | null {
  if (typeof navigator === 'undefined') return null
  const ua = navigator.userAgent || ''
  if (/android/i.test(ua)) return 'android'
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ios'
  return null
}

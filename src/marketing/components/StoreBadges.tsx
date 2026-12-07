import { QRCodeSVG } from 'qrcode.react'
import { site, type StorePlatform } from '../content/site'

const APPLE =
  'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701'
const PLAY =
  'M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z'

const COPY: Record<StorePlatform, { small: string; big: string; path: string; label: string }> = {
  ios: { small: 'Download on the', big: 'App Store', path: APPLE, label: 'Download Denicksen Auto on the App Store' },
  android: { small: 'Get it on', big: 'Google Play', path: PLAY, label: 'Get Denicksen Auto on Google Play' },
}

export function StoreBadge({
  platform,
  tone = 'dark',
  size = 'md',
}: {
  platform: StorePlatform
  tone?: 'dark' | 'light'
  size?: 'sm' | 'md'
}) {
  const c = COPY[platform]
  const toneClass =
    tone === 'dark'
      ? 'bg-slate-950 text-white border-slate-800 hover:bg-black'
      : 'bg-white text-slate-950 border-white/80 hover:bg-primary-50'
  const sizeClass = size === 'sm' ? 'h-11 px-3.5 gap-2' : 'h-14 px-5 gap-3'
  return (
    <a
      href={site.stores[platform]}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={c.label}
      className={`inline-flex items-center rounded-xl border shadow-sm transition-all duration-200 hover:-translate-y-0.5 ${toneClass} ${sizeClass}`}
    >
      <svg viewBox="0 0 24 24" className={size === 'sm' ? 'h-5 w-5' : 'h-7 w-7'} fill="currentColor" aria-hidden>
        <path d={c.path} />
      </svg>
      <span className="flex flex-col items-start leading-none">
        <span className={`${size === 'sm' ? 'text-[9px]' : 'text-[11px]'} font-medium opacity-80`}>{c.small}</span>
        <span className={`${size === 'sm' ? 'text-sm' : 'text-lg'} font-semibold tracking-tight mt-0.5`}>{c.big}</span>
      </span>
    </a>
  )
}

export function StoreBadges({
  tone = 'dark',
  size = 'md',
  className = '',
}: {
  tone?: 'dark' | 'light'
  size?: 'sm' | 'md'
  className?: string
}) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <StoreBadge platform="ios" tone={tone} size={size} />
      <StoreBadge platform="android" tone={tone} size={size} />
    </div>
  )
}

/** QR code that opens /app, which sends phones to the right store. Shown on desktop only. */
export function AppQr({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <div
      className={`hidden lg:flex items-center gap-4 rounded-2xl p-3 pr-5 ${
        tone === 'light' ? 'bg-white/10 ring-1 ring-white/20 text-white' : 'bg-white ring-1 ring-slate-200 text-slate-700'
      }`}
    >
      <div className="rounded-xl bg-white p-2">
        <QRCodeSVG value={`${site.url}/app`} size={84} fgColor="#032e1b" level="M" />
      </div>
      <p className="text-sm leading-snug max-w-[9rem]">
        <span className="font-semibold block">Scan to download</span>
        <span className="opacity-75">Point your phone camera here.</span>
      </p>
    </div>
  )
}

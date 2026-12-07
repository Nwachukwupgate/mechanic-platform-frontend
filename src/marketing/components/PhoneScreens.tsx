/**
 * Illustrated app screens for the "how it works" story. They are built from HTML, not screenshots, so each part
 * can animate on its own. Elements marked `data-a` are animated in by the scroll story; without JavaScript or
 * with reduced motion they simply show in their final state.
 */
import type { ReactNode } from 'react'
import {
  Camera,
  Car,
  Check,
  CheckCircle2,
  ChevronLeft,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
  Zap,
} from 'lucide-react'

export function PhoneFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        <div className="phone-notch" aria-hidden />
        <StatusBar />
        <div className="absolute inset-x-0 top-11 bottom-0">{children}</div>
      </div>
    </div>
  )
}

function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-20 flex h-11 items-center justify-between px-7 text-[11px] font-semibold text-slate-900">
      <span>9:41</span>
      <span className="flex items-center gap-1" aria-hidden>
        <span className="flex items-end gap-[2px]">
          {[4, 6, 8, 10].map((h) => (
            <span key={h} className="w-[3px] rounded-sm bg-slate-900" style={{ height: h }} />
          ))}
        </span>
        <span className="ml-1 h-[10px] w-[20px] rounded-[3px] border border-slate-900 p-[1px]">
          <span className="block h-full w-3/4 rounded-[1px] bg-slate-900" />
        </span>
      </span>
    </div>
  )
}

function AppBar({ title, back = true }: { title: string; back?: boolean }) {
  return (
    <div className="flex items-center gap-2 px-4 pb-3 pt-2">
      {back && <ChevronLeft className="h-4 w-4 text-slate-500" aria-hidden />}
      <p className="text-[15px] font-bold text-slate-900">{title}</p>
    </div>
  )
}

const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`

/* 1. Post the job */
export function ScreenPost() {
  return (
    <div className="flex h-full flex-col">
      <AppBar title="Post a job" />
      <div className="flex-1 space-y-3 px-4">
        <div data-a className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-50 text-primary-700">
            <Car className="h-5 w-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-[13px] font-bold text-slate-900">Toyota Camry 2015</p>
            <p className="text-[11px] text-slate-500">Silver · RSH 214 KJ</p>
          </div>
          <Check className="ml-auto h-4 w-4 text-primary-600" aria-hidden />
        </div>

        <div data-a>
          <p className="mb-1.5 text-[11px] font-semibold text-slate-500">What is wrong?</p>
          <div className="flex flex-wrap gap-1.5">
            {[
              { l: 'Mechanical', on: true, I: Wrench },
              { l: 'Electrical', on: false, I: Zap },
            ].map(({ l, on, I }) => (
              <span
                key={l}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                  on ? 'bg-primary-600 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200'
                }`}
              >
                <I className="h-3 w-3" aria-hidden />
                {l}
              </span>
            ))}
          </div>
        </div>

        <div data-a className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
          <p className="text-[12px] font-bold text-slate-900">Brakes squeal when stopping</p>
          <p className="mt-1 text-[11px] leading-snug text-slate-500">
            Started last week. Louder in the morning, and the pedal feels soft.
          </p>
        </div>

        <div data-a>
          <p className="mb-1.5 text-[11px] font-semibold text-slate-500">Photos</p>
          <div className="grid grid-cols-3 gap-2">
            <div className="aspect-square rounded-xl bg-[radial-gradient(circle_at_30%_30%,#94a3b8,#334155)]" />
            <div className="aspect-square rounded-xl bg-[radial-gradient(circle_at_60%_40%,#a8a29e,#44403c)]" />
            <div className="grid aspect-square place-items-center rounded-xl border-2 border-dashed border-slate-300 text-slate-400">
              <Camera className="h-5 w-5" aria-hidden />
            </div>
          </div>
        </div>

        <div data-a className="flex items-center gap-2 rounded-xl bg-primary-50 px-3 py-2 text-[11px] text-primary-800">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
          GRA Phase 2, Port Harcourt
        </div>
      </div>
      <div className="p-4">
        <div data-a className="rounded-xl bg-primary-600 py-3 text-center text-[13px] font-bold text-white shadow-lg shadow-primary-600/30">
          Post job to nearby mechanics
        </div>
      </div>
    </div>
  )
}

/* 2. Mechanics nearby */
const PINS = [
  { x: 22, y: 24, r: '4.8' },
  { x: 72, y: 20, r: '4.6' },
  { x: 80, y: 54, r: '4.9' },
  { x: 18, y: 62, r: '4.5' },
  { x: 58, y: 74, r: '4.7' },
]

export function ScreenMap() {
  return (
    <div className="relative h-full overflow-hidden bg-[#e8efe9]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <path d="M-5 30 C 30 26, 60 40, 105 32" stroke="#fff" strokeWidth="3.2" fill="none" />
        <path d="M-5 68 C 25 60, 70 78, 105 66" stroke="#fff" strokeWidth="2.6" fill="none" />
        <path d="M38 -5 C 34 30, 46 64, 40 105" stroke="#fff" strokeWidth="3" fill="none" />
        <path d="M78 -5 C 70 40, 84 70, 76 105" stroke="#fff" strokeWidth="2" fill="none" />
        <rect x="48" y="40" width="20" height="14" rx="2" fill="#d3ede2" />
        <rect x="6" y="38" width="22" height="16" rx="2" fill="#d3ede2" />
        <rect x="84" y="78" width="14" height="14" rx="2" fill="#fae6d6" />
      </svg>

      <div className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2">
        <span className="mk-ping absolute inset-0 rounded-full bg-primary-500/40" />
        <span data-a className="relative grid h-9 w-9 place-items-center rounded-full bg-primary-600 ring-4 ring-white shadow-lg">
          <Car className="h-4 w-4 text-white" aria-hidden />
        </span>
      </div>

      {PINS.map((p) => (
        <div key={p.x} data-a className="absolute -translate-x-1/2 -translate-y-full" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
          <div className="flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[10px] font-bold text-slate-800 shadow-md">
            <Wrench className="h-3 w-3 text-accent-600" aria-hidden />
            <Star className="h-2.5 w-2.5 fill-accent-500 text-accent-500" aria-hidden />
            {p.r}
          </div>
          <div className="mx-auto h-2 w-2 -translate-y-1 rotate-45 bg-white" />
        </div>
      ))}

      <div data-a className="absolute inset-x-3 bottom-3 rounded-2xl bg-white p-3.5 shadow-xl">
        <div className="mx-auto mb-2.5 h-1 w-8 rounded-full bg-slate-200" />
        <p className="text-[13px] font-bold text-slate-900">5 verified mechanics nearby</p>
        <p className="mt-0.5 text-[11px] text-slate-500">Within 10 km · Brakes & suspension</p>
        <div className="mt-3 flex -space-x-2">
          {['#086C40', '#E68324', '#1e8d62', '#c96a1a', '#065732'].map((c) => (
            <span key={c} className="h-7 w-7 rounded-full ring-2 ring-white" style={{ background: c }} />
          ))}
        </div>
      </div>
    </div>
  )
}

/* 3. Compare quotes */
export function ScreenQuotes() {
  return (
    <div className="flex h-full flex-col">
      <AppBar title="3 quotes" />
      <div className="flex-1 space-y-2.5 px-4">
        <div data-a className="rounded-2xl bg-white p-3 shadow-md ring-2 ring-primary-500">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-primary-600 text-[11px] font-bold text-white">EA</span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 text-[12px] font-bold text-slate-900">
                Emeka Auto Works <ShieldCheck className="h-3.5 w-3.5 text-primary-600" aria-hidden />
              </p>
              <p className="flex items-center gap-0.5 text-[10px] text-slate-500">
                <Star className="h-2.5 w-2.5 fill-accent-500 text-accent-500" aria-hidden /> 4.8 · 2.1 km away
              </p>
            </div>
            <p className="text-[14px] font-extrabold text-slate-900">{naira(38500)}</p>
          </div>
          <div className="mt-2.5 space-y-1 border-t border-slate-100 pt-2 text-[11px]">
            {[
              ['Brake pads (front)', 18000],
              ['Disc skimming', 6500],
              ['Labour', 12000],
              ['Other fees', 2000],
            ].map(([l, v]) => (
              <div key={l as string} data-a className="flex justify-between text-slate-600">
                <span>{l}</span>
                <span className="font-semibold text-slate-800">{naira(v as number)}</span>
              </div>
            ))}
          </div>
        </div>

        <div data-a className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-600 text-[11px] font-bold text-white">TM</span>
            <div className="flex-1">
              <p className="text-[12px] font-bold text-slate-900">Tunde Motors</p>
              <p className="text-[10px] font-semibold text-accent-700">Inspection visit first</p>
            </div>
            <p className="text-[14px] font-extrabold text-slate-900">{naira(5000)}</p>
          </div>
        </div>

        <div data-a className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-700 text-[11px] font-bold text-white">GF</span>
            <div className="flex-1">
              <p className="text-[12px] font-bold text-slate-900">GoodFix Garage</p>
              <p className="text-[10px] text-slate-500">4.6 · 4.8 km away</p>
            </div>
            <p className="text-[14px] font-extrabold text-slate-900">{naira(42000)}</p>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div data-a className="rounded-xl bg-primary-600 py-3 text-center text-[13px] font-bold text-white shadow-lg shadow-primary-600/30">
          Accept Emeka’s quote
        </div>
      </div>
    </div>
  )
}

/* 4. Chat and call */
export function ScreenChat() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 border-b border-slate-200/70 bg-white px-4 pb-3 pt-2">
        <ChevronLeft className="h-4 w-4 text-slate-500" aria-hidden />
        <span className="grid h-8 w-8 place-items-center rounded-full bg-primary-600 text-[11px] font-bold text-white">EA</span>
        <div className="flex-1">
          <p className="text-[13px] font-bold text-slate-900">Emeka Auto Works</p>
          <p className="text-[10px] font-semibold text-primary-600">Quote accepted</p>
        </div>
        <span data-a className="grid h-8 w-8 place-items-center rounded-full bg-primary-50 text-primary-700">
          <Phone className="h-4 w-4" aria-hidden />
        </span>
      </div>

      <div className="flex-1 space-y-2 px-4 py-4 text-[12px]">
        <div data-a className="mx-auto w-fit rounded-full bg-primary-100 px-3 py-1 text-[10px] font-semibold text-primary-800">
          Chat and phone unlocked
        </div>
        <div data-a className="max-w-[78%] rounded-2xl rounded-tl-md bg-white px-3 py-2 text-slate-700 shadow-sm">
          Good morning! I can come by 11am today. Is that okay?
        </div>
        <div data-a className="ml-auto max-w-[78%] rounded-2xl rounded-tr-md bg-primary-600 px-3 py-2 text-white">
          Perfect. I’m at the gate with the silver Camry.
        </div>
        <div data-a className="max-w-[78%] rounded-2xl rounded-tl-md bg-white px-3 py-2 text-slate-700 shadow-sm">
          On my way. I’ll bring the pads with me.
        </div>
        <div data-a className="flex w-fit items-center gap-1 rounded-2xl bg-white px-3 py-2.5 shadow-sm">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-slate-400" />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-slate-200/70 bg-white p-3">
        <div className="flex-1 rounded-full bg-slate-100 px-3 py-2 text-[11px] text-slate-400">Message…</div>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-primary-600 text-white">
          <MessageCircle className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </div>
  )
}

/* 5. Track the job */
const STAGES = [
  { l: 'Quote accepted', t: '9:12 am' },
  { l: 'Mechanic on the way', t: '10:48 am' },
  { l: 'Work in progress', t: '11:05 am' },
  { l: 'Job done', t: '12:20 pm' },
]

export function ScreenTrack() {
  return (
    <div className="flex h-full flex-col">
      <AppBar title="Brake repair" />
      <div className="px-4">
        <div data-a className="rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 p-4 text-white shadow-lg">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary-100">Status</p>
          <p className="mt-1 text-[18px] font-extrabold">Job done</p>
          <p className="mt-1 text-[11px] text-primary-100">Check the work, then pay when you are happy.</p>
        </div>
      </div>
      <ol className="mt-5 space-y-0 px-6">
        {STAGES.map((s, i) => (
          <li key={s.l} data-a className="relative flex gap-3 pb-5 last:pb-0">
            {i < STAGES.length - 1 && <span className="absolute left-[11px] top-6 h-full w-0.5 bg-primary-200" aria-hidden />}
            <span className="relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary-600 text-white ring-4 ring-[#f2f7f4]">
              <Check className="h-3.5 w-3.5" aria-hidden />
            </span>
            <div>
              <p className="text-[12px] font-bold text-slate-900">{s.l}</p>
              <p className="text-[10px] text-slate-500">{s.t}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-auto p-4">
        <div data-a className="flex items-center gap-2 rounded-xl bg-white p-3 text-[11px] text-slate-600 shadow-sm ring-1 ring-slate-100">
          <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden />
          Phone numbers hide again once the job is finished.
        </div>
      </div>
    </div>
  )
}

/* 6. Pay and rate */
export function ScreenPay() {
  return (
    <div className="flex h-full flex-col">
      <AppBar title="Payment" />
      <div className="px-4">
        <div data-a className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
          <p className="text-[11px] text-slate-500">Brake repair · Emeka Auto Works</p>
          <p className="mt-1 text-[26px] font-extrabold tracking-tight text-slate-900">{naira(38500)}</p>
          <div className="mt-3 rounded-xl bg-primary-600 py-2.5 text-center text-[12px] font-bold text-white">Pay securely</div>
          <p className="mt-2 flex items-center justify-center gap-1 text-[10px] text-slate-400">
            <Lock className="h-3 w-3" aria-hidden /> Secured by Paystack
          </p>
        </div>
      </div>

      <div data-a className="mx-4 mt-4 flex items-center gap-3 rounded-2xl bg-primary-50 p-3.5 ring-1 ring-primary-100">
        <CheckCircle2 className="h-8 w-8 shrink-0 text-primary-600" aria-hidden />
        <div>
          <p className="text-[13px] font-bold text-primary-900">Payment confirmed</p>
          <p className="text-[11px] text-primary-700">Receipt saved to your job history</p>
        </div>
      </div>

      <div data-a className="mx-4 mt-4 rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-slate-100">
        <p className="text-[12px] font-bold text-slate-900">How did Emeka do?</p>
        <div className="mt-2 flex justify-center gap-1.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} data-star className="h-6 w-6 fill-accent-500 text-accent-500" aria-hidden />
          ))}
        </div>
        <p className="mt-2 text-[11px] text-slate-500">“Quick, honest, and explained everything.”</p>
      </div>
    </div>
  )
}

/* Mechanic side: job board */
export function ScreenJobBoard() {
  return (
    <div className="flex h-full flex-col">
      <AppBar title="Jobs near you" back={false} />
      <div className="flex-1 space-y-2.5 px-4">
        {[
          { t: 'Brakes squeal when stopping', c: 'Toyota Camry 2015', d: '2.1 km', tag: 'Mechanical' },
          { t: 'Car will not start', c: 'Honda Accord 2012', d: '3.4 km', tag: 'Electrical' },
          { t: 'AC blowing warm air', c: 'Lexus RX 350', d: '5.0 km', tag: 'Other' },
        ].map((j, i) => (
          <div key={j.t} data-a className={`rounded-2xl bg-white p-3 shadow-sm ring-1 ${i === 0 ? 'ring-2 ring-accent-500' : 'ring-slate-100'}`}>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">{j.tag}</span>
              <span className="text-[10px] text-slate-500">{j.d}</span>
            </div>
            <p className="mt-1.5 text-[12px] font-bold text-slate-900">{j.t}</p>
            <p className="text-[11px] text-slate-500">{j.c} · 2 photos</p>
          </div>
        ))}
      </div>
      <div className="p-4">
        <div data-a className="rounded-xl bg-accent-600 py-3 text-center text-[13px] font-bold text-white shadow-lg shadow-accent-600/30">
          Send a quote
        </div>
      </div>
    </div>
  )
}

/* Mechanic side: build a quote */
export function ScreenBuildQuote() {
  return (
    <div className="flex h-full flex-col">
      <AppBar title="Your quote" />
      <div className="flex-1 space-y-2.5 px-4">
        <div data-a className="flex gap-1.5 rounded-xl bg-white p-1 ring-1 ring-slate-100">
          <span className="flex-1 rounded-lg bg-accent-600 py-1.5 text-center text-[11px] font-bold text-white">Repair quote</span>
          <span className="flex-1 py-1.5 text-center text-[11px] font-semibold text-slate-500">Inspection visit</span>
        </div>
        {[
          ['Brake pads (front)', 18000],
          ['Disc skimming', 6500],
          ['Labour', 12000],
          ['Other fees', 2000],
        ].map(([l, v]) => (
          <div key={l as string} data-a className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 text-[12px] shadow-sm ring-1 ring-slate-100">
            <span className="text-slate-600">{l}</span>
            <span className="font-bold text-slate-900">{naira(v as number)}</span>
          </div>
        ))}
        <div data-a className="flex items-center justify-between rounded-xl bg-slate-900 px-3 py-3 text-white">
          <span className="text-[12px] font-semibold">Customer pays</span>
          <span className="text-[16px] font-extrabold">{naira(38500)}</span>
        </div>
      </div>
      <div className="p-4">
        <div data-a className="rounded-xl bg-accent-600 py-3 text-center text-[13px] font-bold text-white">Send quote</div>
      </div>
    </div>
  )
}

/* Mechanic side: wallet */
export function ScreenWallet() {
  return (
    <div className="flex h-full flex-col">
      <AppBar title="Wallet" back={false} />
      <div className="px-4">
        <div data-a className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-white shadow-lg">
          <p className="text-[11px] text-slate-300">Available balance</p>
          <p className="mt-1 text-[26px] font-extrabold tracking-tight">{naira(126400)}</p>
          <div className="mt-3 rounded-xl bg-accent-600 py-2.5 text-center text-[12px] font-bold">Withdraw to bank</div>
        </div>
      </div>
      <p className="px-4 pb-2 pt-5 text-[11px] font-semibold text-slate-500">Recent</p>
      <div className="space-y-2 px-4">
        {[
          ['Clutch repair · Corolla', 30500],
          ['Battery replacement', 21800],
          ['Withdrawal · GTBank', -60000],
        ].map(([l, v]) => (
          <div key={l as string} data-a className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 text-[12px] shadow-sm ring-1 ring-slate-100">
            <span className="text-slate-600">{l}</span>
            <span className={`font-bold ${(v as number) > 0 ? 'text-primary-700' : 'text-slate-900'}`}>
              {(v as number) > 0 ? '+' : '−'}
              {naira(Math.abs(v as number))}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

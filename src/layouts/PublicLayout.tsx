import { useEffect, useLayoutEffect, useState } from 'react'
import { Outlet, Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Menu, X, Mail, Phone, MapPin } from 'lucide-react'
import ChatSupport from '../components/ChatSupport'
import { StoreBadges } from '../marketing/components/StoreBadges'
import { site } from '../marketing/content/site'
import { pages } from '../marketing/content/pages'

const MARKETING_PATHS = new Set(Object.values(pages).map((p) => p.path))
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
import { useRevealOnScroll } from '../marketing/lib/motion'

const NAV = [
  { to: '/for-users', label: 'For drivers' },
  { to: '/for-mechanics', label: 'For mechanics' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/faq', label: 'FAQ' },
]

function dashboardPath(role?: string) {
  if (role === 'ADMIN') return '/admin'
  if (role === 'MECHANIC') return '/mechanic'
  return '/user'
}

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white ring-1 ring-slate-200/80 shadow-sm overflow-hidden">
        <img src="/brand/mark.png" alt="" className="h-8 w-8 object-contain" width={32} height={32} />
      </span>
      <span className={`text-[1.05rem] font-extrabold tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
        Denicksen <span className="text-primary-600">Auto</span>
      </span>
    </span>
  )
}

export default function PublicLayout() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useRevealOnScroll()

  useEffect(() => {
    setMobileMenuOpen(false)
    if (!location.hash) window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  // Give sign-in and other pages a neutral title. A layout effect runs before the pages' own effects,
  // so usePageMeta and the 404 page still set theirs.
  useIsoLayoutEffect(() => {
    if (!MARKETING_PATHS.has(location.pathname)) document.title = site.name
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
      isActive ? 'text-primary-700 bg-primary-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
    }`

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow"
      >
        Skip to content
      </a>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/70 shadow-[0_1px_12px_-6px_rgba(0,0,0,0.12)]'
            : 'bg-white/0 border-b border-transparent'
        }`}
      >
        <div className="mk-wrap">
          <div className="flex h-[4.5rem] items-center justify-between gap-4">
            <Link to="/" aria-label="Denicksen Auto home">
              <BrandMark />
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
              {NAV.map((n) => (
                <NavLink key={n.to} to={n.to} className={linkClass}>
                  {n.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-2">
              {isAuthenticated ? (
                <>
                  <button onClick={handleLogout} className="px-3.5 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 rounded-lg">
                    Log out
                  </button>
                  <Link to={dashboardPath(user?.role)} className="btn-gradient px-5 py-2.5 text-sm">
                    Dashboard
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/login" className="px-3.5 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 rounded-lg">
                    Log in
                  </Link>
                  <Link to="/app" className="btn-gradient px-5 py-2.5 text-sm">
                    Get the app
                  </Link>
                </>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="lg:hidden p-2.5 -mr-2 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white pb-6">
            <nav className="mk-wrap pt-3 flex flex-col gap-1" aria-label="Main">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-base font-semibold ${isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-700 hover:bg-slate-50'}`
                  }
                >
                  {n.label}
                </NavLink>
              ))}
              <div className="my-2 border-t border-slate-100" />
              {isAuthenticated ? (
                <>
                  <Link to={dashboardPath(user?.role)} className="px-4 py-3 rounded-xl font-semibold text-primary-700 bg-primary-50">
                    Dashboard
                  </Link>
                  <button onClick={handleLogout} className="text-left px-4 py-3 rounded-xl font-semibold text-slate-700 hover:bg-slate-50">
                    Log out
                  </button>
                </>
              ) : (
                <Link to="/login" className="px-4 py-3 rounded-xl font-semibold text-slate-700 hover:bg-slate-50">
                  Log in
                </Link>
              )}
              <StoreBadges size="sm" className="px-4 pt-3" />
            </nav>
          </div>
        )}
      </header>

      <main id="main" className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-slate-950 text-slate-300">
        <div className="mk-wrap py-16 md:py-20">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <Link to="/" aria-label="Denicksen Auto home">
                <BrandMark light />
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
                Find verified mechanics near you, compare itemised quotes in naira, and pay securely, all in one app.
              </p>
              <StoreBadges size="sm" tone="light" className="mt-6" />
            </div>
            <FooterCol
              title="Product"
              links={[
                ['/for-users', 'For drivers'],
                ['/for-mechanics', 'For mechanics'],
                ['/pricing', 'How pricing works'],
                ['/app', 'Get the app'],
              ]}
            />
            <FooterCol
              title="Company"
              links={[
                ['/about', 'About us'],
                ['/faq', 'FAQ'],
                ['/contact', 'Contact'],
                ['/privacy', 'Privacy policy'],
                ['/terms', 'Terms of use'],
              ]}
            />
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Talk to us</h2>
              <ul className="mt-5 space-y-3.5 text-sm">
                <li>
                  <a href={site.phoneHref} className="inline-flex items-center gap-2.5 hover:text-white">
                    <Phone className="h-4 w-4 text-primary-400" aria-hidden />
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 hover:text-white">
                    <Mail className="h-4 w-4 text-primary-400" aria-hidden />
                    {site.email}
                  </a>
                </li>
                <li className="inline-flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-primary-400" aria-hidden />
                  {site.city}
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {site.company}. All rights reserved.
            </p>
            <p>Payments are processed securely by Paystack.</p>
          </div>
        </div>
      </footer>
      <ChatSupport />
    </div>
  )
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map(([to, label]) => (
          <li key={to}>
            <Link to={to} className="hover:text-white transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

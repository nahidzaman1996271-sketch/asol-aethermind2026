import { NavLink, Outlet, Link } from 'react-router-dom'
import { Home, ScanLine, ShieldCheck, Tag, Bell, LogOut } from 'lucide-react'
import { Logo, LangToggle } from './ui.jsx'
import { useT, usePick } from '../lib/lang.jsx'
import { farmer } from '../data/mock.js'

export default function AppShell() {
  const t = useT()
  const pick = usePick()
  const nav = [
    { to: '/app', end: true, icon: Home, label: t('Home', 'হোম') },
    { to: '/app/scan', icon: ScanLine, label: t('Leaf scan', 'পাতা স্ক্যান') },
    { to: '/app/verify', icon: ShieldCheck, label: t('Verify', 'যাচাই') },
    { to: '/pricing', icon: Tag, label: t('Plans', 'প্ল্যান') },
  ]

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[240px_1fr]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh flex-col justify-between bg-leaf-950 p-5 text-white lg:flex">
        <div>
          <Logo light />
          <nav className="mt-10 space-y-1" aria-label="App">
            {nav.map(({ to, end, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    isActive ? 'bg-white text-leaf-900' : 'text-leaf-100 hover:bg-white/10'
                  }`
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="space-y-4">
          <div className="rounded-xl bg-white/5 p-3 text-xs text-leaf-100">
            <p className="font-semibold text-white">{pick(farmer.name)}</p>
            <p className="opacity-80">{pick(farmer.village)}</p>
          </div>
          <Link to="/" className="flex items-center gap-2 text-xs text-leaf-200 hover:text-white">
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" /> {t('Log out (demo)', 'লগ আউট (ডেমো)')}
          </Link>
        </div>
      </aside>

      <div className="flex min-h-dvh flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-soil-200 bg-soil-50/90 px-4 py-3 backdrop-blur lg:px-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <p className="hidden text-xs font-semibold text-soil-700 lg:block">
            {t('Prototype · all data is mock', 'প্রোটোটাইপ · সব তথ্য নমুনা')}
          </p>
          <div className="flex items-center gap-3">
            <LangToggle />
            <button type="button" className="relative rounded-full p-2 hover:bg-leaf-100" aria-label={t('Alerts', 'সতর্কতা')}>
              <Bell className="h-5 w-5 text-leaf-900" aria-hidden="true" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 pb-28 pt-5 lg:px-8 lg:pb-10">
          <Outlet />
        </main>

        {/* Mobile bottom nav */}
        <nav
          className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-soil-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
          aria-label="App"
        >
          {nav.map(({ to, end, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold ${isActive ? 'text-leaf-800' : 'text-soil-700/70'}`
              }
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}

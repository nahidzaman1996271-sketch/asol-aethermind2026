import { NavLink, Outlet, Link } from 'react-router-dom'
import { Home, ScanLine, ShieldCheck, Tag, Bell, LogOut } from 'lucide-react'
import { Logo, LangToggle } from './ui.jsx'
import { useT, usePick } from '../lib/lang.jsx'
import { farmer } from '../data/mock.js'

const ICON = { className: 'h-[18px] w-[18px] shrink-0', strokeWidth: 1.5, 'aria-hidden': true }

export default function AppShell() {
  const t = useT()
  const pick = usePick()
  const nav = [
    { to: '/app', end: true, icon: Home, label: t('Home', 'হোম') },
    { to: '/app/scan', icon: ScanLine, label: t('Crop doctor', 'ফসলের ডাক্তার') },
    { to: '/app/verify', icon: ShieldCheck, label: t('Verify a pack', 'প্যাক যাচাই') },
    { to: '/pricing', icon: Tag, label: t('Plans', 'প্ল্যান') },
  ]

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[248px_1fr]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line bg-card px-4 py-5 lg:flex">
        <Logo className="px-2" />
        <nav className="mt-8 flex flex-col gap-0.5" aria-label="App">
          {nav.map(({ to, end, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex h-9 items-center gap-2.5 rounded-lg px-2 text-[14px] transition-colors duration-150 ${
                  isActive ? 'bg-raised text-fg' : 'text-fg2 hover:bg-raised/60 hover:text-fg'
                }`
              }
            >
              <Icon {...ICON} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto space-y-3 border-t border-line pt-4">
          <div className="px-2">
            <p className="text-[14px] text-fg">{pick(farmer.name)}</p>
            <p className="text-[12px] text-fg3">{pick(farmer.village)}</p>
          </div>
          <Link to="/" className="flex h-9 items-center gap-2.5 rounded-lg px-2 text-[14px] text-fg2 transition-colors duration-150 hover:bg-raised/60 hover:text-fg">
            <LogOut {...ICON} /> {t('Log out', 'লগ আউট')}
          </Link>
        </div>
      </aside>

      <div className="flex min-h-dvh flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-line bg-page/95 px-4 backdrop-blur-sm lg:px-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <p className="code hidden text-[12px] text-fg3 lg:block">{t('prototype · all data is mock', 'প্রোটোটাইপ · সব তথ্য নমুনা')}</p>
          <div className="flex items-center gap-2">
            <LangToggle />
            <button
              type="button"
              className="relative grid h-8 w-8 place-items-center rounded-lg text-fg2 transition-colors duration-150 hover:bg-raised hover:text-fg"
              aria-label={t('Alerts, 2 new', 'সতর্কতা, ২টি নতুন')}
            >
              <Bell {...ICON} />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-alert" />
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-12">
          <Outlet />
        </main>

        {/* Mobile tab bar */}
        <nav
          className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] lg:hidden"
          aria-label="App"
        >
          {nav.map(({ to, end, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-2.5 text-[11px] transition-colors duration-150 ${isActive ? 'text-moss' : 'text-fg3'}`
              }
            >
              <Icon {...ICON} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}

import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Logo, LangToggle } from './ui.jsx'
import { useT } from '../lib/lang.jsx'

// HashRouter uses the URL hash for routes, so in-page anchors scroll by id instead.
function SectionLink({ id, children }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const go = () => {
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    if (pathname === '/') scroll()
    else {
      navigate('/')
      setTimeout(scroll, 60)
    }
  }
  return (
    <button type="button" onClick={go} className="hover:text-leaf-800">
      {children}
    </button>
  )
}

export function PublicNav() {
  const t = useT()
  return (
    <header className="sticky top-0 z-30 border-b border-soil-200/70 bg-soil-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-semibold text-soil-700 md:flex" aria-label="Main">
          <SectionLink id="how">{t('How it works', 'কীভাবে কাজ করে')}</SectionLink>
          <SectionLink id="network">{t('Dealer network', 'বিক্রেতা নেটওয়ার্ক')}</SectionLink>
          <Link to="/pricing" className="hover:text-leaf-800">{t('Pricing', 'মূল্য')}</Link>
        </nav>
        <div className="flex items-center gap-2">
          <LangToggle />
          <Link
            to="/login"
            className="hidden rounded-full bg-leaf-900 px-4 py-2 text-sm font-semibold text-white hover:bg-leaf-800 sm:inline-flex"
          >
            {t('Try the demo', 'ডেমো দেখুন')}
          </Link>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  const t = useT()
  return (
    <footer className="bg-leaf-950 text-leaf-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-3 text-sm opacity-80">
            {t('Verified inputs + a free crop doctor for every Bangladeshi farmer.', 'প্রতিটি কৃষকের জন্য যাচাইকৃত উপকরণ + বিনামূল্যে ফসলের ডাক্তার।')}
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">{t('About this prototype', 'এই প্রোটোটাইপ সম্পর্কে')}</p>
          <p className="mt-2 opacity-80">
            {t(
              'Static frontend for Aethermind 2026, Round 1. Every number, dealer, brand and result inside the app is mock data. There is no backend and no AI in this build.',
              'অ্যাথারমাইন্ড ২০২৬, রাউন্ড ১-এর স্ট্যাটিক ফ্রন্টএন্ড। অ্যাপের সব সংখ্যা, বিক্রেতা, ব্র্যান্ড ও ফলাফল নমুনা তথ্য। এই সংস্করণে কোনো ব্যাকএন্ড বা এআই নেই।',
            )}
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">Team Candy Crush · AM26-0206</p>
          <p className="mt-2 opacity-80">Aethermind 2026 · BUCC</p>
          <p className="mt-2 opacity-60">MIT License</p>
        </div>
      </div>
    </footer>
  )
}

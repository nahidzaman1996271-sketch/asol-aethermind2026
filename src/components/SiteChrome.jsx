import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Logo, LangToggle, btn } from './ui.jsx'
import { useT } from '../lib/lang.jsx'
import { photos } from '../data/mock.js'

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
    <button type="button" onClick={go} className="transition-colors duration-150 hover:text-fg">
      {children}
    </button>
  )
}

export function PublicNav() {
  const t = useT()
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Logo />
        <nav className="hidden items-center gap-8 text-[14px] text-fg2 md:flex" aria-label="Main">
          <SectionLink id="how">{t('How it works', 'কীভাবে কাজ করে')}</SectionLink>
          <SectionLink id="network">{t('Dealer network', 'বিক্রেতা নেটওয়ার্ক')}</SectionLink>
          <Link to="/pricing" className="transition-colors duration-150 hover:text-fg">
            {t('Pricing', 'মূল্য')}
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <LangToggle />
          <span className="hidden sm:block">
            <Link to="/login" className={`${btn.primary} h-9 px-4 text-[14px]`}>
              {t('Try the demo', 'ডেমো দেখুন')}
            </Link>
          </span>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  const t = useT()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 text-[14px] md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-fg2">
            {t('Genuine inputs and a free crop doctor for farmers in Bangladesh', 'বাংলাদেশের কৃষকের জন্য আসল উপকরণ ও বিনামূল্যে ফসলের ডাক্তার')}
          </p>
        </div>
        <div>
          <p className="font-medium text-fg">{t('About this prototype', 'এই প্রোটোটাইপ সম্পর্কে')}</p>
          <p className="mt-2 text-fg2">
            {t(
              'Static frontend for Aethermind 2026, Round 1. Every dealer, brand, code and result inside the app is mock data. There is no backend and no AI in this build.',
              'অ্যাথারমাইন্ড ২০২৬, রাউন্ড ১-এর স্ট্যাটিক ফ্রন্টএন্ড। অ্যাপের সব বিক্রেতা, ব্র্যান্ড, কোড ও ফলাফল নমুনা তথ্য। এই সংস্করণে কোনো ব্যাকএন্ড বা এআই নেই।',
            )}
          </p>
        </div>
        <div>
          <p className="font-medium text-fg">Team Candy Crush · <span className="code">AM26-0206</span></p>
          <p className="mt-2 text-fg2">Aethermind 2026 · BUCC · MIT License</p>
          <div className="mt-4 space-y-1">
            {Object.values(photos).map((p) => (
              <p key={p.src} className="text-[12px] leading-4 text-fg3">
                {p.credit}
              </p>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

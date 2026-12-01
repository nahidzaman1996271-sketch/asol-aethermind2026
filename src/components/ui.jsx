import { Link } from 'react-router-dom'
import { FlaskConical } from 'lucide-react'
import { useLang, useT } from '../lib/lang.jsx'

export function Logo({ light = false, className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`} aria-label="Fosholi home">
      <svg viewBox="0 0 64 64" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill={light ? '#fef3c7' : '#14532d'} />
        <path d="M32 50V26" stroke={light ? '#14532d' : '#fef3c7'} strokeWidth="4" strokeLinecap="round" />
        <path d="M32 34c-10 0-15-7-15-16 9 0 15 5 15 16z" fill="#86efac" />
        <path d="M32 28c0-9 6-15 16-15 0 10-6 15-16 15z" fill="#fbbf24" />
        <circle cx="46" cy="46" r="9" fill="#fbbf24" />
        <path d="m42 46 3 3 5-6" stroke="#14532d" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-leaf-900'}`}>
        Fosholi <span className="bn font-semibold text-haldi-500">ফসলি</span>
      </span>
    </Link>
  )
}

export function LangToggle({ dark = false }) {
  const { lang, setLang } = useLang()
  const base = dark ? 'bg-white/10 text-white' : 'bg-leaf-100 text-leaf-900'
  return (
    <div className={`inline-flex rounded-full p-0.5 text-xs font-semibold ${base}`} role="group" aria-label="Language">
      {[
        ['en', 'EN'],
        ['bn', 'বাংলা'],
      ].map(([code, label]) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-3 py-1 transition ${
            lang === code ? (dark ? 'bg-white text-leaf-900' : 'bg-leaf-900 text-white') : 'opacity-80 hover:opacity-100'
          } ${code === 'bn' ? 'bn' : ''}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

/** Small tag that marks any result as pre-written demo output. */
export function MockBadge({ className = '' }) {
  const t = useT()
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-dashed border-haldi-500 bg-haldi-50 px-2 py-0.5 text-[11px] font-semibold text-haldi-600 ${className}`}
      title="This prototype has no AI or backend. The result is a hard-coded example."
    >
      <FlaskConical className="h-3 w-3" aria-hidden="true" />
      {t('Demo · mock output', 'ডেমো · নমুনা ফলাফল')}
    </span>
  )
}

export function Card({ className = '', children }) {
  return <div className={`rounded-2xl border border-soil-200 bg-white p-4 shadow-sm sm:p-5 ${className}`}>{children}</div>
}

export function Pill({ tone = 'ok', children }) {
  const tones = {
    ok: 'bg-leaf-100 text-leaf-800',
    warn: 'bg-haldi-100 text-haldi-600',
    danger: 'bg-red-100 text-red-700',
    muted: 'bg-soil-100 text-soil-700',
  }
  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${tones[tone]}`}>{children}</span>
}

export function bnDigits(value) {
  return String(value).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d])
}

/** Number formatted for the current language. */
export function useNum() {
  const { lang } = useLang()
  return (n) => {
    const s = typeof n === 'number' ? n.toLocaleString('en-IN') : String(n)
    return lang === 'bn' ? bnDigits(s) : s
  }
}

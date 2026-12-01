import { Link } from 'react-router-dom'
import { useLang, useT } from '../lib/lang.jsx'

/** Flat mark: a seed-head inside a seal. One colour, no gradient. */
export function Mark({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="var(--color-moss)" />
      <path d="M12 18V9" stroke="var(--color-card)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 12c-2.6 0-4-1.8-4-4.2 2.4 0 4 1.4 4 4.2zM12 10.4c0-2.4 1.5-4 4-4 0 2.6-1.5 4-4 4z" fill="var(--color-card)" />
    </svg>
  )
}

export function Logo({ className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`} aria-label="Asol home">
      <Mark />
      <span className="text-[17px] font-semibold leading-none text-fg">
        Asol <span className="bn font-medium text-fg2">আসল</span>
      </span>
    </Link>
  )
}

export function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <div className="inline-flex h-8 items-center rounded-lg border border-line bg-card p-0.5 text-[13px]" role="group" aria-label="Language">
      {[
        ['en', 'EN'],
        ['bn', 'বাংলা'],
      ].map(([code, label]) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`h-7 rounded-md px-2.5 transition-colors duration-150 ${code === 'bn' ? 'bn' : ''} ${
            lang === code ? 'bg-raised text-fg' : 'text-fg3 hover:text-fg'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

/** Marks any result as a pre-written example. Required by the Round 1 rules. */
export function MockBadge({ className = '' }) {
  const t = useT()
  return (
    <span
      className={`code inline-flex items-center rounded border border-dashed border-line px-1.5 py-0.5 text-[11px] text-fg3 ${className}`}
      title="This prototype has no AI or backend. The result is a hard-coded example."
    >
      {t('mock output', 'নমুনা ফলাফল')}
    </span>
  )
}

/** Card. Pass pad={false} when the content manages its own padding (lists, tables). */
export function Card({ className = '', pad = true, children }) {
  return <div className={`rounded-2xl border border-line bg-card ${pad ? 'p-5' : ''} ${className}`}>{children}</div>
}

export function Dot({ tone = 'muted' }) {
  const c = { ok: 'bg-moss', warn: 'bg-caution', danger: 'bg-alert', muted: 'bg-fg3' }[tone]
  return <span className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${c}`} aria-hidden="true" />
}

export function Tag({ tone = 'muted', children }) {
  const tones = {
    ok: 'bg-moss-soft text-moss-dark',
    warn: 'bg-caution-soft text-caution',
    danger: 'bg-alert-soft text-alert',
    muted: 'bg-raised text-fg2',
  }
  return <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[12px] ${tones[tone]}`}>{children}</span>
}

export const btn = {
  primary:
    'inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-moss px-5 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-moss-dark active:scale-[0.98] disabled:opacity-40',
  secondary:
    'inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-line bg-card px-5 text-[15px] font-medium text-fg transition-colors duration-150 hover:bg-raised active:scale-[0.98]',
  quiet: 'inline-flex items-center gap-1.5 text-[14px] text-fg2 transition-colors duration-150 hover:text-fg',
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

export function PhotoCredit({ children, className = '' }) {
  return <p className={`text-[11px] leading-4 text-fg3 ${className}`}>{children}</p>
}

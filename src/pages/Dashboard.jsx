import { Link } from 'react-router-dom'
import {
  ScanLine,
  ShieldCheck,
  Sun,
  CloudRain,
  Cloud,
  Droplets,
  AlertTriangle,
  ShieldAlert,
  MapPin,
  Star,
  ChevronRight,
  Wallet,
  Clock,
} from 'lucide-react'
import { Card, MockBadge, Pill, useNum } from '../components/ui.jsx'
import { useT, usePick } from '../lib/lang.jsx'
import { farmer, weather, sprayWindow, alerts, recentScans, dealers, districtRisk } from '../data/mock.js'

const WEATHER_ICON = { sun: Sun, rain: CloudRain, cloud: Cloud }
const RISK_COLOR = ['#dcfce7', '#fde68a', '#fbbf24', '#dc2626']

function RiskMap() {
  const t = useT()
  return (
    <Card>
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-leaf-950">{t('Blast reports nearby', 'আশেপাশে ব্লাস্টের রিপোর্ট')}</h2>
        <MockBadge />
      </div>
      {/* Static illustrative SVG. No map tiles, no network. */}
      <svg viewBox="0 0 140 190" className="mx-auto mt-3 h-56 w-full" role="img" aria-label={t('Illustrative district risk map', 'জেলাভিত্তিক ঝুঁকির নমুনা ম্যাপ')}>
        <path d="M10 15 L120 10 L135 60 L125 120 L130 180 L40 185 L8 140 L15 80 Z" fill="#f3ede3" stroke="#e6dccb" />
        {districtRisk.map((d) => (
          <g key={d.id}>
            <circle cx={d.x} cy={d.y} r={d.r === 3 ? 16 : 12} fill={RISK_COLOR[d.r]} stroke="#fff" strokeWidth="2" />
            {d.r === 3 && <circle cx={d.x} cy={d.y} r="22" fill="none" stroke="#dc2626" strokeDasharray="3 3" />}
            <text x={d.x} y={d.y + (d.r === 3 ? 28 : 22)} textAnchor="middle" fontSize="7" fill="#5c4a35" fontWeight="600">
              {d.id}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-soil-700">
        {[t('None', 'নেই'), t('Low', 'কম'), t('Medium', 'মাঝারি'), t('High', 'বেশি')].map((l, i) => (
          <span key={l} className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: RISK_COLOR[i] }} /> {l}
          </span>
        ))}
      </div>
    </Card>
  )
}

export default function Dashboard() {
  const t = useT()
  const pick = usePick()
  const num = useNum()

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-soil-700">{t('Good morning,', 'শুভ সকাল,')}</p>
          <h1 className="text-2xl font-extrabold text-leaf-950 sm:text-3xl">{pick(farmer.name)}</h1>
          <p className="mt-1 flex items-center gap-1 text-sm text-soil-700">
            <MapPin className="h-4 w-4" aria-hidden="true" /> {pick(farmer.village)} · {farmer.crops.map(pick).join(', ')}
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-leaf-900 px-4 py-3 text-white">
          <Wallet className="h-5 w-5 text-haldi-400" aria-hidden="true" />
          <div>
            <p className="text-[11px] opacity-80">{t('Saved this season (est.)', 'এই মৌসুমে সাশ্রয় (আনুমানিক)')}</p>
            <p className="text-lg font-extrabold">৳{num(farmer.savedThisSeason)}</p>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Link to="/app/scan" className="group flex items-center gap-4 rounded-3xl bg-haldi-400 p-5 text-leaf-950 transition hover:bg-haldi-500">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/50">
            <ScanLine className="h-7 w-7" aria-hidden="true" />
          </span>
          <span className="flex-1">
            <span className="block text-lg font-extrabold">{t('Scan a sick leaf', 'অসুস্থ পাতা স্ক্যান')}</span>
            <span className="block text-sm opacity-80">{t('Free diagnosis in Bangla', 'বাংলায় বিনামূল্যে রোগ নির্ণয়')}</span>
          </span>
          <ChevronRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden="true" />
        </Link>
        <Link to="/app/verify" className="group flex items-center gap-4 rounded-3xl bg-leaf-900 p-5 text-white transition hover:bg-leaf-800">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10">
            <ShieldCheck className="h-7 w-7 text-haldi-400" aria-hidden="true" />
          </span>
          <span className="flex-1">
            <span className="block text-lg font-extrabold">{t('Verify a product', 'পণ্য যাচাই করুন')}</span>
            <span className="block text-sm opacity-80">{t('Scan the code before you pay', 'দাম দেওয়ার আগে কোড স্ক্যান করুন')}</span>
          </span>
          <ChevronRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {/* Alerts */}
          <Card>
            <h2 className="font-bold text-leaf-950">{t('Alerts for your area', 'আপনার এলাকার সতর্কতা')}</h2>
            <ul className="mt-3 space-y-3">
              {alerts.map((a) => {
                const Icon = a.level === 'danger' ? ShieldAlert : AlertTriangle
                return (
                  <li
                    key={a.time.en}
                    className={`flex gap-3 rounded-2xl p-3 ${a.level === 'danger' ? 'bg-red-50 ring-1 ring-red-200' : 'bg-haldi-50 ring-1 ring-haldi-200'}`}
                  >
                    <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${a.level === 'danger' ? 'text-red-600' : 'text-haldi-600'}`} aria-hidden="true" />
                    <div className="flex-1">
                      <p className="text-sm font-bold">{pick(a.title)}</p>
                      <p className="text-sm text-soil-700">{pick(a.body)}</p>
                    </div>
                    <span className="shrink-0 text-[11px] text-soil-700/70">{pick(a.time)}</span>
                  </li>
                )
              })}
            </ul>
          </Card>

          {/* Weather + spray window */}
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bold text-leaf-950">{t('Weather & spray window', 'আবহাওয়া ও স্প্রে-সময়')}</h2>
              <MockBadge />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {weather.map((w) => {
                const Icon = WEATHER_ICON[w.icon]
                return (
                  <div key={w.day.en} className={`rounded-2xl p-3 text-center ${w.rain > 50 ? 'bg-sky-50' : 'bg-soil-100'}`}>
                    <p className="text-xs font-semibold text-soil-700">{pick(w.day)}</p>
                    <Icon className={`mx-auto my-2 h-6 w-6 ${w.icon === 'sun' ? 'text-haldi-500' : 'text-sky-600'}`} aria-hidden="true" />
                    <p className="text-sm font-bold">{num(w.temp)}°</p>
                    <p className="flex items-center justify-center gap-0.5 text-[11px] text-sky-700">
                      <Droplets className="h-3 w-3" aria-hidden="true" />
                      {num(w.rain)}%
                    </p>
                  </div>
                )
              })}
            </div>
            <div className="mt-4 flex gap-3 rounded-2xl bg-leaf-50 p-4 ring-1 ring-leaf-200">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-leaf-700" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-leaf-900">
                  {t('Best time to spray:', 'স্প্রে করার সেরা সময়:')} {pick(sprayWindow.when)}
                </p>
                <p className="text-sm text-soil-700">{pick(sprayWindow.why)}</p>
              </div>
            </div>
          </Card>

          {/* Recent scans */}
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-leaf-950">{t('Your recent scans', 'আপনার সাম্প্রতিক স্ক্যান')}</h2>
              <Link to="/app/scan" className="text-sm font-semibold text-leaf-700">{t('New scan', 'নতুন স্ক্যান')}</Link>
            </div>
            <ul className="mt-3 divide-y divide-soil-100">
              {recentScans.map((s) => (
                <li key={s.date.en} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-semibold">{pick(s.crop)}</p>
                    <p className="text-xs text-soil-700/80">{pick(s.date)}</p>
                  </div>
                  <Pill tone={s.tone}>{pick(s.result)}</Pill>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="space-y-5">
          {/* Dealers */}
          <Card>
            <h2 className="font-bold text-leaf-950">{t('Verified dealers near you', 'কাছের যাচাইকৃত বিক্রেতা')}</h2>
            <ul className="mt-3 space-y-3">
              {dealers.map((d) => (
                <li key={d.id} className="rounded-2xl border border-soil-200 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="flex items-center gap-1 text-sm font-bold">
                        {pick(d.name)} <ShieldCheck className="h-4 w-4 text-leaf-600" aria-label={t('Verified', 'যাচাইকৃত')} />
                      </p>
                      <p className="text-xs text-soil-700">
                        {pick(d.place)} · {num(d.km)} {t('km', 'কিমি')}
                      </p>
                    </div>
                    <span className="flex items-center gap-0.5 text-xs font-semibold text-haldi-600">
                      <Star className="h-3.5 w-3.5 fill-haldi-400 text-haldi-400" aria-hidden="true" />
                      {num(d.rating)}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px]">
                    <span className="text-soil-700/80">{pick(d.since)}</span>
                    <Pill tone={d.stock ? 'ok' : 'muted'}>{d.stock ? t('Tricyclazole in stock', 'ট্রাইসাইক্লাজোল আছে') : t('Out of stock', 'স্টক নেই')}</Pill>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
          <RiskMap />
        </div>
      </div>
    </div>
  )
}

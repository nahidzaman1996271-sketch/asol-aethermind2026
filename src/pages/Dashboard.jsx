import { Link } from 'react-router-dom'
import { ScanLine, ShieldCheck, Sun, CloudRain, Cloud, MapPin, ChevronRight, Star } from 'lucide-react'
import { Card, MockBadge, Dot, Tag, useNum } from '../components/ui.jsx'
import { useT, usePick, useLang } from '../lib/lang.jsx'
import { farmer, weather, sprayWindow, alerts, recentScans, dealers, photos } from '../data/mock.js'
import { nwDistricts, nwMap, shibganj } from '../data/nwDistricts.js'

const ICON = { strokeWidth: 1.5, 'aria-hidden': true }
const WEATHER_ICON = { sun: Sun, rain: CloudRain, cloud: Cloud }
// Neutral steps for low risk; the alert colour only for the district that matters
const RISK_FILL = ['#f1ece3', '#e3dacb', '#cdbfa8', '#c9493c']
const RISK_LABEL = [
  ['None', 'নেই'],
  ['Low', 'কম'],
  ['Medium', 'মাঝারি'],
  ['High', 'বেশি'],
]

function SectionTitle({ children, aside }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-[15px] font-medium text-fg">{children}</h2>
      {aside}
    </div>
  )
}

function RiskMap() {
  const t = useT()
  const lang = useLang().lang
  return (
    <Card pad={false}>
      <div className="px-5 pt-5">
        <SectionTitle aside={<MockBadge />}>{t('Blast reports this week', 'এই সপ্তাহে ব্লাস্টের রিপোর্ট')}</SectionTitle>
        <p className="mt-1 text-[13px] text-fg2">{t('Rajshahi and Rangpur divisions', 'রাজশাহী ও রংপুর বিভাগ')}</p>
      </div>

      {/* Real district borders (geoBoundaries), drawn as static SVG. Report counts are mock. */}
      <svg
        viewBox={`-6 -6 ${nwMap.width + 12} ${nwMap.height + 12}`}
        className="mx-auto mt-3 block h-[340px] w-auto"
        role="img"
        aria-label={t('Map of north-west districts, Bogura has the most blast reports', 'উত্তর-পশ্চিমের জেলার ম্যাপ, বগুড়ায় সবচেয়ে বেশি ব্লাস্ট রিপোর্ট')}
      >
        {nwDistricts.map((d) => (
          <path key={d.name} d={d.d} fill={RISK_FILL[d.risk]} stroke="#fdfbf7" strokeWidth="1.2" strokeLinejoin="round" />
        ))}
        {nwDistricts.map((d) => (
          <text
            key={d.name}
            x={d.cx}
            y={d.cy}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={d.risk === 3 ? 14 : 11}
            fill={d.risk === 3 ? '#ffffff' : '#5e554a'}
            className={lang === 'bn' ? 'bn' : ''}
          >
            {lang === 'bn' ? d.bn : d.name.replace('Chapai ', '')}
          </text>
        ))}
        {/* The farmer's own upazila */}
        <circle cx={shibganj.x} cy={shibganj.y} r="4.5" fill="#fdfbf7" stroke="#1f1b16" strokeWidth="1.5" />
        <text x={shibganj.x} y={shibganj.y + 16} textAnchor="middle" fontSize="11" fill="#ffffff" className={lang === 'bn' ? 'bn' : ''}>
          {t('You', 'আপনি')}
        </text>
      </svg>

      <div className="flex flex-wrap gap-x-4 gap-y-1 px-5 text-[12px] text-fg2">
        {RISK_LABEL.map(([en, bn], i) => (
          <span key={en} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-line" style={{ background: RISK_FILL[i] }} />
            {t(en, bn)}
          </span>
        ))}
      </div>

      {/* Latest report, with the real photo the farmer sent */}
      <div className="mt-4 flex items-center gap-3 border-t border-line px-5 py-4">
        <img src={photos.blast.src} alt={t('Photo from the latest report', 'সর্বশেষ রিপোর্টের ছবি')} className="h-14 w-14 shrink-0 rounded-[10px] object-cover" width="56" height="56" />
        <div className="min-w-0 flex-1">
          <p className="text-[14px] text-fg">{t('Latest: node blast near Shibganj', 'সর্বশেষ: শিবগঞ্জের কাছে গিঁট ব্লাস্ট')}</p>
          <p className="text-[13px] text-fg2">{t('38 farms reported in Bogura this week', 'এই সপ্তাহে বগুড়ায় ৩৮টি খামারের রিপোর্ট')}</p>
        </div>
        <span className="shrink-0 text-[12px] text-fg3">{t('2 h ago', '২ ঘণ্টা আগে')}</span>
      </div>
      <p className="border-t border-line px-5 py-3 text-[11px] leading-4 text-fg3">
        {t('Borders: geoBoundaries (BBS, OCHA), CC BY 3.0 IGO.', 'সীমানা: geoBoundaries (BBS, OCHA), CC BY 3.0 IGO।')} {photos.blast.credit}
      </p>
    </Card>
  )
}

export default function Dashboard() {
  const t = useT()
  const pick = usePick()
  const num = useNum()

  const stats = [
    { label: t('Saved this season', 'এই মৌসুমে সাশ্রয়'), value: `৳${num(farmer.savedThisSeason)}`, note: t('vs. last Boro, estimated', 'গত বোরোর তুলনায়, আনুমানিক') },
    { label: t('Packs checked', 'যাচাই করা প্যাক'), value: num(6), note: t('1 suspect, not bought', '১টি সন্দেহজনক, কেনা হয়নি') },
    { label: t('Crop scans', 'ফসল স্ক্যান'), value: num(3), note: t('Last on 28 Nov', 'শেষ ২৮ নভেম্বর') },
  ]

  return (
    <div className="rise mx-auto max-w-6xl">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-medium leading-tight">{t('Today in Shibganj', 'আজ শিবগঞ্জে')}</h1>
          <p className="mt-1 flex items-center gap-1.5 text-[14px] text-fg2">
            <MapPin className="h-4 w-4" {...ICON} />
            {pick(farmer.name)} · {farmer.crops.map(pick).join(', ')}
          </p>
        </div>
      </header>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
        {stats.map((s) => (
          <Card key={s.label} pad={false} className="p-3 sm:p-4">
            <p className="text-[12px] text-fg2 sm:text-[13px]">{s.label}</p>
            <p className="num mt-2 text-[22px] font-medium leading-none sm:text-[28px]">{s.value}</p>
            <p className="mt-2 hidden text-[12px] text-fg3 sm:block">{s.note}</p>
          </Card>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {[
          { to: '/app/scan', icon: ScanLine, title: t('Check a sick plant', 'অসুস্থ গাছ পরীক্ষা'), body: t('Free diagnosis in Bangla', 'বাংলায় বিনামূল্যে রোগ নির্ণয়') },
          { to: '/app/verify', icon: ShieldCheck, title: t('Verify a pack', 'প্যাক যাচাই'), body: t('Scan the code before you pay', 'দাম দেওয়ার আগে কোড স্ক্যান') },
        ].map(({ to, icon: Icon, title, body }) => (
          <Link
            key={to}
            to={to}
            className="group flex items-center gap-4 rounded-2xl border border-line bg-card p-4 transition-colors duration-150 hover:bg-raised/50"
          >
            <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-moss-soft text-moss">
              <Icon className="h-5 w-5" {...ICON} />
            </span>
            <span className="flex-1">
              <span className="block text-[15px] font-medium">{title}</span>
              <span className="block text-[13px] text-fg2">{body}</span>
            </span>
            <ChevronRight className="h-4 w-4 text-fg3 transition-colors duration-150 group-hover:text-fg" {...ICON} />
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          {/* Alerts */}
          <Card pad={false}>
            <div className="px-5 pt-5">
              <SectionTitle>{t('Alerts for your area', 'আপনার এলাকার সতর্কতা')}</SectionTitle>
            </div>
            <ul className="mt-3">
              {alerts.map((a) => (
                <li key={a.time.en} className="flex gap-3 border-t border-line px-5 py-4">
                  <span className="pt-2">
                    <Dot tone={a.level === 'danger' ? 'danger' : 'warn'} />
                  </span>
                  <div className="flex-1">
                    <p className="text-[15px] text-fg">{pick(a.title)}</p>
                    <p className="mt-0.5 text-[14px] leading-[1.55] text-fg2">{pick(a.body)}</p>
                  </div>
                  <span className="shrink-0 text-[12px] text-fg3">{pick(a.time)}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Weather + spray window */}
          <Card>
            <SectionTitle aside={<MockBadge />}>{t('Weather and spray window', 'আবহাওয়া ও স্প্রে-সময়')}</SectionTitle>
            <div className="mt-4 grid grid-cols-4 divide-x divide-line rounded-xl border border-line">
              {weather.map((w) => {
                const Icon = WEATHER_ICON[w.icon]
                return (
                  <div key={w.day.en} className="px-3 py-3 text-center">
                    <p className="text-[12px] text-fg3">{pick(w.day)}</p>
                    <Icon className="mx-auto my-2 h-[18px] w-[18px] text-fg2" {...ICON} />
                    <p className="num text-[15px]">{num(w.temp)}°</p>
                    <p className={`num text-[12px] ${w.rain > 50 ? 'text-fg' : 'text-fg3'}`}>
                      {num(w.rain)}% {t('rain', 'বৃষ্টি')}
                    </p>
                  </div>
                )
              })}
            </div>
            <div className="mt-4 rounded-xl bg-moss-soft/70 px-4 py-3">
              <p className="text-[15px] text-fg">
                <span className="text-moss-dark">{t('Spray', 'স্প্রে')}</span> · {pick(sprayWindow.when)}
              </p>
              <p className="mt-0.5 text-[14px] leading-[1.55] text-fg2">{pick(sprayWindow.why)}</p>
            </div>
          </Card>

          {/* Recent scans */}
          <Card pad={false}>
            <div className="px-5 pt-5">
              <SectionTitle
                aside={
                  <Link to="/app/scan" className="text-[14px] text-moss hover:text-moss-dark">
                    {t('New scan', 'নতুন স্ক্যান')}
                  </Link>
                }
              >
                {t('Recent scans', 'সাম্প্রতিক স্ক্যান')}
              </SectionTitle>
            </div>
            <table className="mt-3 w-full text-[14px]">
              <tbody>
                {recentScans.map((s) => (
                  <tr key={s.date.en} className="border-t border-line">
                    <td className="num w-28 px-5 py-3 text-fg3">{pick(s.date)}</td>
                    <td className="py-3 text-fg">{pick(s.crop)}</td>
                    <td className="px-5 py-3 text-right">
                      <Tag tone={s.tone === 'ok' ? 'ok' : 'warn'}>{pick(s.result)}</Tag>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Dealers */}
          <Card pad={false}>
            <div className="px-5 pt-5">
              <SectionTitle>{t('Verified dealers nearby', 'কাছের যাচাইকৃত বিক্রেতা')}</SectionTitle>
            </div>
            <ul className="mt-3">
              {dealers.map((d) => (
                <li key={d.id} className="border-t border-line px-5 py-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-[15px] text-fg">
                      {pick(d.name)}
                      <ShieldCheck className="h-4 w-4 text-moss" strokeWidth={1.5} aria-label={t('Verified', 'যাচাইকৃত')} />
                    </p>
                    <span className="num flex items-center gap-1 text-[13px] text-fg2">
                      <Star className="h-3.5 w-3.5" {...ICON} />
                      {num(d.rating)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] text-fg2">
                    {pick(d.place)} · <span className="num">{num(d.km)}</span> {t('km', 'কিমি')}
                  </p>
                  <p className={`mt-1.5 text-[13px] ${d.stock ? 'text-moss-dark' : 'text-fg3'}`}>
                    {d.stock ? t('Tricyclazole in stock', 'ট্রাইসাইক্লাজোল আছে') : t('Tricyclazole out of stock', 'ট্রাইসাইক্লাজোল নেই')}
                  </p>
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

import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { PublicNav, Footer } from '../components/SiteChrome.jsx'
import { btn } from '../components/ui.jsx'
import { useT, usePick } from '../lib/lang.jsx'
import { plans } from '../data/mock.js'

const ICON = { strokeWidth: 1.5, 'aria-hidden': true }

export default function Pricing() {
  const t = useT()
  const pick = usePick()

  // Planned Year-3 mix; the dealer stream leads, so it alone gets the accent
  const flows = [
    { from: t('Dealers', 'বিক্রেতা'), what: t('Monthly verified listing', 'মাসিক যাচাইকৃত তালিকাভুক্তি'), share: 47, lead: true },
    { from: t('Input companies', 'উপকরণ কোম্পানি'), what: t('Pack codes and referral commission', 'প্যাক কোড ও রেফারেল কমিশন'), share: 41 },
    { from: t('NGOs and MFIs', 'এনজিও ও এমএফআই'), what: t('Per-farmer programme seats', 'কৃষকপ্রতি প্রকল্প সিট'), share: 12 },
  ]

  return (
    <div className="min-h-dvh">
      <PublicNav />

      <section className="mx-auto max-w-6xl px-6 pb-12 pt-20">
        <p className="text-[14px] text-moss">{t('Pricing', 'মূল্য')}</p>
        <h1 className="mt-3 max-w-3xl text-[44px] font-medium leading-[1.08] tracking-[-0.02em]">
          {t('Farmers never pay. The people who profit from trust do.', 'কৃষক কখনো টাকা দেন না। যাদের লাভ বিশ্বাসে, তারা দেন।')}
        </h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-[1.6] text-fg2">
          {t(
            'Dealers get more customers, companies protect their brands from copies, and programmes get results they can measure. These are planned prices for the pilot.',
            'বিক্রেতা পান বেশি ক্রেতা, কোম্পানি নকল থেকে ব্র্যান্ড রক্ষা করে, আর প্রকল্প পায় মাপা যায় এমন ফলাফল। এগুলো পাইলটের পরিকল্পিত দাম।',
          )}
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <div key={p.id} className={`flex flex-col rounded-2xl border bg-card p-6 ${p.featured ? 'border-moss/50 ring-1 ring-moss/20' : 'border-line'}`}>
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-medium">{pick(p.name)}</p>
                {p.featured && <span className="text-[12px] text-moss">{t('Main revenue', 'প্রধান আয়')}</span>}
              </div>
              <p className="num mt-4 text-[32px] font-medium leading-none">{pick(p.price)}</p>
              <p className="mt-2 text-[13px] text-fg3">{pick(p.per)}</p>
              <p className="mt-4 text-[14px] text-fg2">{pick(p.who)}</p>
              <ul className="mt-4 flex-1 space-y-2.5 border-t border-line pt-4">
                {p.features.map((f) => (
                  <li key={f.en} className="flex gap-2.5 text-[14px] leading-[1.5] text-fg">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-fg3" {...ICON} />
                    {pick(f)}
                  </li>
                ))}
              </ul>
              <Link to="/login" className={`${p.featured ? btn.primary : btn.secondary} mt-6 h-10 text-[14px]`}>
                {p.id === 'farmer' ? t('Start free', 'বিনামূল্যে শুরু') : t('Join the pilot', 'পাইলটে যোগ দিন')}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
          <div className="rounded-2xl border border-line bg-card p-6">
            <h2 className="text-[20px] font-medium">{t('Where the money comes from', 'আয় আসে কোথা থেকে')}</h2>
            <p className="mt-1 text-[14px] text-fg2">{t('Planned revenue mix in year 3, not actuals', 'তৃতীয় বছরের পরিকল্পিত আয়ের ভাগ, প্রকৃত নয়')}</p>
            <ul className="mt-6 space-y-5">
              {flows.map((f) => (
                <li key={f.from}>
                  <div className="flex items-baseline justify-between gap-4 text-[14px]">
                    <span className="text-fg">
                      {f.from} <span className="text-fg3">· {f.what}</span>
                    </span>
                    <span className="num text-fg">{f.share}%</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded bg-raised">
                    <div className={`h-full rounded ${f.lead ? 'bg-moss' : 'bg-fg3/45'}`} style={{ width: `${f.share}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-card p-6">
            <h2 className="text-[20px] font-medium">{t('Why a dealer pays ৳499', 'বিক্রেতা কেন ৳৪৯৯ দেন')}</h2>
            <dl className="mt-5 divide-y divide-line text-[14px]">
              {[
                [t('Referred buyers a month', 'মাসে রেফার্ড ক্রেতা'), '12'],
                [t('Spend per buyer', 'ক্রেতাপ্রতি খরচ'), '৳600'],
                [t('Extra sales', 'বাড়তি বিক্রি'), '৳7,200'],
                [t('Dealer margin', 'বিক্রেতার লাভের হার'), '12%'],
                [t('Extra profit a month', 'মাসে বাড়তি লাভ'), '~৳860'],
              ].map(([k, v], i, a) => (
                <div key={k} className="flex justify-between py-2.5">
                  <dt className="text-fg2">{k}</dt>
                  <dd className={`num ${i === a.length - 1 ? 'font-medium text-moss-dark' : 'text-fg'}`}>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[12px] text-fg3">{t('Assumptions to test in the pilot', 'পাইলটে যাচাই করা হবে')}</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

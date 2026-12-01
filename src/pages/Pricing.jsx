import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import { PublicNav, Footer } from '../components/SiteChrome.jsx'
import { useT, usePick } from '../lib/lang.jsx'
import { plans } from '../data/mock.js'

export default function Pricing() {
  const t = useT()
  const pick = usePick()

  const flows = [
    { from: t('Dealers', 'বিক্রেতা'), what: t('Monthly verified listing', 'মাসিক যাচাইকৃত তালিকাভুক্তি'), share: '45%' },
    { from: t('Input companies', 'উপকরণ কোম্পানি'), what: t('Referral commission + pack codes', 'রেফারেল কমিশন + প্যাক কোড'), share: '40%' },
    { from: t('NGOs / MFIs', 'এনজিও / এমএফআই'), what: t('Per-farmer programme seats', 'কৃষকপ্রতি প্রকল্প সিট'), share: '15%' },
  ]

  return (
    <div className="min-h-dvh">
      <PublicNav />
      <section className="grain">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-haldi-600">{t('Pricing', 'মূল্য')}</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-leaf-950">
            {t('Farmers never pay. The people who profit from trust do.', 'কৃষক কখনো টাকা দেন না। যাদের লাভ বিশ্বাসে, তারা দেন।')}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-soil-700">
            {t(
              'Dealers earn more customers, companies protect their brand from copies, and programmes get measurable results.',
              'বিক্রেতা পান বেশি ক্রেতা, কোম্পানি নকল থেকে ব্র্যান্ড রক্ষা করে, আর প্রকল্পগুলো পায় মাপা যায় এমন ফলাফল।',
            )}
          </p>
          <p className="mx-auto mt-3 w-fit rounded-full bg-haldi-100 px-3 py-1 text-xs font-semibold text-haldi-600">
            {t('Planned prices for the pilot. Not yet on sale.', 'পাইলটের পরিকল্পিত দাম। এখনো বিক্রি শুরু হয়নি।')}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-6">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <div
              key={p.id}
              className={`relative flex flex-col rounded-3xl p-6 ${
                p.featured ? 'bg-leaf-900 text-white shadow-xl shadow-leaf-900/20 lg:-translate-y-3' : 'border border-soil-200 bg-white'
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-haldi-400 px-3 py-1 text-xs font-bold text-leaf-950">
                  {t('Main revenue', 'প্রধান আয়')}
                </span>
              )}
              <p className={`text-sm font-bold ${p.featured ? 'text-haldi-400' : 'text-leaf-700'}`}>{pick(p.name)}</p>
              <p className="mt-3 text-3xl font-extrabold">{pick(p.price)}</p>
              <p className={`text-sm ${p.featured ? 'text-leaf-100' : 'text-soil-700'}`}>{pick(p.per)}</p>
              <p className={`mt-3 text-sm font-semibold ${p.featured ? 'text-white' : 'text-soil-900'}`}>{pick(p.who)}</p>
              <ul className="mt-4 flex-1 space-y-2">
                {p.features.map((f) => (
                  <li key={f.en} className="flex gap-2 text-sm">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? 'text-haldi-400' : 'text-leaf-600'}`} aria-hidden="true" />
                    <span className={p.featured ? 'text-leaf-50' : 'text-soil-700'}>{pick(f)}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/login"
                className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold ${
                  p.featured ? 'bg-haldi-400 text-leaf-950 hover:bg-haldi-500' : 'bg-leaf-100 text-leaf-900 hover:bg-leaf-200'
                }`}
              >
                {p.id === 'farmer' ? t('Start free', 'বিনামূল্যে শুরু') : t('Join the pilot', 'পাইলটে যোগ দিন')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 rounded-3xl border border-soil-200 bg-white p-6 md:grid-cols-2 md:p-8">
          <div>
            <h2 className="text-2xl font-extrabold text-leaf-950">{t('Where the money comes from', 'আয় আসে কোথা থেকে')}</h2>
            <p className="mt-2 text-sm text-soil-700">
              {t('Target revenue mix by year 3 (plan, not actuals).', 'তৃতীয় বছরে লক্ষ্য আয়ের ভাগ (পরিকল্পনা, প্রকৃত নয়)।')}
            </p>
            <ul className="mt-5 space-y-4">
              {flows.map((f) => (
                <li key={f.from}>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold">
                      {f.from} <span className="font-normal text-soil-700">· {f.what}</span>
                    </span>
                    <span className="font-bold text-leaf-800">{f.share}</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-soil-100">
                    <div className="h-full rounded-full bg-leaf-600" style={{ width: f.share }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-leaf-50 p-5">
            <h3 className="font-bold text-leaf-950">{t('Why a dealer pays ৳499', 'বিক্রেতা কেন ৳৪৯৯ দেন')}</h3>
            <p className="mt-2 text-sm text-soil-700">
              {t(
                'Illustration: if Fosholi sends a dealer 12 extra customers a month who each spend ৳600, with a 12% margin that is about ৳860 extra profit: more than the fee.',
                'উদাহরণ: ফসলি মাসে ১২ জন নতুন ক্রেতা পাঠালে, প্রত্যেকে ৳৬০০ খরচ করলে, ১২% লাভে প্রায় ৳৮৬০ বাড়তি লাভ: ফির চেয়ে বেশি।',
              )}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                ['12', t('customers / mo', 'ক্রেতা / মাস')],
                ['৳7,200', t('extra sales', 'বাড়তি বিক্রি')],
                ['~৳860', t('extra profit', 'বাড়তি লাভ')],
              ].map(([v, l]) => (
                <div key={l} className="rounded-xl bg-white p-3">
                  <p className="text-lg font-extrabold text-leaf-800">{v}</p>
                  <p className="text-[11px] text-soil-700">{l}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-soil-700/80">{t('Assumptions to be tested in the pilot.', 'পাইলটে অনুমানগুলো যাচাই করা হবে।')}</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

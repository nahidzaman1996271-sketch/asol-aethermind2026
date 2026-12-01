import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { QrCode, ShieldCheck, ShieldAlert, Keyboard, Flag, MapPin, Store, Loader2 } from 'lucide-react'
import { Card, MockBadge, useNum } from '../components/ui.jsx'
import { useT, usePick } from '../lib/lang.jsx'
import { verifyExamples, dealers } from '../data/mock.js'

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4 border-b border-soil-100 py-2 text-sm last:border-0">
      <span className="text-soil-700">{label}</span>
      <span className="text-right font-semibold">{value}</span>
    </div>
  )
}

export default function Verify() {
  const t = useT()
  const pick = usePick()
  const num = useNum()
  const [params] = useSearchParams()
  // ?show=genuine or ?show=suspect opens straight on that demo result
  const preset = ['genuine', 'suspect'].includes(params.get('show')) ? params.get('show') : null
  const [code, setCode] = useState(preset ? verifyExamples[preset].code : '')
  const [state, setState] = useState(preset || 'idle') // idle | checking | genuine | suspect
  const [reported, setReported] = useState(false)

  const check = (which) => {
    const ex = verifyExamples[which]
    setCode(ex.code)
    setReported(false)
    setState('checking')
    setTimeout(() => setState(which), 900)
  }

  const submit = (e) => {
    e.preventDefault()
    // Demo rule: codes starting with FSL are "genuine", anything else is "suspect".
    check(code.trim().toUpperCase().startsWith('FSL') ? 'genuine' : 'suspect')
  }

  const G = verifyExamples.genuine
  const S = verifyExamples.suspect

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold text-leaf-950">{t('Verify before you pay', 'দাম দেওয়ার আগে যাচাই')}</h1>
          <p className="text-sm text-soil-700">
            {t('Scan the code under the scratch panel on the pack, or type it.', 'প্যাকের ঘষা-অংশের নিচের কোড স্ক্যান করুন, অথবা লিখুন।')}
          </p>
        </div>
        <MockBadge />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Card>
          <div className="grid aspect-[4/3] place-items-center rounded-2xl border-2 border-dashed border-leaf-300 bg-leaf-50">
            <div className="text-center">
              <QrCode className="mx-auto h-16 w-16 text-leaf-700" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold text-leaf-900">{t('Point camera at the pack code', 'প্যাকের কোডে ক্যামেরা ধরুন')}</p>
            </div>
          </div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-soil-700/80">{t('Try a demo pack', 'ডেমো প্যাক দিয়ে দেখুন')}</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => check('genuine')} className="rounded-2xl border border-leaf-200 bg-white p-3 text-left hover:border-leaf-500">
              <ShieldCheck className="h-5 w-5 text-leaf-600" aria-hidden="true" />
              <p className="mt-1 text-sm font-bold">{pick(G.product)}</p>
              <p className="font-mono text-[11px] text-soil-700">{G.code}</p>
            </button>
            <button type="button" onClick={() => check('suspect')} className="rounded-2xl border border-red-200 bg-white p-3 text-left hover:border-red-400">
              <ShieldAlert className="h-5 w-5 text-red-600" aria-hidden="true" />
              <p className="mt-1 text-sm font-bold">{pick(S.product)}</p>
              <p className="font-mono text-[11px] text-soil-700">{S.code}</p>
            </button>
          </div>

          <form onSubmit={submit} className="mt-4">
            <label htmlFor="code" className="flex items-center gap-1 text-sm font-semibold">
              <Keyboard className="h-4 w-4" aria-hidden="true" /> {t('Or type the code', 'অথবা কোড লিখুন')}
            </label>
            <div className="mt-1 flex gap-2">
              <input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="FSL-XXXX-XXXX"
                className="w-full rounded-xl border border-soil-200 bg-white px-3 py-2.5 font-mono uppercase outline-none focus:ring-2 focus:ring-leaf-500"
              />
              <button type="submit" disabled={!code} className="rounded-xl bg-leaf-900 px-4 font-semibold text-white disabled:opacity-40">
                {t('Check', 'যাচাই')}
              </button>
            </div>
          </form>
        </Card>

        <div>
          {state === 'idle' && (
            <Card className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShieldCheck className="h-12 w-12 text-leaf-300" aria-hidden="true" />
              <p className="mt-3 font-bold text-leaf-950">{t('Result shows here', 'ফলাফল এখানে দেখাবে')}</p>
              <p className="mt-1 max-w-xs text-sm text-soil-700">
                {t(
                  'We check the code against the maker’s batch list, the registration list, and how many times it was scanned before.',
                  'কোডটি কোম্পানির ব্যাচ তালিকা, নিবন্ধন তালিকা, আর আগে কতবার স্ক্যান হয়েছে তার সাথে মেলানো হয়।',
                )}
              </p>
            </Card>
          )}

          {state === 'checking' && (
            <Card className="flex h-full flex-col items-center justify-center py-12 text-center">
              <Loader2 className="h-10 w-10 animate-spin text-leaf-700" aria-hidden="true" />
              <p className="mt-3 font-mono text-sm">{code}</p>
              <p className="text-sm text-soil-700">{t('Checking…', 'যাচাই হচ্ছে…')}</p>
            </Card>
          )}

          {state === 'genuine' && (
            <div className="space-y-4">
              <div className="rounded-3xl bg-leaf-700 p-5 text-white">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-10 w-10 text-haldi-400" aria-hidden="true" />
                  <div>
                    <p className="text-2xl font-extrabold">{t('Genuine product', 'আসল পণ্য')}</p>
                    <p className="text-sm text-leaf-100">{t('First scan of this code. Safe to buy.', 'এই কোডের প্রথম স্ক্যান। কিনতে পারেন।')}</p>
                  </div>
                </div>
              </div>
              <Card>
                <Row label={t('Product', 'পণ্য')} value={pick(G.product)} />
                <Row label={t('Active ingredient', 'সক্রিয় উপাদান')} value={pick(G.ingredient)} />
                <Row label={t('Maker', 'প্রস্তুতকারক')} value={pick(G.maker)} />
                <Row label={t('Registration no.', 'নিবন্ধন নং')} value={G.reg} />
                <Row label={t('Batch', 'ব্যাচ')} value={G.batch} />
                <Row label={t('Made / expires', 'উৎপাদন / মেয়াদ')} value={`${pick(G.mfg)} / ${pick(G.exp)}`} />
                <Row label={t('Fair price (100 g)', 'ন্যায্য দাম (১০০ গ্রাম)')} value={`৳${num(G.price)}`} />
              </Card>
              <p className="flex items-center gap-2 rounded-2xl bg-leaf-50 p-3 text-sm font-semibold text-leaf-900 ring-1 ring-leaf-200">
                <Store className="h-4 w-4" aria-hidden="true" /> {pick(G.soldBy)}
              </p>
            </div>
          )}

          {state === 'suspect' && (
            <div className="space-y-4">
              <div className="rounded-3xl bg-red-600 p-5 text-white">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="h-10 w-10" aria-hidden="true" />
                  <div>
                    <p className="text-2xl font-extrabold">{t('Suspect: do not buy', 'সন্দেহজনক: কিনবেন না')}</p>
                    <p className="text-sm text-red-100">{pick(S.product)} · {pick(S.ingredient)}</p>
                  </div>
                </div>
              </div>
              <Card>
                <h2 className="font-bold">{t('Why we flagged it', 'কেন সন্দেহজনক')}</h2>
                <ul className="mt-2 space-y-2">
                  {S.reasons.map((r, i) => (
                    <li key={i} className="flex gap-2 text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                      {pick(r)}
                    </li>
                  ))}
                </ul>
                <div className="mt-3">
                  <Row label={t('Maker', 'প্রস্তুতকারক')} value={pick(S.maker)} />
                  <Row label={t('Registration no.', 'নিবন্ধন নং')} value={pick(S.reg)} />
                </div>
              </Card>
              <Card>
                <h2 className="font-bold">{t('Genuine alternative nearby', 'কাছেই আসল বিকল্প')}</h2>
                <p className="mt-1 text-sm text-soil-700">
                  {pick(G.product)} · {pick(G.ingredient)} · ৳{num(G.price)}
                </p>
                <p className="mt-2 flex items-center gap-1 text-sm font-semibold text-leaf-800">
                  <MapPin className="h-4 w-4" aria-hidden="true" /> {pick(dealers[0].name)} · {num(dealers[0].km)} {t('km', 'কিমি')}
                </p>
                <button
                  type="button"
                  onClick={() => setReported(true)}
                  disabled={reported}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-red-600 py-2.5 font-semibold text-red-700 enabled:hover:bg-red-50 disabled:border-leaf-600 disabled:text-leaf-700"
                >
                  <Flag className="h-4 w-4" aria-hidden="true" />
                  {reported
                    ? t('Reported (demo). Thank you!', 'রিপোর্ট হয়েছে (ডেমো)। ধন্যবাদ!')
                    : t('Report this shop anonymously', 'নাম গোপন রেখে দোকানটি রিপোর্ট করুন')}
                </button>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

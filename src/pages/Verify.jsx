import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { QrCode, ShieldCheck, ShieldAlert, Flag, MapPin, Loader2, Check } from 'lucide-react'
import { Card, MockBadge, btn, useNum } from '../components/ui.jsx'
import { useT, usePick } from '../lib/lang.jsx'
import { verifyExamples, dealers } from '../data/mock.js'

const ICON = { strokeWidth: 1.5, 'aria-hidden': true }

/** A row of the pack "label": printed values in mono. */
function LabelRow({ label, value, mono = true }) {
  return (
    <div className="grid grid-cols-[9rem_1fr] gap-4 border-t border-line px-5 py-2.5 text-[14px] first:border-0">
      <span className="text-fg2">{label}</span>
      <span className={`text-right text-fg ${mono ? 'code' : ''}`}>{value}</span>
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
    setCode(verifyExamples[which].code)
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
    <div className="rise mx-auto max-w-6xl">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-medium leading-tight">{t('Verify a pack', 'প্যাক যাচাই')}</h1>
          <p className="mt-1 text-[14px] text-fg2">
            {t('Scan the code under the scratch panel, or type it, before you pay', 'দাম দেওয়ার আগে ঘষা-অংশের নিচের কোড স্ক্যান করুন বা লিখুন')}
          </p>
        </div>
        <MockBadge />
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <Card>
          <div className="grid aspect-[16/9] place-items-center rounded-xl border border-dashed border-fg3/30 bg-raised/50">
            <div className="text-center">
              <QrCode className="mx-auto h-10 w-10 text-fg3" {...ICON} />
              <p className="mt-3 text-[14px] text-fg2">{t('Point the camera at the code on the pack', 'প্যাকের কোডে ক্যামেরা ধরুন')}</p>
            </div>
          </div>

          <form onSubmit={submit} className="mt-5">
            <label htmlFor="code" className="text-[13px] text-fg2">
              {t('Or type the code', 'অথবা কোড লিখুন')}
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="FSL-XXXX-XXXX"
                className="code h-11 w-full rounded-[10px] border border-line bg-card px-3 uppercase text-fg outline-none transition-colors duration-150 focus:border-moss"
              />
              <button type="submit" disabled={!code} className={btn.primary}>
                {t('Check', 'যাচাই')}
              </button>
            </div>
          </form>

          <p className="mt-6 text-[13px] text-fg2">{t('Try a demo pack', 'ডেমো প্যাক দিয়ে দেখুন')}</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[
              ['genuine', G],
              ['suspect', S],
            ].map(([key, ex]) => (
              <button
                key={key}
                type="button"
                onClick={() => check(key)}
                className="rounded-xl border border-line bg-card px-3 py-2.5 text-left transition-colors duration-150 hover:bg-raised/60"
              >
                <p className="text-[14px] text-fg">{pick(ex.product)}</p>
                <p className="code mt-0.5 text-[12px] text-fg3">{ex.code}</p>
              </button>
            ))}
          </div>
        </Card>

        <div>
          {state === 'idle' && (
            <Card className="flex h-full flex-col justify-center">
              <p className="text-[15px] text-fg">{t('The result appears here', 'ফলাফল এখানে দেখাবে')}</p>
              <p className="mt-2 max-w-sm text-[14px] leading-[1.6] text-fg2">
                {t(
                  'The code is matched against the maker’s batch list and the registry, and against every earlier scan of the same code.',
                  'কোডটি কোম্পানির ব্যাচ তালিকা, নিবন্ধন তালিকা আর একই কোডের আগের সব স্ক্যানের সাথে মেলানো হয়।',
                )}
              </p>
            </Card>
          )}

          {state === 'checking' && (
            <Card className="flex h-full flex-col items-center justify-center py-12 text-center">
              <Loader2 className="h-6 w-6 animate-spin text-fg3" {...ICON} />
              <p className="code mt-3 text-fg">{code}</p>
              <p className="mt-1 text-[13px] text-fg2">{t('Checking', 'যাচাই হচ্ছে')}</p>
            </Card>
          )}

          {state === 'genuine' && (
            <div className="rise space-y-4">
              <Card className="border-moss/30">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-6 w-6 text-moss" {...ICON} />
                  <div>
                    <p className="text-[22px] font-medium leading-tight text-moss-dark">{t('Genuine', 'আসল পণ্য')}</p>
                    <p className="mt-1 text-[14px] text-fg2">{t('First scan of this code. Safe to buy.', 'এই কোডের প্রথম স্ক্যান। কিনতে পারেন।')}</p>
                  </div>
                </div>
              </Card>
              <Card pad={false}>
                <LabelRow label={t('Product', 'পণ্য')} value={pick(G.product)} mono={false} />
                <LabelRow label={t('Active ingredient', 'সক্রিয় উপাদান')} value={pick(G.ingredient)} mono={false} />
                <LabelRow label={t('Maker', 'প্রস্তুতকারক')} value={pick(G.maker)} mono={false} />
                <LabelRow label={t('Registration no.', 'নিবন্ধন নং')} value={G.reg} />
                <LabelRow label={t('Batch', 'ব্যাচ')} value={G.batch} />
                <LabelRow label={t('Made, expires', 'উৎপাদন, মেয়াদ')} value={`${pick(G.mfg)}, ${pick(G.exp)}`} mono={false} />
                <LabelRow label={t('Fair price, 100 g', 'ন্যায্য দাম, ১০০ গ্রাম')} value={`৳${num(G.price)}`} />
              </Card>
              <p className="flex items-center gap-2 px-1 text-[14px] text-fg2">
                <Check className="h-4 w-4 text-moss" {...ICON} /> {pick(G.soldBy)}
              </p>
            </div>
          )}

          {state === 'suspect' && (
            <div className="rise space-y-4">
              <Card className="border-alert/30 bg-alert-soft/50">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-6 w-6 text-alert" {...ICON} />
                  <div>
                    <p className="text-[22px] font-medium leading-tight text-alert">{t('Suspect, do not buy', 'সন্দেহজনক, কিনবেন না')}</p>
                    <p className="mt-1 text-[14px] text-fg2">
                      {pick(S.product)} · {pick(S.ingredient)}
                    </p>
                  </div>
                </div>
              </Card>
              <Card pad={false}>
                <h2 className="px-5 pt-5 text-[15px] font-medium">{t('Why it was flagged', 'কেন সন্দেহজনক')}</h2>
                <ol className="mt-3 space-y-3 px-5 pb-5">
                  {S.reasons.map((r, i) => (
                    <li key={i} className="flex gap-3 text-[14px] leading-[1.55] text-fg">
                      <span className="code pt-px text-fg3">0{i + 1}</span>
                      {pick(r)}
                    </li>
                  ))}
                </ol>
                <div className="border-t border-line">
                  <LabelRow label={t('Code', 'কোড')} value={S.code} />
                  <LabelRow label={t('Maker', 'প্রস্তুতকারক')} value={pick(S.maker)} mono={false} />
                  <LabelRow label={t('Registration no.', 'নিবন্ধন নং')} value={pick(S.reg)} />
                </div>
              </Card>
              <Card>
                <h2 className="text-[15px] font-medium">{t('Genuine alternative nearby', 'কাছেই আসল বিকল্প')}</h2>
                <p className="mt-1 text-[14px] text-fg2">
                  {pick(G.product)} · {pick(G.ingredient)} · <span className="num">৳{num(G.price)}</span>
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-[14px] text-fg">
                  <MapPin className="h-4 w-4 text-fg3" {...ICON} /> {pick(dealers[0].name)} · <span className="num">{num(dealers[0].km)}</span> {t('km', 'কিমি')}
                </p>
                <button type="button" onClick={() => setReported(true)} disabled={reported} className={`${btn.secondary} mt-4 w-full disabled:opacity-100`}>
                  {reported ? (
                    <>
                      <Check className="h-4 w-4 text-moss" {...ICON} />
                      {t('Reported anonymously (demo)', 'নাম গোপন রেখে রিপোর্ট হয়েছে (ডেমো)')}
                    </>
                  ) : (
                    <>
                      <Flag className="h-4 w-4 text-alert" {...ICON} />
                      {t('Report this shop anonymously', 'নাম গোপন রেখে দোকানটি রিপোর্ট করুন')}
                    </>
                  )}
                </button>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

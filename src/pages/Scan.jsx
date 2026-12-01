import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Camera, ImagePlus, RotateCcw, ShieldCheck, Mic, ArrowRight } from 'lucide-react'
import { Card, MockBadge, Tag, btn, useNum } from '../components/ui.jsx'
import { useT, usePick } from '../lib/lang.jsx'
import { scanResult as R, dealers, sprayWindow, photos } from '../data/mock.js'

const ICON = { strokeWidth: 1.5, 'aria-hidden': true }

export default function Scan() {
  const t = useT()
  const pick = usePick()
  const num = useNum()
  const [params] = useSearchParams()
  // ?show=result opens straight on the demo result (handy for screenshots and the video)
  const [stage, setStage] = useState(params.get('show') === 'result' ? 'done' : 'idle') // idle | scanning | done

  const run = () => {
    setStage('scanning')
    // Pretend processing. Nothing is uploaded; the result below is pre-written.
    setTimeout(() => setStage('done'), 1600)
  }

  return (
    <div className="rise mx-auto max-w-6xl">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-medium leading-tight">{t('Crop doctor', 'ফসলের ডাক্তার')}</h1>
          <p className="mt-1 text-[14px] text-fg2">{t('Free for every farmer. Photograph the sick part in daylight.', 'সব কৃষকের জন্য বিনামূল্যে। দিনের আলোয় আক্রান্ত অংশের ছবি তুলুন।')}</p>
        </div>
        <MockBadge />
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        {/* Camera */}
        <Card pad={false} className="p-3">
          <div className="relative overflow-hidden rounded-xl">
            <img src={photos.blast.src} alt={pick(photos.blast.alt)} className="aspect-square w-full object-cover" width="1000" height="1000" />
            {stage === 'done' && (
              <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2 py-1 text-[12px] text-white">{pick(R.spots)}</span>
            )}
            {stage === 'scanning' && (
              <div className="absolute inset-x-0 bottom-0 bg-black/55 px-4 py-3 text-[13px] text-white">
                {t('Checking the photo', 'ছবি পরীক্ষা করা হচ্ছে')}
                <div className="mt-2 h-0.5 overflow-hidden rounded bg-white/25">
                  <div className="progress h-full bg-white" />
                </div>
              </div>
            )}
          </div>
          <p className="mt-2 px-1 text-[11px] leading-4 text-fg3">{photos.blast.credit}</p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={run} disabled={stage === 'scanning'} className={`${btn.primary} flex-1`}>
              <Camera className="h-[18px] w-[18px]" {...ICON} />
              {stage === 'done' ? t('Scan again', 'আবার স্ক্যান') : t('Take photo and scan', 'ছবি তুলে স্ক্যান')}
            </button>
            <button type="button" onClick={run} disabled={stage === 'scanning'} className={btn.secondary}>
              <ImagePlus className="h-[18px] w-[18px]" {...ICON} />
              {t('Gallery', 'গ্যালারি')}
            </button>
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[13px] text-fg3">
            <Mic className="h-4 w-4" {...ICON} /> {t('Voice description, planned', 'মুখে বলে জানানো, পরিকল্পিত')}
          </p>
        </Card>

        {/* Result */}
        {stage !== 'done' ? (
          <Card className="flex flex-col justify-center">
            <p className="text-[15px] text-fg">{t('The diagnosis appears here', 'রোগ নির্ণয় এখানে দেখাবে')}</p>
            <ul className="mt-4 space-y-3 text-[14px] text-fg2">
              {[
                t('The disease, and how sure the check is', 'রোগের নাম, আর কতটা নিশ্চিত'),
                t('What to do today, step by step', 'আজ কী করবেন, ধাপে ধাপে'),
                t('Which active ingredient to buy, and where', 'কোন উপাদান কিনবেন, কোথায় পাবেন'),
              ].map((x, i) => (
                <li key={x} className="flex gap-3">
                  <span className="code text-fg3">0{i + 1}</span>
                  {x}
                </li>
              ))}
            </ul>
          </Card>
        ) : (
          <div className="rise space-y-4">
            <Card>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[13px] text-fg2">{pick(R.crop)}</p>
                  <h2 className="mt-1 text-[24px] font-medium leading-tight">{pick(R.disease)}</h2>
                  <p className="code mt-1 text-fg3">{R.latin}</p>
                </div>
                <div className="text-right">
                  <p className="num text-[28px] font-medium leading-none">{num(R.confidence)}%</p>
                  <p className="mt-1 text-[12px] text-fg3">{t('match', 'মিল')}</p>
                </div>
              </div>
              <div className="mt-4 h-1 overflow-hidden rounded bg-raised">
                <div className="h-full rounded bg-moss" style={{ width: `${R.confidence}%` }} />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Tag tone="warn">{pick(R.severity)}</Tag>
                {R.others.map((o) => (
                  <Tag key={o.name.en}>
                    {pick(o.name)} <span className="num">{num(o.p)}%</span>
                  </Tag>
                ))}
              </div>
              <p className="mt-4 text-[14px] leading-[1.6] text-fg2">{pick(R.signs)}</p>
            </Card>

            <Card>
              <h3 className="text-[15px] font-medium">{t('What to do', 'করণীয়')}</h3>
              <ol className="mt-3 space-y-3">
                {R.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-[14px] leading-[1.55] text-fg">
                    <span className="code pt-px text-fg3">0{i + 1}</span>
                    {pick(s)}
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-xl bg-moss-soft/70 px-4 py-3 text-[14px]">
                <span className="text-moss-dark">{t('Spray window', 'স্প্রে-সময়')}</span> · {pick(sprayWindow.when)}
              </p>
            </Card>

            <Card pad={false}>
              <h3 className="px-5 pt-5 text-[15px] font-medium">{t('Genuine products nearby', 'কাছেই আসল পণ্য')}</h3>
              <ul className="mt-3">
                {R.products.map((p) => {
                  const d = dealers.find((x) => x.id === p.dealer)
                  return (
                    <li key={p.name} className="flex items-center justify-between gap-3 border-t border-line px-5 py-3">
                      <div>
                        <p className="text-[15px] text-fg">
                          {p.name} <span className="text-fg3">· {p.size}</span>
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-fg2">
                          <ShieldCheck className="h-3.5 w-3.5 text-moss" {...ICON} />
                          {pick(d.name)} · <span className="num">{num(d.km)}</span> {t('km', 'কিমি')}
                        </p>
                      </div>
                      <p className="num text-[17px] font-medium">৳{num(p.price)}</p>
                    </li>
                  )
                })}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4">
                <button type="button" onClick={() => setStage('idle')} className={`${btn.quiet} text-[13px]`}>
                  <RotateCcw className="h-3.5 w-3.5" {...ICON} /> {t('Reset demo', 'ডেমো রিসেট')}
                </button>
                <Link to="/app/verify" className={`${btn.primary} h-10`}>
                  {t('At the shop, verify the pack', 'দোকানে প্যাক যাচাই করুন')}
                  <ArrowRight className="h-4 w-4" {...ICON} />
                </Link>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

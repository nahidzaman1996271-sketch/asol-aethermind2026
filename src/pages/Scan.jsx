import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Camera, ImagePlus, RotateCcw, ShieldCheck, MapPin, Clock, CheckCircle2, Mic } from 'lucide-react'
import { Card, MockBadge, Pill, useNum } from '../components/ui.jsx'
import { useT, usePick } from '../lib/lang.jsx'
import { scanResult as R, dealers, sprayWindow } from '../data/mock.js'

/** SVG illustration of a rice leaf with blast lesions. AI-generated (written by Claude Code); labelled as such in the UI. */
function LeafArt({ className = '' }) {
  return (
    <svg viewBox="0 0 300 300" className={className} role="img" aria-label="Illustration of a rice leaf with blast spots">
      <rect width="300" height="300" fill="#2b2117" />
      <rect width="300" height="300" fill="url(#bg)" />
      <defs>
        <radialGradient id="bg" cx="50%" cy="40%" r="70%">
          <stop offset="0" stopColor="#3f5a2b" />
          <stop offset="1" stopColor="#1b2a14" />
        </radialGradient>
        <linearGradient id="leaf" x1="0" x2="1">
          <stop offset="0" stopColor="#4d8a2e" />
          <stop offset="0.5" stopColor="#6fae3f" />
          <stop offset="1" stopColor="#4d8a2e" />
        </linearGradient>
      </defs>
      <path d="M40 280 C 90 200, 170 110, 270 20 C 250 70, 190 160, 70 290 Z" fill="url(#leaf)" />
      <path d="M55 284 C 120 200, 190 120, 268 24" stroke="#a7d17a" strokeWidth="1.5" fill="none" opacity="0.6" />
      {[
        [120, 196, 22, -48],
        [168, 140, 26, -48],
        [205, 92, 18, -50],
        [95, 232, 14, -46],
        [150, 168, 12, -48],
      ].map(([x, y, l, a], i) => (
        <g key={i} transform={`rotate(${a} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx={l} ry={l / 3.2} fill="#7a4a24" />
          <ellipse cx={x} cy={y} rx={l * 0.7} ry={l / 5} fill="#cfc8b8" />
        </g>
      ))}
    </svg>
  )
}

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
    setTimeout(() => setStage('done'), 1800)
  }

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold text-leaf-950">{t('Crop doctor', 'ফসলের ডাক্তার')}</h1>
          <p className="text-sm text-soil-700">{t('Free for every farmer. Photo a sick leaf in daylight.', 'সব কৃষকের জন্য বিনামূল্যে। দিনের আলোয় অসুস্থ পাতার ছবি তুলুন।')}</p>
        </div>
        <MockBadge />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        {/* Camera panel */}
        <Card className="p-3 sm:p-3">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-leaf-950">
            <LeafArt className="h-full w-full" />
            {/* viewfinder corners */}
            {['left-4 top-4 border-l-4 border-t-4', 'right-4 top-4 border-r-4 border-t-4', 'bottom-4 left-4 border-b-4 border-l-4', 'bottom-4 right-4 border-b-4 border-r-4'].map((c) => (
              <span key={c} className={`absolute h-8 w-8 rounded-sm border-haldi-400 ${c}`} />
            ))}
            {stage === 'scanning' && (
              <>
                <span className="scanline absolute inset-x-6 h-0.5 bg-haldi-400 shadow-[0_0_16px_4px_rgba(251,191,36,0.7)]" />
                <span className="absolute inset-x-0 bottom-6 mx-auto w-fit rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
                  {t('Analysing leaf…', 'পাতা বিশ্লেষণ হচ্ছে…')}
                </span>
              </>
            )}
            {stage === 'done' && (
              <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2 py-1 text-[11px] font-semibold text-white">
                {t('5 spots found', '৫টি দাগ পাওয়া গেছে')}
              </span>
            )}
          </div>
          <p className="mt-2 text-center text-[11px] text-soil-700/70">
            {t('AI-generated illustration (SVG written with Claude Code). Not a real photo.', 'এআই-তৈরি ছবি (Claude Code দিয়ে লেখা SVG)। আসল ফটো নয়।')}
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={run}
              disabled={stage === 'scanning'}
              className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-leaf-900 py-3 font-semibold text-white enabled:hover:bg-leaf-800 disabled:opacity-60"
            >
              <Camera className="h-5 w-5" aria-hidden="true" />
              {stage === 'done' ? t('Scan again', 'আবার স্ক্যান') : t('Take photo & scan', 'ছবি তুলে স্ক্যান')}
            </button>
            <button type="button" onClick={run} className="inline-flex items-center justify-center gap-1 rounded-full border border-soil-200 bg-white text-sm font-semibold text-soil-700">
              <ImagePlus className="h-4 w-4" aria-hidden="true" /> {t('Gallery', 'গ্যালারি')}
            </button>
          </div>
          <button type="button" className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full py-2 text-sm font-semibold text-leaf-700">
            <Mic className="h-4 w-4" aria-hidden="true" /> {t('Or describe it by voice (planned)', 'অথবা মুখে বলুন (পরিকল্পিত)')}
          </button>
        </Card>

        {/* Result panel */}
        {stage !== 'done' ? (
          <Card className="flex flex-col items-center justify-center text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-leaf-100">
              <Camera className="h-8 w-8 text-leaf-700" aria-hidden="true" />
            </div>
            <p className="mt-4 font-bold text-leaf-950">{t('Your diagnosis will appear here', 'রোগ নির্ণয় এখানে দেখাবে')}</p>
            <ul className="mt-4 space-y-2 text-left text-sm text-soil-700">
              <li>• {t('Disease name and how sure we are', 'রোগের নাম ও কতটা নিশ্চিত')}</li>
              <li>• {t('What to do today, in simple steps', 'আজ কী করবেন, সহজ ধাপে')}</li>
              <li>• {t('Which active ingredient to buy, and where', 'কোন উপাদান কিনবেন, কোথায় পাবেন')}</li>
            </ul>
          </Card>
        ) : (
          <div className="space-y-4">
            <Card>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-soil-700/80">{pick(R.crop)}</p>
                  <h2 className="text-2xl font-extrabold text-leaf-950">{pick(R.disease)}</h2>
                  <p className="text-sm italic text-soil-700">{R.latin}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-extrabold text-leaf-800">{num(R.confidence)}%</p>
                  <p className="text-[11px] text-soil-700">{t('match', 'মিল')}</p>
                </div>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-soil-100">
                <div className="h-full rounded-full bg-leaf-600" style={{ width: `${R.confidence}%` }} />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Pill tone="warn">{pick(R.severity)}</Pill>
                {R.others.map((o) => (
                  <Pill key={o.name.en} tone="muted">
                    {pick(o.name)} {num(o.p)}%
                  </Pill>
                ))}
              </div>
              <p className="mt-3 text-sm text-soil-700">
                <span className="font-semibold text-soil-900">{t('Signs:', 'লক্ষণ:')}</span> {pick(R.signs)}
              </p>
            </Card>

            <Card>
              <h3 className="font-bold text-leaf-950">{t('What to do', 'করণীয়')}</h3>
              <ol className="mt-3 space-y-2">
                {R.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" aria-hidden="true" />
                    {pick(s)}
                  </li>
                ))}
              </ol>
              <p className="mt-3 flex items-center gap-2 rounded-xl bg-leaf-50 p-3 text-sm font-semibold text-leaf-900">
                <Clock className="h-4 w-4" aria-hidden="true" /> {t('Spray window:', 'স্প্রে-সময়:')} {pick(sprayWindow.when)}
              </p>
            </Card>

            <Card>
              <h3 className="font-bold text-leaf-950">{t('Buy genuine, nearby', 'কাছেই আসল পণ্য কিনুন')}</h3>
              <ul className="mt-3 space-y-2">
                {R.products.map((p) => {
                  const d = dealers.find((x) => x.id === p.dealer)
                  return (
                    <li key={p.name} className="flex items-center justify-between gap-3 rounded-2xl border border-soil-200 p-3">
                      <div>
                        <p className="text-sm font-bold">
                          {p.name} <span className="font-normal text-soil-700">· {p.size}</span>
                        </p>
                        <p className="flex items-center gap-1 text-xs text-soil-700">
                          <ShieldCheck className="h-3.5 w-3.5 text-leaf-600" aria-hidden="true" />
                          {pick(d.name)} · <MapPin className="h-3 w-3" aria-hidden="true" /> {num(d.km)} {t('km', 'কিমি')}
                        </p>
                      </div>
                      <p className="text-lg font-extrabold text-leaf-800">৳{num(p.price)}</p>
                    </li>
                  )
                })}
              </ul>
              <Link to="/app/verify" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-haldi-400 py-2.5 font-bold text-leaf-950 hover:bg-haldi-500">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" /> {t('At the shop: verify the pack', 'দোকানে: প্যাক যাচাই করুন')}
              </Link>
              <button type="button" onClick={() => setStage('idle')} className="mt-2 inline-flex w-full items-center justify-center gap-1 text-xs font-semibold text-soil-700">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> {t('Reset demo', 'ডেমো রিসেট')}
              </button>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

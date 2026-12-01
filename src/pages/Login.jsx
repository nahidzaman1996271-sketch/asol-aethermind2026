import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Sprout, Store, Building2, ArrowLeft, Check, Info } from 'lucide-react'
import { Logo, LangToggle, btn } from '../components/ui.jsx'
import { useT, useLang, usePick } from '../lib/lang.jsx'
import { photos } from '../data/mock.js'

const ICON = { strokeWidth: 1.5, 'aria-hidden': true }

const CROPS = [
  ['rice', 'Rice', 'ধান'],
  ['potato', 'Potato', 'আলু'],
  ['jute', 'Jute', 'পাট'],
  ['wheat', 'Wheat', 'গম'],
  ['maize', 'Maize', 'ভুট্টা'],
  ['veg', 'Vegetables', 'সবজি'],
]

const field = 'h-11 w-full rounded-[10px] border border-line bg-card px-3 text-[15px] text-fg outline-none transition-colors duration-150 focus:border-moss'

export default function Login() {
  const t = useT()
  const pick = usePick()
  const { lang, setLang } = useLang()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [role, setRole] = useState('farmer')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [crops, setCrops] = useState(['rice', 'potato'])

  const roles = [
    { id: 'farmer', icon: Sprout, title: t('Farmer', 'কৃষক'), body: t('Check crops and packs', 'ফসল ও প্যাক যাচাই') },
    { id: 'dealer', icon: Store, title: t('Input dealer', 'উপকরণ বিক্রেতা'), body: t('Get a verified listing', 'যাচাইকৃত তালিকাভুক্তি') },
    { id: 'company', icon: Building2, title: t('Company or NGO', 'কোম্পানি বা এনজিও'), body: t('Pack codes and programmes', 'প্যাক কোড ও প্রকল্প') },
  ]
  const steps = [t('Role', 'ভূমিকা'), t('Phone', 'ফোন'), t('Farm', 'জমি')]
  const toggleCrop = (id) => setCrops((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))

  return (
    <div className="grid min-h-dvh md:grid-cols-[1fr_1.1fr]">
      {/* Photo panel */}
      <div className="relative hidden md:block">
        <img src={photos.field.src} alt={pick(photos.field.alt)} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-10 pb-8 pt-24 text-white">
          <p className="bn text-[24px] leading-snug">আসল ওষুধ, সঠিক সময়ে</p>
          <p className="mt-1 text-[15px] text-white/80">{t('The right medicine, at the right time', 'সঠিক ওষুধ, সঠিক সময়ে')}</p>
          <p className="mt-6 text-[11px] text-white/60">{photos.field.credit}</p>
        </div>
      </div>

      <div className="flex flex-col px-6 py-6 sm:px-12">
        <div className="flex items-center justify-between">
          <Link to="/" className={btn.quiet}>
            <ArrowLeft className="h-4 w-4" {...ICON} /> {t('Back', 'ফিরে যান')}
          </Link>
          <LangToggle />
        </div>

        <div className="mx-auto w-full max-w-[420px] flex-1 py-12">
          <Logo />
          <ol className="mt-8 flex items-center gap-3 text-[13px]" aria-label="Progress">
            {steps.map((label, i) => (
              <li key={label} className="flex items-center gap-2">
                <span
                  className={`grid h-6 w-6 place-items-center rounded-full border text-[12px] ${
                    i < step ? 'border-moss bg-moss text-white' : i === step ? 'border-fg text-fg' : 'border-line text-fg3'
                  }`}
                >
                  {i < step ? <Check className="h-3.5 w-3.5" {...ICON} /> : i + 1}
                </span>
                <span className={i === step ? 'text-fg' : 'text-fg3'}>{label}</span>
                {i < steps.length - 1 && <span className="h-px w-6 bg-line" />}
              </li>
            ))}
          </ol>

          {step === 0 && (
            <section className="mt-10">
              <h1 className="text-[28px] font-medium leading-tight">{t('Who are you', 'আপনি কে')}</h1>
              <p className="mt-2 text-[15px] text-fg2">{t('Each role sees its own app', 'প্রতিটি ভূমিকার জন্য আলাদা অ্যাপ')}</p>
              <div className="mt-6 space-y-2" role="radiogroup">
                {roles.map(({ id, icon: Icon, title, body }) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={role === id}
                    onClick={() => setRole(id)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors duration-150 ${
                      role === id ? 'border-moss bg-moss-soft/60' : 'border-line bg-card hover:bg-raised/60'
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px] text-fg2" {...ICON} />
                    <span className="flex-1">
                      <span className="block text-[15px] text-fg">{title}</span>
                      <span className="block text-[13px] text-fg2">{body}</span>
                    </span>
                    <span className={`grid h-4 w-4 place-items-center rounded-full border ${role === id ? 'border-moss' : 'border-fg3/40'}`}>
                      {role === id && <span className="h-2 w-2 rounded-full bg-moss" />}
                    </span>
                  </button>
                ))}
              </div>
              {role !== 'farmer' && (
                <p className="mt-4 flex gap-2 text-[13px] text-fg2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" {...ICON} />
                  {t(
                    'This prototype shows the farmer app. Dealer and company plans are on the Pricing page.',
                    'এই প্রোটোটাইপে কৃষকের অ্যাপ দেখানো হয়েছে। বিক্রেতা ও কোম্পানির প্ল্যান মূল্য পাতায় আছে।',
                  )}
                </p>
              )}
              <button type="button" onClick={() => setStep(1)} className={`${btn.primary} mt-8 w-full`}>
                {t('Continue', 'এগিয়ে যান')}
              </button>
            </section>
          )}

          {step === 1 && (
            <form
              className="mt-10"
              onSubmit={(e) => {
                e.preventDefault()
                setStep(2)
              }}
            >
              <h1 className="text-[28px] font-medium leading-tight">{t('Your mobile number', 'আপনার মোবাইল নম্বর')}</h1>
              <p className="mt-2 text-[15px] text-fg2">
                {t('Demo only. No SMS is sent; any 4 digits work as the code.', 'শুধু ডেমো। কোনো এসএমএস যাবে না; যেকোনো ৪টি সংখ্যা কোড হিসেবে চলবে।')}
              </p>
              <label className="mt-6 block text-[13px] text-fg2" htmlFor="phone">
                {t('Mobile number', 'মোবাইল নম্বর')}
              </label>
              <div className="mt-1.5 flex">
                <span className="code grid h-11 place-items-center rounded-l-[10px] border border-r-0 border-line bg-raised px-3 text-fg2">+880</span>
                <input id="phone" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXX-XXXXXX" className={`${field} code rounded-l-none`} />
              </div>
              <label className="mt-5 block text-[13px] text-fg2" htmlFor="otp">
                {t('Code from SMS', 'এসএমএসের কোড')}
              </label>
              <input
                id="otp"
                inputMode="numeric"
                maxLength={4}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="0000"
                className={`${field} code mt-1.5 text-center text-[18px] tracking-[0.5em]`}
              />
              <button
                type="button"
                onClick={() => {
                  setPhone('01700-000000')
                  setOtp('1234')
                }}
                className={`${btn.quiet} mt-3 text-[13px] underline underline-offset-4`}
              >
                {t('Fill demo number and code', 'ডেমো নম্বর ও কোড বসান')}
              </button>
              <div className="mt-8 flex gap-3">
                <button type="button" onClick={() => setStep(0)} className={btn.secondary}>
                  {t('Back', 'পেছনে')}
                </button>
                <button type="submit" disabled={otp.length < 4} className={`${btn.primary} flex-1`}>
                  {t('Verify and continue', 'যাচাই করে এগিয়ে যান')}
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form
              className="mt-10"
              onSubmit={(e) => {
                e.preventDefault()
                navigate('/app')
              }}
            >
              <h1 className="text-[28px] font-medium leading-tight">{t('About your farm', 'আপনার জমি সম্পর্কে')}</h1>
              <p className="mt-2 text-[15px] text-fg2">{t('Used for spray times and local alerts', 'স্প্রে-সময় ও এলাকার সতর্কতার জন্য')}</p>

              <p className="mt-6 text-[13px] text-fg2">{t('App language', 'অ্যাপের ভাষা')}</p>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {[
                  ['bn', 'বাংলা'],
                  ['en', 'English'],
                ].map(([code, label]) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={`h-11 rounded-[10px] border text-[15px] transition-colors duration-150 ${code === 'bn' ? 'bn' : ''} ${
                      lang === code ? 'border-moss bg-moss-soft/60 text-fg' : 'border-line bg-card text-fg2 hover:bg-raised/60'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <label className="mt-5 block text-[13px] text-fg2" htmlFor="district">
                {t('Upazila and district', 'উপজেলা ও জেলা')}
              </label>
              <select id="district" defaultValue="shibganj" className={`${field} mt-1.5`}>
                <option value="shibganj">{t('Shibganj, Bogura', 'শিবগঞ্জ, বগুড়া')}</option>
                <option value="sadar">{t('Sadar, Rangpur', 'সদর, রংপুর')}</option>
                <option value="tanore">{t('Tanore, Rajshahi', 'তানোর, রাজশাহী')}</option>
              </select>

              <p className="mt-5 text-[13px] text-fg2">{t('Crops you grow', 'যা চাষ করেন')}</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {CROPS.map(([id, en, bn]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleCrop(id)}
                    aria-pressed={crops.includes(id)}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[14px] transition-colors duration-150 ${
                      crops.includes(id) ? 'border-moss bg-moss-soft/60 text-fg' : 'border-line bg-card text-fg2 hover:bg-raised/60'
                    }`}
                  >
                    {crops.includes(id) && <Check className="h-3.5 w-3.5 text-moss" {...ICON} />}
                    {t(en, bn)}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex gap-3">
                <button type="button" onClick={() => setStep(1)} className={btn.secondary}>
                  {t('Back', 'পেছনে')}
                </button>
                <button type="submit" className={`${btn.primary} flex-1`}>
                  {t('Open my dashboard', 'আমার ড্যাশবোর্ড খুলুন')}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

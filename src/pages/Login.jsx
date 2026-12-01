import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Sprout, Store, Building2, ArrowLeft, ArrowRight, Check, Info } from 'lucide-react'
import { Logo, LangToggle } from '../components/ui.jsx'
import { useT, useLang } from '../lib/lang.jsx'

const CROPS = [
  ['rice', 'Rice', 'ধান'],
  ['potato', 'Potato', 'আলু'],
  ['jute', 'Jute', 'পাট'],
  ['wheat', 'Wheat', 'গম'],
  ['maize', 'Maize', 'ভুট্টা'],
  ['veg', 'Vegetables', 'সবজি'],
]

export default function Login() {
  const t = useT()
  const { lang, setLang } = useLang()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [role, setRole] = useState('farmer')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [crops, setCrops] = useState(['rice', 'potato'])

  const roles = [
    { id: 'farmer', icon: Sprout, title: t('Farmer', 'কৃষক'), body: t('Scan leaves, verify products', 'পাতা স্ক্যান, পণ্য যাচাই') },
    { id: 'dealer', icon: Store, title: t('Input dealer', 'উপকরণ বিক্রেতা'), body: t('Get the verified badge', 'যাচাইকৃত ব্যাজ নিন') },
    { id: 'company', icon: Building2, title: t('Company / NGO', 'কোম্পানি / এনজিও'), body: t('Codes, reports, programmes', 'কোড, রিপোর্ট, প্রকল্প') },
  ]

  const toggleCrop = (id) => setCrops((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))
  const finish = (e) => {
    e?.preventDefault()
    navigate('/app')
  }

  const steps = [t('Role', 'ভূমিকা'), t('Phone', 'ফোন'), t('Your farm', 'আপনার জমি')]

  return (
    <div className="grid min-h-dvh md:grid-cols-2">
      {/* Left panel */}
      <div className="relative hidden overflow-hidden bg-leaf-950 p-10 text-white md:flex md:flex-col md:justify-between">
        <Logo light />
        <div>
          <p className="bn text-3xl font-semibold leading-snug text-haldi-400">“আসল ওষুধ, সঠিক সময়ে।”</p>
          <p className="mt-2 text-lg text-leaf-100">{t('The right medicine, at the right time.', 'সঠিক ওষুধ, সঠিক সময়ে।')}</p>
        </div>
        <svg viewBox="0 0 400 140" className="absolute bottom-0 left-0 w-full opacity-30" aria-hidden="true">
          <path d="M0 140 Q 60 60 120 140 T 240 140 T 360 140 T 480 140" fill="#166534" />
          {Array.from({ length: 24 }).map((_, i) => (
            <path key={i} d={`M${10 + i * 17} 140 q -4 -30 6 -55`} stroke="#86efac" strokeWidth="2" fill="none" />
          ))}
        </svg>
        <p className="relative text-xs text-leaf-100/70">{t('Demo sign-in: no real account, no data leaves your browser.', 'ডেমো সাইন-ইন: আসল অ্যাকাউন্ট নয়, কোনো তথ্য ব্রাউজারের বাইরে যায় না।')}</p>
      </div>

      {/* Form */}
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-soil-700 hover:text-leaf-800">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t('Back', 'ফিরে যান')}
          </Link>
          <LangToggle />
        </div>

        <div className="mx-auto w-full max-w-md flex-1 pt-10">
          <div className="md:hidden">
            <Logo />
          </div>
          {/* Stepper */}
          <ol className="mt-6 flex items-center gap-2 md:mt-0" aria-label="Progress">
            {steps.map((label, i) => (
              <li key={label} className="flex flex-1 items-center gap-2">
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                    i < step ? 'bg-leaf-700 text-white' : i === step ? 'bg-leaf-900 text-white' : 'bg-soil-200 text-soil-700'
                  }`}
                >
                  {i < step ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}
                </span>
                <span className={`text-xs font-semibold ${i === step ? 'text-leaf-900' : 'text-soil-700/70'}`}>{label}</span>
                {i < steps.length - 1 && <span className="h-px flex-1 bg-soil-200" />}
              </li>
            ))}
          </ol>

          {step === 0 && (
            <section className="mt-8">
              <h1 className="text-2xl font-extrabold text-leaf-950">{t('Who are you?', 'আপনি কে?')}</h1>
              <p className="mt-1 text-sm text-soil-700">{t('Pick one to see the right app.', 'সঠিক অ্যাপ দেখতে একটি বেছে নিন।')}</p>
              <div className="mt-6 space-y-3">
                {roles.map(({ id, icon: Icon, title, body }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setRole(id)}
                    aria-pressed={role === id}
                    className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition ${
                      role === id ? 'border-leaf-700 bg-leaf-50' : 'border-soil-200 bg-white hover:border-leaf-300'
                    }`}
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-leaf-100">
                      <Icon className="h-5 w-5 text-leaf-800" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-bold text-leaf-950">{title}</span>
                      <span className="block text-sm text-soil-700">{body}</span>
                    </span>
                  </button>
                ))}
              </div>
              {role !== 'farmer' && (
                <p className="mt-4 flex gap-2 rounded-xl bg-haldi-50 p-3 text-xs text-haldi-600">
                  <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {t(
                    'This prototype shows the farmer app. Dealer and company views are planned; their plans are on the Pricing page.',
                    'এই প্রোটোটাইপে কৃষকের অ্যাপ দেখানো হয়েছে। বিক্রেতা ও কোম্পানির ভিউ পরিকল্পিত; তাদের প্ল্যান মূল্য পাতায় আছে।',
                  )}
                </p>
              )}
              <button
                type="button"
                onClick={() => setStep(1)}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-leaf-900 py-3 font-semibold text-white hover:bg-leaf-800"
              >
                {t('Continue', 'এগিয়ে যান')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </section>
          )}

          {step === 1 && (
            <form
              className="mt-8"
              onSubmit={(e) => {
                e.preventDefault()
                setStep(2)
              }}
            >
              <h1 className="text-2xl font-extrabold text-leaf-950">{t('Your mobile number', 'আপনার মোবাইল নম্বর')}</h1>
              <p className="mt-1 text-sm text-soil-700">
                {t('Demo only: no SMS is sent. Type any 4 digits as the code.', 'শুধু ডেমো: কোনো এসএমএস যাবে না। কোড হিসেবে যেকোনো ৪টি সংখ্যা দিন।')}
              </p>
              <label className="mt-6 block text-sm font-semibold text-soil-900" htmlFor="phone">
                {t('Mobile number', 'মোবাইল নম্বর')}
              </label>
              <div className="mt-1 flex rounded-xl border border-soil-200 bg-white focus-within:ring-2 focus-within:ring-leaf-500">
                <span className="grid place-items-center border-r border-soil-200 px-3 text-sm text-soil-700">+880</span>
                <input
                  id="phone"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXX-XXXXXX"
                  className="w-full rounded-r-xl px-3 py-3 outline-none"
                />
              </div>
              <label className="mt-5 block text-sm font-semibold text-soil-900" htmlFor="otp">
                {t('Code from SMS', 'এসএমএসের কোড')}
              </label>
              <input
                id="otp"
                inputMode="numeric"
                maxLength={4}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="• • • •"
                className="mt-1 w-full rounded-xl border border-soil-200 bg-white px-3 py-3 text-center text-xl tracking-[0.6em] outline-none focus:ring-2 focus:ring-leaf-500"
              />
              <div className="mt-6 flex gap-3">
                <button type="button" onClick={() => setStep(0)} className="rounded-full border border-soil-200 px-5 py-3 font-semibold text-soil-700">
                  {t('Back', 'পেছনে')}
                </button>
                <button
                  type="submit"
                  disabled={otp.length < 4}
                  className="flex-1 rounded-full bg-leaf-900 py-3 font-semibold text-white enabled:hover:bg-leaf-800 disabled:opacity-40"
                >
                  {t('Verify & continue', 'যাচাই করে এগিয়ে যান')}
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPhone('01700-000000')
                  setOtp('1234')
                }}
                className="mt-3 text-xs font-semibold text-leaf-700 underline"
              >
                {t('Fill demo number and code', 'ডেমো নম্বর ও কোড বসান')}
              </button>
            </form>
          )}

          {step === 2 && (
            <form className="mt-8" onSubmit={finish}>
              <h1 className="text-2xl font-extrabold text-leaf-950">{t('About your farm', 'আপনার জমি সম্পর্কে')}</h1>
              <p className="mt-1 text-sm text-soil-700">{t('We use this for spray windows and local alerts.', 'স্প্রে-সময় ও এলাকার সতর্কতার জন্য এটি লাগে।')}</p>

              <p className="mt-6 text-sm font-semibold text-soil-900">{t('App language', 'অ্যাপের ভাষা')}</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {[
                  ['bn', 'বাংলা'],
                  ['en', 'English'],
                ].map(([code, label]) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={`rounded-xl border-2 py-2.5 font-semibold ${code === 'bn' ? 'bn' : ''} ${
                      lang === code ? 'border-leaf-700 bg-leaf-50 text-leaf-900' : 'border-soil-200 bg-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <label className="mt-5 block text-sm font-semibold text-soil-900" htmlFor="district">
                {t('Upazila / district', 'উপজেলা / জেলা')}
              </label>
              <select id="district" defaultValue="shibganj" className="mt-1 w-full rounded-xl border border-soil-200 bg-white px-3 py-3 outline-none focus:ring-2 focus:ring-leaf-500">
                <option value="shibganj">{t('Shibganj, Bogura', 'শিবগঞ্জ, বগুড়া')}</option>
                <option value="sadar">{t('Sadar, Rangpur', 'সদর, রংপুর')}</option>
                <option value="tanore">{t('Tanore, Rajshahi', 'তানোর, রাজশাহী')}</option>
              </select>

              <p className="mt-5 text-sm font-semibold text-soil-900">{t('What do you grow?', 'কী চাষ করেন?')}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {CROPS.map(([id, en, bn]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleCrop(id)}
                    aria-pressed={crops.includes(id)}
                    className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${
                      crops.includes(id) ? 'border-leaf-700 bg-leaf-700 text-white' : 'border-soil-200 bg-white text-soil-700'
                    }`}
                  >
                    {t(en, bn)}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="rounded-full border border-soil-200 px-5 py-3 font-semibold text-soil-700">
                  {t('Back', 'পেছনে')}
                </button>
                <button type="submit" className="flex-1 rounded-full bg-leaf-900 py-3 font-semibold text-white hover:bg-leaf-800">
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

import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  ShieldAlert,
  ScanLine,
  Store,
  QrCode,
  Leaf,
  ArrowRight,
  Building2,
  Sprout,
  MapPin,
  BadgeCheck,
} from 'lucide-react'
import { PublicNav, Footer } from '../components/SiteChrome.jsx'
import { MockBadge } from '../components/ui.jsx'
import { useT, usePick } from '../lib/lang.jsx'
import { facts } from '../data/mock.js'

function PhoneMock() {
  const t = useT()
  return (
    <div className="relative mx-auto w-[270px] sm:w-[300px]">
      <div className="absolute -left-10 -top-6 h-40 w-40 rounded-full bg-haldi-200/70 blur-2xl" aria-hidden="true" />
      <div className="absolute -bottom-8 -right-8 h-44 w-44 rounded-full bg-leaf-300/60 blur-2xl" aria-hidden="true" />
      <div className="relative rounded-[2.4rem] border-[10px] border-leaf-950 bg-white shadow-2xl">
        <div className="mx-auto mt-2 h-1.5 w-16 rounded-full bg-soil-200" />
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-soil-700">{t('Verify product', 'পণ্য যাচাই')}</p>
            <MockBadge />
          </div>
          <div className="rounded-2xl bg-red-50 p-3 ring-1 ring-red-200">
            <div className="flex items-center gap-2 text-red-700">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              <p className="text-sm font-bold">{t('Suspect: do not buy', 'সন্দেহজনক: কিনবেন না')}</p>
            </div>
            <p className="mt-1 text-xs text-red-800/80">
              {t('Code scanned 4,212 times in 3 districts', 'কোডটি ৩ জেলায় ৪,২১২ বার স্ক্যান হয়েছে')}
            </p>
          </div>
          <div className="rounded-2xl bg-leaf-50 p-3 ring-1 ring-leaf-200">
            <div className="flex items-center gap-2 text-leaf-800">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <p className="text-sm font-bold">{t('Genuine alternative nearby', 'কাছেই আসল বিকল্প')}</p>
            </div>
            <p className="mt-1 text-xs text-leaf-900/80">Tricyzole 75 WP · ৳180</p>
            <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-leaf-800">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {t('Sonali Krishi Bitan · 1.2 km', 'সোনালী কৃষি বিতান · ১.২ কিমি')}
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-soil-100 p-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-haldi-400">
              <Leaf className="h-5 w-5 text-leaf-950" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold">{t('Free leaf scan', 'বিনামূল্যে পাতা স্ক্যান')}</p>
              <p className="text-[11px] text-soil-700">{t('Rice blast · 92% match', 'ধানের ব্লাস্ট · ৯২% মিল')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Landing() {
  const t = useT()
  const pick = usePick()

  const steps = [
    {
      icon: ScanLine,
      title: t('1. Scan a sick leaf, free', '১. অসুস্থ পাতা স্ক্যান করুন, বিনামূল্যে'),
      body: t(
        'Take a photo. Asol names the disease, how bad it is, and the active ingredient that treats it.',
        'ছবি তুলুন। “আসল” অ্যাপ রোগের নাম, কতটা ক্ষতি আর কোন উপাদানে সারবে তা জানায়।',
      ),
    },
    {
      icon: Store,
      title: t('2. Buy from a verified dealer', '২. যাচাইকৃত বিক্রেতার কাছ থেকে কিনুন'),
      body: t(
        'See nearby shops that stock genuine, registered products, with the price.',
        'কাছের যেসব দোকানে আসল, নিবন্ধিত পণ্য আছে তা দামসহ দেখুন।',
      ),
    },
    {
      icon: QrCode,
      title: t('3. Scan the pack before you pay', '৩. দাম দেওয়ার আগে প্যাক স্ক্যান করুন'),
      body: t(
        'Every coded pack is checked against the maker’s batch list. Copied codes show up at once.',
        'প্রতিটি কোডেড প্যাক কোম্পানির ব্যাচ তালিকার সাথে মেলানো হয়। নকল কোড সাথে সাথে ধরা পড়ে।',
      ),
    },
  ]

  return (
    <div className="min-h-dvh">
      <PublicNav />

      {/* Hero */}
      <section className="grain overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 md:grid-cols-[1.15fr_1fr] md:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-haldi-100 px-3 py-1 text-xs font-bold text-haldi-600">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              {t('Fake and wrong pesticides cost farmers their harvest', 'নকল ও ভুল কীটনাশকে কৃষকের ফসল নষ্ট হয়')}
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-leaf-950 sm:text-5xl">
              {t('Is your pesticide real?', 'আপনার কীটনাশক আসল তো?')}
            </h1>
            <p className="bn mt-2 text-xl font-semibold text-leaf-700 sm:text-2xl">
              {t('আপনার কীটনাশক আসল তো?', 'Is your pesticide real?')}
            </p>
            <p className="mt-5 max-w-xl text-base text-soil-700 sm:text-lg">
              {t(
                'Asol connects farmers to a network of verified input dealers. Scan any pack to check it is genuine, and get a free crop doctor that tells you exactly what to buy.',
                '“আসল” অ্যাপ কৃষকদের যাচাইকৃত উপকরণ বিক্রেতাদের সাথে যুক্ত করে। যেকোনো প্যাক স্ক্যান করে আসল কিনা দেখুন, আর বিনামূল্যে ফসলের ডাক্তার জানাবে ঠিক কী কিনবেন।',
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-full bg-leaf-900 px-6 py-3 font-semibold text-white shadow-lg shadow-leaf-900/20 hover:bg-leaf-800"
              >
                {t('Try the demo', 'ডেমো দেখুন')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-leaf-900/20 bg-white px-6 py-3 font-semibold text-leaf-900 hover:border-leaf-900/40"
              >
                {t('For dealers & companies', 'বিক্রেতা ও কোম্পানির জন্য')}
              </Link>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-soil-700">
              <BadgeCheck className="h-4 w-4 text-leaf-700" aria-hidden="true" />
              {t('Free for farmers. Paid for by dealers and input companies.', 'কৃষকের জন্য বিনামূল্যে। খরচ দেয় বিক্রেতা ও কোম্পানি।')}
            </p>
          </div>
          <PhoneMock />
        </div>
      </section>

      {/* Facts */}
      <section className="border-y border-soil-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.source}>
              <p className="text-4xl font-extrabold text-leaf-800">{f.value}</p>
              <p className="mt-1 text-sm font-semibold text-soil-900">{pick(f.label)}</p>
              <p className="mt-1 text-xs text-soil-700/80">{t('Source', 'সূত্র')}: {f.source}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
        <h2 className="text-3xl font-extrabold tracking-tight text-leaf-950">
          {t('Diagnose free. Buy genuine. Verify before you pay.', 'বিনামূল্যে রোগ নির্ণয়। আসল কিনুন। দাম দেওয়ার আগে যাচাই করুন।')}
        </h2>
        <p className="mt-3 max-w-2xl text-soil-700">
          {t(
            'A wrong diagnosis leads to the wrong chemical. A fake pack does nothing at all. Asol fixes both in one app that works in Bangla.',
            'ভুল রোগ নির্ণয়ে ভুল ওষুধ কেনা হয়। নকল প্যাক কোনো কাজই করে না। “আসল” বাংলায় এক অ্যাপেই দুটোর সমাধান দেয়।',
          )}
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-3xl border border-soil-200 bg-white p-6">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-leaf-100">
                <Icon className="h-6 w-6 text-leaf-800" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-leaf-950">{title}</h3>
              <p className="mt-2 text-sm text-soil-700">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Network */}
      <section id="network" className="scroll-mt-20 bg-leaf-950 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-haldi-400">
              {t('The verified-dealer network', 'যাচাইকৃত বিক্রেতা নেটওয়ার্ক')}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight">
              {t('Honest shops get the customers. Fakes get found.', 'সৎ দোকান পায় ক্রেতা। নকল ধরা পড়ে।')}
            </h2>
            <p className="mt-4 text-leaf-100/90">
              {t(
                'Dealers pay a small monthly fee to be listed as verified. Every diagnosis sends farmers to the nearest verified shop that has the right product in stock. Input companies print unique codes on their packs and see where copies appear.',
                'বিক্রেতারা মাসিক অল্প ফি দিয়ে যাচাইকৃত তালিকায় আসেন। প্রতিটি রোগ নির্ণয়ের পর কৃষককে কাছের যে যাচাইকৃত দোকানে সঠিক পণ্য আছে সেখানে পাঠানো হয়। কোম্পানি প্যাকে আলাদা কোড ছাপে আর নকল কোথায় পাওয়া যাচ্ছে তা দেখে।',
              )}
            </p>
            <Link to="/pricing" className="mt-6 inline-flex items-center gap-2 font-semibold text-haldi-400 hover:text-haldi-200">
              {t('See plans for dealers and companies', 'বিক্রেতা ও কোম্পানির প্ল্যান দেখুন')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1">
            {[
              { icon: Sprout, who: t('Farmers', 'কৃষক'), gets: t('Free diagnosis, genuine products, fair price', 'বিনামূল্যে রোগ নির্ণয়, আসল পণ্য, ন্যায্য দাম') },
              { icon: Store, who: t('Dealers', 'বিক্রেতা'), gets: t('Trust badge and referred customers', 'বিশ্বাসের ব্যাজ ও নতুন ক্রেতা') },
              { icon: Building2, who: t('Input companies', 'উপকরণ কোম্পানি'), gets: t('Counterfeit tracking and sales', 'নকল শনাক্ত ও বিক্রি বৃদ্ধি') },
            ].map(({ icon: Icon, who, gets }) => (
              <div key={who} className="flex items-start gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <Icon className="mt-0.5 h-6 w-6 shrink-0 text-haldi-400" aria-hidden="true" />
                <div>
                  <p className="font-bold">{who}</p>
                  <p className="text-sm text-leaf-100/80">{gets}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-leaf-950">
          {t('Walk through the farmer’s journey', 'কৃষকের যাত্রা নিজে দেখুন')}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-soil-700">
          {t('Log in with the demo account. Nothing is sent anywhere.', 'ডেমো অ্যাকাউন্টে ঢুকুন। কোনো তথ্য কোথাও পাঠানো হয় না।')}
        </p>
        <Link
          to="/login"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-haldi-400 px-6 py-3 font-bold text-leaf-950 hover:bg-haldi-500"
        >
          {t('Start the demo', 'ডেমো শুরু করুন')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      <Footer />
    </div>
  )
}

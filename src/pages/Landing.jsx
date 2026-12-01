import { Link } from 'react-router-dom'
import { ShieldAlert, ShieldCheck, MapPin, ArrowRight } from 'lucide-react'
import { PublicNav, Footer } from '../components/SiteChrome.jsx'
import { MockBadge, btn } from '../components/ui.jsx'
import { useT, usePick } from '../lib/lang.jsx'
import { facts, photos } from '../data/mock.js'

const ICON = { strokeWidth: 1.5, 'aria-hidden': true }

/** The product moment: a pack check result laid over the field photo. */
function PackCheck() {
  const t = useT()
  return (
    <div className="w-[328px] max-w-[calc(100vw-48px)] rounded-2xl border border-line bg-card p-4 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
      <p className="border-b border-line pb-3 text-[13px] leading-[1.4] text-fg2">
        {t('Example: what a farmer sees after scanning a fake pack', 'উদাহরণ: নকল প্যাক স্ক্যান করলে কৃষক যা দেখেন')}
      </p>
      <div className="mt-3 flex items-start gap-2.5">
        <ShieldAlert className="mt-0.5 h-[18px] w-[18px] shrink-0 text-alert" {...ICON} />
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[15px] font-medium text-alert">{t('Suspect, do not buy', 'সন্দেহজনক, কিনবেন না')}</p>
            <MockBadge className="shrink-0" />
          </div>
          <p className="mt-0.5 text-[13px] text-fg2">{t('Code scanned 4,212 times in 3 districts', 'কোডটি ৩ জেলায় ৪,২১২ বার স্ক্যান হয়েছে')}</p>
        </div>
      </div>
      <div className="mt-3 rounded-[10px] bg-raised px-3 py-2">
        <p className="code text-fg">KM-2311-0007</p>
        <p className="code text-[11px] text-fg3">{t('reg. no. not in registry', 'নিবন্ধন নং তালিকায় নেই')}</p>
      </div>
      <div className="mt-3 flex items-start gap-2.5 border-t border-line pt-3">
        <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-moss" {...ICON} />
        <div className="text-[13px]">
          <p className="text-fg">{t('Genuine alternative: Tricyzole 75 WP, ৳180', 'আসল বিকল্প: ট্রাইসাইজোল ৭৫ WP, ৳১৮০')}</p>
          <p className="mt-0.5 flex items-center gap-1 text-fg2">
            <MapPin className="h-3.5 w-3.5" {...ICON} />
            {t('Sonali Krishi Bitan, 1.2 km', 'সোনালী কৃষি বিতান, ১.২ কিমি')}
          </p>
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
      title: t('Photograph the sick plant', 'অসুস্থ গাছের ছবি তুলুন'),
      body: t(
        'Free for every farmer. Asol names the disease, how far it has spread, and the active ingredient that treats it.',
        'সব কৃষকের জন্য বিনামূল্যে। “আসল” রোগের নাম, কতটা ছড়িয়েছে আর কোন উপাদানে সারবে তা জানায়।',
      ),
    },
    {
      title: t('Go to a verified dealer', 'যাচাইকৃত বিক্রেতার কাছে যান'),
      body: t(
        'See the nearest shops that stock a registered product with that ingredient, and what it should cost.',
        'কাছের কোন দোকানে ওই উপাদানের নিবন্ধিত পণ্য আছে আর দাম কত হওয়া উচিত তা দেখুন।',
      ),
    },
    {
      title: t('Scan the pack before you pay', 'দাম দেওয়ার আগে প্যাক স্ক্যান করুন'),
      body: t(
        'Each code is checked against the maker’s batch list and the registry. A copied code shows up at once.',
        'প্রতিটি কোড কোম্পানির ব্যাচ তালিকা ও নিবন্ধন তালিকার সাথে মেলানো হয়। নকল কোড সাথে সাথে ধরা পড়ে।',
      ),
    },
  ]

  const parties = [
    { who: t('Farmers', 'কৃষক'), gets: t('Diagnosis, genuine products, a fair price', 'রোগ নির্ণয়, আসল পণ্য, ন্যায্য দাম'), pays: t('Free', 'বিনামূল্যে') },
    { who: t('Dealers', 'বিক্রেতা'), gets: t('Verified listing and referred customers', 'যাচাইকৃত তালিকা ও নতুন ক্রেতা'), pays: t('৳499 / month', '৳৪৯৯ / মাস') },
    { who: t('Input companies', 'উপকরণ কোম্পানি'), gets: t('Pack codes and counterfeit reports', 'প্যাক কোড ও নকলের রিপোর্ট'), pays: t('Per pack and sale', 'প্যাক ও বিক্রিপ্রতি') },
  ]

  return (
    <div className="min-h-dvh">
      <PublicNav />

      {/* Hero: text on the left, the field and the product on the right */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-12 md:min-h-[calc(100dvh-64px)] md:grid-cols-[1fr_1.05fr] md:py-16">
        <div className="rise">
          <h1 className="text-[40px] font-medium leading-[1.06] tracking-[-0.02em] text-fg sm:text-[60px] sm:tracking-[-0.03em]">
            {t('Is your pesticide real?', 'আপনার কীটনাশক আসল তো?')}
          </h1>
          <p className="bn mt-3 text-[20px] text-fg2">{t('আপনার কীটনাশক আসল তো?', 'Is your pesticide real?')}</p>
          <p className="mt-6 max-w-[34rem] text-[18px] leading-[1.6] text-fg2">
            {t(
              'Asol tells a farmer what is wrong with the crop, which shop nearby sells the right product, and whether the pack in their hand is genuine.',
              '“আসল” কৃষককে জানায় ফসলের কী হয়েছে, কাছের কোন দোকানে সঠিক পণ্য পাওয়া যায়, আর হাতের প্যাকটি আসল কিনা।',
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/login" className={btn.primary}>
              {t('Try the demo', 'ডেমো দেখুন')}
              <ArrowRight className="h-4 w-4" {...ICON} />
            </Link>
            <Link to="/pricing" className={btn.secondary}>
              {t('For dealers and companies', 'বিক্রেতা ও কোম্পানির জন্য')}
            </Link>
          </div>
          <p className="mt-6 text-[14px] text-fg3">{t('Free for farmers. Paid for by dealers and input companies.', 'কৃষকের জন্য বিনামূল্যে। খরচ দেয় বিক্রেতা ও কোম্পানি।')}</p>
        </div>

        <figure className="rise relative" style={{ animationDelay: '60ms' }}>
          <div className="relative pb-40 md:pb-0">
            <img
              src={photos.hero.src}
              alt={pick(photos.hero.alt)}
              className="aspect-[4/5] w-full rounded-2xl object-cover object-[72%_50%]"
              width="1600"
              height="1067"
            />
            <div className="absolute bottom-0 left-4 md:-left-12 md:bottom-10">
              <PackCheck />
            </div>
          </div>
          <figcaption className="mt-2 text-right text-[11px] text-fg3">{photos.hero.credit}</figcaption>
        </figure>
      </section>

      {/* Facts */}
      <section className="border-y border-line bg-card">
        <div className="mx-auto grid max-w-6xl divide-y divide-line px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {facts.map((f) => (
            <div key={f.source} className="py-8 sm:px-8 sm:first:pl-0">
              <p className="num text-[32px] font-medium leading-none text-fg">{f.value}</p>
              <p className="mt-3 text-[15px] text-fg2">{pick(f.label)}</p>
              <p className="mt-2 text-[12px] text-fg3">{f.source}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <div className="max-w-2xl">
          <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-0.01em]">
            {t('A wrong diagnosis sells the wrong chemical. A fake pack does nothing at all.', 'ভুল রোগ নির্ণয়ে ভুল ওষুধ কেনা হয়। নকল প্যাক কোনো কাজই করে না।')}
          </h2>
          <p className="mt-4 text-[17px] text-fg2">{t('Asol handles both in one app, in Bangla', '“আসল” বাংলায় এক অ্যাপেই দুটো সামলায়')}</p>
        </div>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-line pt-5">
              <p className="code text-fg3">0{i + 1}</p>
              <h3 className="mt-3 text-[18px] font-medium">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-fg2">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Network */}
      <section id="network" className="scroll-mt-20 border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-[14px] text-moss">{t('The verified-dealer network', 'যাচাইকৃত বিক্রেতা নেটওয়ার্ক')}</p>
            <h2 className="mt-3 text-[32px] font-medium leading-[1.15] tracking-[-0.01em]">
              {t('Honest shops get the customers. Fakes get found.', 'সৎ দোকান পায় ক্রেতা। নকল ধরা পড়ে।')}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-fg2">
              {t(
                'Every diagnosis sends the farmer to the nearest verified shop that has the right product. Input companies print a unique code on each pack and see where copies turn up.',
                'প্রতিটি রোগ নির্ণয়ের পর কৃষককে কাছের যে যাচাইকৃত দোকানে সঠিক পণ্য আছে সেখানে পাঠানো হয়। কোম্পানি প্রতিটি প্যাকে আলাদা কোড ছাপে আর নকল কোথায় পাওয়া যাচ্ছে তা দেখে।',
              )}
            </p>
            <Link to="/pricing" className={`${btn.quiet} mt-6 text-moss hover:text-moss-dark`}>
              {t('See plans', 'প্ল্যান দেখুন')} <ArrowRight className="h-4 w-4" {...ICON} />
            </Link>
          </div>
          <div className="self-start rounded-2xl border border-line bg-card">
            <div className="grid grid-cols-[1fr_1.6fr_auto] gap-4 border-b border-line px-5 py-3 text-[12px] text-fg3">
              <span>{t('Who', 'কে')}</span>
              <span>{t('Gets', 'পায়')}</span>
              <span>{t('Pays', 'দেয়')}</span>
            </div>
            {parties.map((p) => (
              <div key={p.who} className="grid grid-cols-[1fr_1.6fr_auto] gap-4 border-b border-line px-5 py-4 text-[15px] last:border-0">
                <span className="text-fg">{p.who}</span>
                <span className="text-fg2">{p.gets}</span>
                <span className="text-right text-fg">{p.pays}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-card p-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-[24px] font-medium">{t('Walk through a farmer’s morning', 'একজন কৃষকের সকালটা দেখুন')}</h2>
            <p className="mt-2 text-[15px] text-fg2">{t('Demo account, mock data. Nothing you type leaves the browser.', 'ডেমো অ্যাকাউন্ট, নমুনা তথ্য। আপনি যা লেখেন তা ব্রাউজারের বাইরে যায় না।')}</p>
          </div>
          <Link to="/login" className={btn.primary}>
            {t('Start the demo', 'ডেমো শুরু করুন')} <ArrowRight className="h-4 w-4" {...ICON} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

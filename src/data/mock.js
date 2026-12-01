// ─────────────────────────────────────────────────────────────
// ALL DATA IN THIS FILE IS HARD-CODED MOCK DATA FOR A STATIC PROTOTYPE.
// People, dealers, brands, batch codes and registration numbers are fictional.
// No API calls, no backend, no AI/ML. Results are pre-written examples.
// ─────────────────────────────────────────────────────────────

export const farmer = {
  name: { en: 'Rahima Begum', bn: 'রহিমা বেগম' },
  village: { en: 'Kichak, Shibganj, Bogura', bn: 'কিচক, শিবগঞ্জ, বগুড়া' },
  crops: [
    { en: 'Boro rice · 1.5 bigha', bn: 'বোরো ধান · ১.৫ বিঘা' },
    { en: 'Potato · 0.5 bigha', bn: 'আলু · ০.৫ বিঘা' },
  ],
  savedThisSeason: 2350,
}

export const weather = [
  { day: { en: 'Today', bn: 'আজ' }, temp: 27, rain: 10, icon: 'sun' },
  { day: { en: 'Tue', bn: 'মঙ্গল' }, temp: 26, rain: 5, icon: 'sun' },
  { day: { en: 'Wed', bn: 'বুধ' }, temp: 24, rain: 70, icon: 'rain' },
  { day: { en: 'Thu', bn: 'বৃহস্পতি' }, temp: 25, rain: 40, icon: 'cloud' },
]

export const sprayWindow = {
  when: { en: 'Tomorrow, 7–10 AM', bn: 'আগামীকাল, সকাল ৭–১০টা' },
  why: {
    en: 'Low wind and no rain for 24 h after spraying. Rain on Wednesday would wash the fungicide off.',
    bn: 'বাতাস কম, স্প্রের পর ২৪ ঘণ্টা বৃষ্টি নেই। বুধবারের বৃষ্টিতে ছত্রাকনাশক ধুয়ে যেতে পারে।',
  },
}

export const dealers = [
  {
    id: 'd1',
    name: { en: 'Sonali Krishi Bitan', bn: 'সোনালী কৃষি বিতান' },
    place: { en: 'Shibganj Bazar', bn: 'শিবগঞ্জ বাজার' },
    km: 1.2,
    rating: 4.8,
    scans: 1284,
    since: { en: 'Verified since Mar 2026', bn: 'মার্চ ২০২৬ থেকে যাচাইকৃত' },
    stock: true,
  },
  {
    id: 'd2',
    name: { en: 'Mollah Seed & Fertiliser', bn: 'মোল্লা বীজ ও সার ঘর' },
    place: { en: 'Mohasthan', bn: 'মহাস্থান' },
    km: 3.6,
    rating: 4.6,
    scans: 842,
    since: { en: 'Verified since Jun 2026', bn: 'জুন ২০২৬ থেকে যাচাইকৃত' },
    stock: true,
  },
  {
    id: 'd3',
    name: { en: 'Nabil Agro Point', bn: 'নাবিল এগ্রো পয়েন্ট' },
    place: { en: 'Amtoli Hat', bn: 'আমতলী হাট' },
    km: 5.1,
    rating: 4.5,
    scans: 517,
    since: { en: 'Verified since Aug 2026', bn: 'আগস্ট ২০২৬ থেকে যাচাইকৃত' },
    stock: false,
  },
]

export const alerts = [
  {
    level: 'danger',
    title: { en: 'Suspect batch reported near you', bn: 'আপনার এলাকায় সন্দেহজনক ব্যাচ' },
    body: {
      en: '“Kiranmax 75 WP” batch KM-2311 scanned 4,212 times in 3 districts. Do not buy.',
      bn: '“কিরণম্যাক্স ৭৫ WP” ব্যাচ KM-2311 তিন জেলায় ৪,২১২ বার স্ক্যান হয়েছে। কিনবেন না।',
    },
    time: { en: '2 h ago', bn: '২ ঘণ্টা আগে' },
  },
  {
    level: 'warn',
    title: { en: 'Blast risk rising in Bogura', bn: 'বগুড়ায় ব্লাস্ট রোগের ঝুঁকি বাড়ছে' },
    body: {
      en: '38 farmers in Shibganj reported blast-like spots this week. Check your leaves.',
      bn: 'এই সপ্তাহে শিবগঞ্জে ৩৮ জন কৃষক ব্লাস্টের মতো দাগ দেখেছেন। পাতা পরীক্ষা করুন।',
    },
    time: { en: 'Yesterday', bn: 'গতকাল' },
  },
]

export const recentScans = [
  {
    crop: { en: 'Boro rice', bn: 'বোরো ধান' },
    result: { en: 'Rice blast · moderate', bn: 'ধানের ব্লাস্ট · মাঝারি' },
    date: { en: '28 Nov', bn: '২৮ নভেম্বর' },
    tone: 'warn',
  },
  {
    crop: { en: 'Potato', bn: 'আলু' },
    result: { en: 'Healthy', bn: 'সুস্থ' },
    date: { en: '21 Nov', bn: '২১ নভেম্বর' },
    tone: 'ok',
  },
  {
    crop: { en: 'Potato', bn: 'আলু' },
    result: { en: 'Early blight · low', bn: 'আগাম ধসা · কম' },
    date: { en: '9 Nov', bn: '৯ নভেম্বর' },
    tone: 'warn',
  },
]

// District risk tiles for the static outbreak map (0 = none, 3 = high). Illustrative only.
export const districtRisk = [
  { id: 'Rangpur', x: 70, y: 40, r: 1 },
  { id: 'Dinajpur', x: 25, y: 30, r: 0 },
  { id: 'Gaibandha', x: 105, y: 70, r: 2 },
  { id: 'Joypurhat', x: 30, y: 85, r: 1 },
  { id: 'Bogura', x: 75, y: 110, r: 3 },
  { id: 'Naogaon', x: 20, y: 130, r: 2 },
  { id: 'Sirajganj', x: 105, y: 150, r: 1 },
  { id: 'Natore', x: 50, y: 160, r: 0 },
]

// ── Verify-input demo examples ─────────────────────────────────
export const verifyExamples = {
  genuine: {
    code: 'FSL-7Q2K-9381',
    status: 'genuine',
    product: { en: 'Tricyzole 75 WP', bn: 'ট্রাইসাইজোল ৭৫ WP' },
    ingredient: { en: 'Tricyclazole 75%', bn: 'ট্রাইসাইক্লাজোল ৭৫%' },
    maker: { en: 'Sabuj Crop Care Ltd. (fictional)', bn: 'সবুজ ক্রপ কেয়ার লি. (কাল্পনিক)' },
    reg: 'AP-DEMO-1142',
    batch: 'TZ-2609-04',
    mfg: { en: 'Sep 2026', bn: 'সেপ্টেম্বর ২০২৬' },
    exp: { en: 'Aug 2028', bn: 'আগস্ট ২০২৮' },
    soldBy: { en: 'Sonali Krishi Bitan · Verified dealer', bn: 'সোনালী কৃষি বিতান · যাচাইকৃত বিক্রেতা' },
    firstScan: true,
    price: 180,
  },
  suspect: {
    code: 'KM-2311-0007',
    status: 'suspect',
    product: { en: 'Kiranmax 75 WP', bn: 'কিরণম্যাক্স ৭৫ WP' },
    ingredient: { en: 'Claimed: Tricyclazole 75%', bn: 'দাবি: ট্রাইসাইক্লাজোল ৭৫%' },
    maker: { en: 'Not found in registry', bn: 'নিবন্ধন তালিকায় নেই' },
    reg: { en: 'No match', bn: 'মেলেনি' },
    batch: 'KM-2311',
    reasons: [
      {
        en: 'This code has been scanned 4,212 times in Bogura, Naogaon and Gaibandha. A real code is scanned once.',
        bn: 'এই কোড বগুড়া, নওগাঁ ও গাইবান্ধায় ৪,২১২ বার স্ক্যান হয়েছে। আসল কোড একবারই স্ক্যান হয়।',
      },
      {
        en: 'Registration number on the label does not match any registered product.',
        bn: 'লেবেলের নিবন্ধন নম্বর কোনো নিবন্ধিত পণ্যের সাথে মেলেনি।',
      },
      {
        en: 'Seller is not an Asol verified dealer.',
        bn: 'বিক্রেতা “আসল” অ্যাপে যাচাইকৃত নন।',
      },
    ],
  },
}

// ── Leaf-scan demo result ───────────────────────────────────────
export const scanResult = {
  crop: { en: 'Boro rice', bn: 'বোরো ধান' },
  spots: { en: '3 lesions found', bn: '৩টি দাগ পাওয়া গেছে' },
  disease: { en: 'Rice blast', bn: 'ধানের ব্লাস্ট রোগ' },
  latin: 'Magnaporthe oryzae',
  confidence: 92,
  severity: { en: 'Moderate · 3 of 3 stems show lesions', bn: 'মাঝারি · ৩টি কাণ্ডের ৩টিতেই দাগ' },
  others: [
    { name: { en: 'Brown spot', bn: 'বাদামি দাগ রোগ' }, p: 6 },
    { name: { en: 'Sheath blight', bn: 'খোল পোড়া রোগ' }, p: 2 },
  ],
  signs: {
    en: 'Dark brown to black bands at the stem nodes, the node blast form of the disease',
    bn: 'কাণ্ডের গিঁটে গাঢ় বাদামি থেকে কালো দাগ, যা গিঁট ব্লাস্ট নামে পরিচিত',
  },
  steps: [
    {
      en: 'Stop extra urea for now: high nitrogen makes blast worse.',
      bn: 'আপাতত বাড়তি ইউরিয়া দেবেন না: বেশি নাইট্রোজেনে ব্লাস্ট বাড়ে।',
    },
    {
      en: 'Keep 2–3 cm of standing water in the field.',
      bn: 'জমিতে ২–৩ সেমি পানি ধরে রাখুন।',
    },
    {
      en: 'Spray a tricyclazole fungicide in the spray window. Use the dose on the label.',
      bn: 'স্প্রে-সময়ে ট্রাইসাইক্লাজোল ছত্রাকনাশক দিন। লেবেলের মাত্রা মানুন।',
    },
  ],
  products: [
    { name: 'Tricyzole 75 WP', size: '100 g', price: 180, dealer: 'd1' },
    { name: 'Blastop 75 WG', size: '80 g', price: 165, dealer: 'd2' },
  ],
}

// ── Pricing ─────────────────────────────────────────────────────
export const plans = [
  {
    id: 'farmer',
    name: { en: 'Farmer', bn: 'কৃষক' },
    price: { en: 'Free', bn: 'বিনামূল্যে' },
    per: { en: 'forever', bn: 'সবসময়' },
    who: { en: 'For every farmer', bn: 'সব কৃষকের জন্য' },
    features: [
      { en: 'Unlimited leaf scans', bn: 'যত খুশি পাতা স্ক্যান' },
      { en: 'Verify any product code', bn: 'যেকোনো পণ্যের কোড যাচাই' },
      { en: 'Spray-window alerts by SMS', bn: 'এসএমএসে স্প্রে-সময়ের সতর্কতা' },
      { en: 'Works on basic phones via voice call (planned)', bn: 'সাধারণ ফোনে ভয়েস কলে (পরিকল্পিত)' },
    ],
  },
  {
    id: 'dealer',
    name: { en: 'Verified Dealer', bn: 'যাচাইকৃত বিক্রেতা' },
    price: { en: '৳499', bn: '৳৪৯৯' },
    per: { en: 'per month', bn: 'প্রতি মাস' },
    who: { en: 'For village input shops', bn: 'গ্রামের কৃষি-উপকরণ দোকানের জন্য' },
    featured: true,
    features: [
      { en: 'Green “Verified” badge on the map', bn: 'ম্যাপে সবুজ “যাচাইকৃত” ব্যাজ' },
      { en: 'Farmers sent to you after each diagnosis', bn: 'প্রতিটি রোগ নির্ণয়ের পর কৃষক আপনার দোকানে' },
      { en: 'Stock and sales ledger', bn: 'স্টক ও বিক্রির খাতা' },
      { en: 'Demand alerts before outbreaks', bn: 'রোগ ছড়ানোর আগেই চাহিদার আভাস' },
    ],
  },
  {
    id: 'company',
    name: { en: 'Input Company', bn: 'উপকরণ কোম্পানি' },
    price: { en: '5% + ৳0.50', bn: '৫% + ৳০.৫০' },
    per: { en: 'per referred sale · per coded pack', bn: 'প্রতি রেফার্ড বিক্রি · প্রতি কোডেড প্যাক' },
    who: { en: 'For registered agrochemical and seed brands', bn: 'নিবন্ধিত কীটনাশক ও বীজ কোম্পানির জন্য' },
    features: [
      { en: 'Unique scannable codes on every pack', bn: 'প্রতিটি প্যাকে আলাদা স্ক্যান-কোড' },
      { en: 'Counterfeit hotspot reports', bn: 'নকল পণ্যের হটস্পট রিপোর্ট' },
      { en: 'Anonymised regional disease trends', bn: 'নাম-গোপন আঞ্চলিক রোগ-প্রবণতা' },
    ],
  },
  {
    id: 'ngo',
    name: { en: 'NGO / MFI', bn: 'এনজিও / এমএফআই' },
    price: { en: '৳300', bn: '৳৩০০' },
    per: { en: 'per farmer per year', bn: 'প্রতি কৃষক প্রতি বছর' },
    who: { en: 'For programmes and lenders', bn: 'প্রকল্প ও ঋণদাতাদের জন্য' },
    features: [
      { en: 'Field-officer dashboard', bn: 'মাঠকর্মীর ড্যাশবোর্ড' },
      { en: 'Yield and input-spend reports per farmer', bn: 'কৃষকভিত্তিক ফলন ও খরচের রিপোর্ট' },
      { en: 'Bulk onboarding', bn: 'একসাথে অনেক কৃষক যুক্ত করা' },
    ],
  },
]

// Landing-page facts. Each has a source shown on the page.
export const facts = [
  {
    value: '45%',
    label: {
      en: 'of Bangladesh’s workers are employed in agriculture',
      bn: 'বাংলাদেশের কর্মজীবীদের কৃষিতে নিযুক্ত',
    },
    source: 'BBS Labour Force Survey 2022 (45.33%)',
  },
  {
    value: '৳15,000 cr',
    label: { en: 'a year: the size of the pesticide market', bn: 'বছরে কীটনাশকের বাজারের আকার' },
    source: 'Daily Observer, 30 Jul 2026',
  },
  {
    value: '~1 lakh',
    label: {
      en: 'registered agro-input dealers, with no certification scheme yet',
      bn: 'নিবন্ধিত কৃষি-উপকরণ বিক্রেতা, এখনো কোনো সনদ ব্যবস্থা নেই',
    },
    source: 'CABI PlantwisePlus, 2024',
  },
]

// Photos (real, freely licensed, see README "Image credits")
export const photos = {
  hero: {
    src: '/photos/paddy-farmer-rajshahi.webp',
    alt: { en: 'A farmer weeding a Boro rice trial plot at BRRI Rajshahi', bn: 'ব্রি রাজশাহীতে বোরো ধানের প্লটে আগাছা পরিষ্কার করছেন একজন কৃষক' },
    credit: 'Photo: Tahmid Reza, CC BY-SA 4.0, via Wikimedia Commons',
  },
  field: {
    src: '/photos/paddy-gaibandha.webp',
    alt: { en: 'Transplanted paddy in Gaibandha, Bangladesh', bn: 'গাইবান্ধায় রোপণ করা ধানক্ষেত' },
    credit: 'Photo: Ibrahim Husain Meraj, CC BY-SA 3.0, via Wikimedia Commons',
  },
  blast: {
    src: '/photos/rice-blast-leaf.webp',
    alt: { en: 'Rice stems with node blast lesions', bn: 'গিঁট ব্লাস্টে আক্রান্ত ধানের কাণ্ড' },
    credit: 'Photo: Donald Groth, LSU AgCenter, Bugwood.org, public domain, via Wikimedia Commons (cropped)',
  },
}

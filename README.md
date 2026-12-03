# Asol · আসল

**Verified farm inputs + a free crop doctor for Bangladeshi farmers.**

> *Asol* (আসল) means **"genuine"** in Bangla.

**Live demo:** https://asol-bd.vercel.app &nbsp;·&nbsp; **Team:** Candy Crush (AM26-0206) &nbsp;·&nbsp; **Event:** Aethermind 2026, BUCC &nbsp;·&nbsp; **Category:** Agriculture / Agritech

> **Round 1 build: static frontend mockup only.** There is no backend, no database, no AI/ML code and no API calls in this repository. Every dealer, brand, batch code, farmer and result in the app is hard-coded, fictional mock data (see [`src/data/mock.js`](src/data/mock.js)). Screens that show "AI" output carry a **"Demo · mock output"** label.

![Asol landing page](docs/screenshots/01-landing.png)

---

## The problem

A farmer's crop gets sick. They walk to the village input shop and buy whatever the shopkeeper suggests. Two things often go wrong:

1. **Wrong product.** The disease is misdiagnosed, so the wrong chemical is sprayed, at the wrong time.
2. **Fake or substandard product.** The pack looks real but is counterfeit, adulterated or unregistered, so it does nothing at all.

The farmer loses the money and the harvest, and the honest dealer down the road loses a customer.

| Fact | Source |
|---|---|
| Agriculture employs **45.33%** of Bangladesh's workforce (2022). | BBS Labour Force Survey 2022, via [The Daily Star](https://www.thedailystar.net/node/3283936) |
| Bangladesh's pesticide market is estimated at about **Tk 15,000 crore** a year. Around **40,000–45,000 tonnes** of pesticides are imported a year. | [Daily Observer, 30 Jul 2026](https://observerbd.com/news/585587) |
| About **90,000–100,000** registered agro-input dealers exist, and a dealer certification scheme is still being developed. | [CABI PlantwisePlus, 2024](https://blog.plantwise.org/2024/05/27/plantwiseplus-develops-agro-input-dealer-training-scheme/) |
| Officials, researchers and industry say counterfeit and adulterated inputs are reducing productivity. The 2026 "Say No to Counterfeit and Fake Agricultural Inputs" roundtable called for stricter monitoring. | [The Financial Express, Aug 2026](https://thefinancialexpress.com.bd/trade/say-no-to-illicit-roundtable-calls-for-stricter-monitoring-to-prevent-counterfeit-agricultural-inputs) |

There is **no national dataset on how many inputs sold are fake**. That gap is part of the problem, and the scan data Asol collects would help fill it.

## Our solution

Asol is a Bangla-first mobile app built around a **verified-dealer network**:

| For | What they get | Who pays |
|---|---|---|
| **Farmers** | A free leaf-photo **crop doctor** (diagnosis, severity, what to do, the right active ingredient, the best spray time). A **pack-code check** before paying. Alerts about fake batches nearby. | Free, always |
| **Input dealers** | A green **"Verified" badge**, farmers referred after each diagnosis, a stock ledger and demand alerts. | ৳499 / month |
| **Input companies** | Unique scannable codes on packs, **counterfeit hotspot** reports and referred sales. | 5% referral commission + ৳0.50 per coded pack |
| **NGOs / MFIs** | A field-officer dashboard and per-farmer yield and input-spend reports. | ৳300 / farmer / year |

The leaf scan is the free hook that brings farmers in. The verified network is the differentiator and the main source of revenue.

## Screens in this prototype

| # | Screen | Route |
|---|---|---|
| 1 | Landing page | `/#/` |
| 2 | Onboarding: role → phone/OTP (mock) → farm details and language | `/#/login` |
| 3 | Farmer dashboard: alerts, weather, spray window, verified dealers, outbreak map | `/#/app` |
| 4 | **Crop doctor**: leaf scan → diagnosis → steps → genuine products nearby | `/#/app/scan` (`?show=result` jumps to the result) |
| 5 | **Verify pack**: genuine vs. suspect result, with a report button | `/#/app/verify` (`?show=genuine` or `?show=suspect`) |
| 6 | Pricing and business model | `/#/pricing` |

Every screen has an **English / বাংলা** toggle.

| Dashboard | Crop doctor |
|---|---|
| ![Dashboard](docs/screenshots/03-dashboard.png) | ![Leaf scan result](docs/screenshots/04-leaf-scan.png) |
| **Verify: suspect pack** | **Pricing** |
| ![Verify suspect](docs/screenshots/05-verify-suspect.png) | ![Pricing](docs/screenshots/06-pricing.png) |
| **Onboarding** | **Mobile** |
| ![Onboarding](docs/screenshots/02-onboarding.png) | <img src="docs/screenshots/07-mobile-dashboard.png" width="260" alt="Mobile dashboard"> |

## UN SDG alignment

- **Primary: SDG Target 2.3.** By 2030, double the agricultural productivity and incomes of small-scale food producers.
  - Indicator 2.3.1: volume of production per labour unit.
  - Indicator 2.3.2: average income of small-scale food producers.
- **Secondary: SDG Target 12.4.** Environmentally sound management of chemicals, and less release of them to soil and water. Fewer wrong or unnecessary sprays means less chemical in fields and rivers.

**What we will measure in the pilot:**
- Yield per bigha against a control group.
- Input spend per season.
- Share of purchases that are verified-genuine.
- Number of wrong-product sprays avoided.
- Suspect packs reported.
- Dealer income.

## Tech stack (Round 1)

- React 19 + Vite 8 (static single-page app, `HashRouter` so every screen works as plain static files)
- Tailwind CSS 4
- lucide-react icons
- Self-hosted fonts: Instrument Sans, Hind Siliguri (Bangla) and IBM Plex Mono, via Fontsource
- Hosted on Vercel as static files

### Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs static files to dist/
```

## Planned Round 3 architecture (described only; not built yet)

None of the following exists in this repository yet. It will be built after the Round 1 restriction ends.

1. **Mobile client.** This React UI becomes an installable PWA that works offline first. Scans are queued without a connection and synced later. A voice/IVR channel will serve farmers who have basic phones.
2. **API layer.** A stateless REST API handles auth (phone OTP), farmers, dealers, products, scans and reports.
3. **Pack verification service.** Input companies upload batch lists. Each pack gets a unique, single-use code under a scratch panel. On each scan, the service:
   - checks the code against the batch list and the official pesticide registration list;
   - counts **how many times and where** the code has been scanned before;
   - flags codes scanned many times, in impossible locations, or from expired batches.

   This is rule-based logic plus anomaly scoring, not a chatbot.
4. **Crop-doctor model (the real AI logic).**
   - An image classifier, fine-tuned on Bangladeshi rice, potato, jute and vegetable diseases, returns disease probabilities and an estimated lesion area (severity).
   - A **decision layer** turns that into advice. It combines the diagnosis with crop stage, local weather forecasts (rain or wind in the next 24 h decides the spray window) and the national recommendations for the right active ingredient. It then matches the ingredient to **in-stock products at verified dealers nearby**.
   - Low-confidence results go to a human agronomist (an extension officer) for review.
5. **Outbreak and counterfeit intelligence.** Scan and report data, made anonymous and grouped by upazila, feeds disease-outbreak heatmaps and counterfeit-hotspot maps. These are sold as aggregate reports to input companies and shared free with the extension department (DAE).
6. **Data and privacy.**
   - Farmers' phone numbers and locations are never sold.
   - Companies only see aggregated data.
   - Dealers only see referrals that farmers choose to share.

## AI tools used

| Tool | What it was used for |
|---|---|
| **Claude Code** (Anthropic, Claude Opus 5.5 model) | Idea research and web searches for statistics; writing the React/Tailwind frontend code; drafting the English and Bangla UI copy; drawing the flat SVG logo mark; a design clean-up pass that follows the open-source *unslop* guide (see below); writing this README, the pitch deck and the video script; building the submitted 2:45 pitch video in HyperFrames (screen captures of the live prototype, motion graphics, captions timed to Nahid's narration) and normalising its audio loudness. |
| **OpenAI Codex** | Helped edit the Round 1 pitch materials, and made an alternative 3:00 cut of the video (HyperFrames motion graphics, captions, and locally synthesised instrumental music) that was **not** the version submitted. |
| **faster-whisper** (Whisper `small.en`, run locally) | Speech-to-text with word timings on Nahid's recording, used only to time the video's captions. Caption text is the team's own script. |

**AI-generated images:**
- The only AI-generated graphic is the small Asol logo mark and favicon: a flat SVG written by Claude Code.
- The pitch video is not AI-generated footage: it shows real screens of the prototype, real photographs and Nahid's own voice. Its titles, diagrams and animations were written as code with AI help (Claude Code, HyperFrames). There is no background music in the submitted video.
- All photos are real photographs by named photographers, listed under *Image credits* below. None of them is AI-generated.

## Image credits

All photos come from Wikimedia Commons under free licenses. They were resized and converted to WebP; the rice-blast photo was also cropped. Each credit is also shown in the app next to the photo and in the footer.

| File in this repo | Original | Author | License |
|---|---|---|---|
| `public/photos/paddy-farmer-rajshahi.webp` | [Farmer working in a Paddy Field in BRRI Rajshahi.jpg](https://commons.wikimedia.org/wiki/File:Farmer_working_in_a_Paddy_Field_in_BRRI_Rajshahi.jpg) | Tahmid Reza | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `public/photos/paddy-gaibandha.webp` | [Paddy field, Gaibandha, Bangladesh 1.JPG](https://commons.wikimedia.org/wiki/File:Paddy_field,_Gaibandha,_Bangladesh_1.JPG) | Ibrahim Husain Meraj | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `public/photos/rice-blast-leaf.webp` | [Rice blast symptoms.jpg](https://commons.wikimedia.org/wiki/File:Rice_blast_symptoms.jpg) | Donald Groth, LSU AgCenter, Bugwood.org | Public domain |

**Map data:** the district borders on the dashboard's blast-report map come from [geoBoundaries](https://www.geoboundaries.org) (gbOpen BGD ADM2, 2020; source BBS and OCHA ROAP), licensed [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/). They were simplified and converted into static SVG paths in `src/data/nwDistricts.js`. The report counts on the map are mock data.

The two CC BY-SA photos (as modified here) are shared under the same CC BY-SA licenses, not under this repo's MIT license.

## External libraries and open-source tools

| Library / tool | License | Use |
|---|---|---|
| [React](https://react.dev) and React DOM | MIT | UI |
| [React Router](https://reactrouter.com) | MIT | Screen routing |
| [Vite](https://vite.dev) and @vitejs/plugin-react | MIT | Build tool |
| [Tailwind CSS](https://tailwindcss.com) and @tailwindcss/vite | MIT | Styling |
| [lucide-react](https://lucide.dev) | ISC | Icons |
| [Fontsource](https://fontsource.org): Instrument Sans, Hind Siliguri, IBM Plex Mono | SIL OFL 1.1 | Self-hosted fonts |
| [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)) | CC BY 4.0 | Design guide followed for the UI clean-up (spacing, colour, type rules). No code from it is included |
| [Wikimedia Commons](https://commons.wikimedia.org) | see *Image credits* | Source of the three photos |
| [geoBoundaries](https://www.geoboundaries.org) | CC BY 3.0 IGO | District borders for the dashboard map, converted to static SVG |
| [HyperFrames](https://hyperframes.heygen.com) (with GSAP) | Apache-2.0 (GSAP: GreenSock standard license) | Making and rendering the pitch video from HTML |
| puppeteer-core | Apache-2.0 | Capturing screens of the live prototype for the video |
| FFmpeg | LGPL/GPL | Measuring and normalising the video's audio |
| Sound effects bundled with HyperFrames (from Pixabay) | Pixabay Content License | Click, whoosh and pop sounds in the video |
| [oxlint](https://oxc.rs) | MIT | Linting |
| [Vercel](https://vercel.com) and Vercel CLI | — | Static hosting |
| Microsoft Edge (headless) | — | README screenshots and the deck PDF export |
| Node.js and npm | MIT / Artistic-2.0 | Running the build |
| Git and GitHub CLI (`gh`) | GPL-2.0 / MIT | Version control and creating the repo |
| Python (with Pillow) | PSF / MIT-CMU | Small helper scripts for checking screenshots and the PDF (not part of the app) |

## Team: Candy Crush (AM26-0206)

| Name | Role |
|---|---|
| Nahid Ibn Zaman | Frontend & product |
| Farhan Ishraq Ifti | Research & pitch |
| S M Kaif | QA and testing |
| Mobassher Mahmud Mejba | Market research |

## Submission materials

- Live prototype: https://asol-bd.vercel.app
- Pitch deck: [`CandyCrush_Aethermind2026_Deck.pdf`](CandyCrush_Aethermind2026_Deck.pdf)
- Video pitch (2:45): https://youtu.be/ZSfjRD55zbk
- Video script: [`VIDEO_SCRIPT.md`](VIDEO_SCRIPT.md)

### Round 1 submission commit

| | |
|---|---|
| Team code | **AM26-0206** |
| Git tag | [`round1-submission`](https://github.com/nahidzaman1996271-sketch/asol-aethermind2026/tree/round1-submission) |
| Last content commit before the tag | [`7b0634a`](https://github.com/nahidzaman1996271-sketch/asol-aethermind2026/commit/7b0634a) ("List all four registered members and full AI/tool disclosures") |
| Full history | [All commits](https://github.com/nahidzaman1996271-sketch/asol-aethermind2026/commits/main) |

The `round1-submission` tag marks the exact commit submitted for Round 1. It contains only the static frontend and documentation. Any commits after this tag were made later.

## License

[MIT](LICENSE) © 2026 Team Candy Crush

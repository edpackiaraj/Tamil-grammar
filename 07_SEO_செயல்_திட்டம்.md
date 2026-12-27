# தமிழ் இலக்கண இணையதளம் — முழுமையான SEO செயல் திட்டம் (நிரல் இன்றி)

> **குறிப்பு:** இது கட்டம் 5-இன் விரிவான SEO செயல் திட்ட ஆவணம் ஆகும் (நிரல் / code இன்றி). அனைத்துப் பொதுப் பக்கங்களும் (**80 பாடங்கள் + கருவிகள் + தகவல் பக்கங்கள்**) தமிழ், ஆங்கிலம், தங்கிலிஷ் (Tanglish) தேடல்களில் முன்னிலை பெறவும், பாதுகாக்கப்பட்ட பகுதிகள் தேடுபொறியில் வராமல் தடுக்கவும் இவ்வமைப்பு வடிவமைக்கப்படுகிறது.

---

## 1. முத்திறத் தேடுசொல் உத்தி (Tamil + English + Tanglish Keyword Strategy)

| பக்கப் பிரிவு | தமிழ் தேடுசொற்கள் | ஆங்கிலத் தேடுசொற்கள் | தங்கிலிஷ் (Tanglish) தேடுசொற்கள் |
| :--- | :--- | :--- | :--- |
| **முகப்பு (`/`)** | தமிழ் இலக்கணம் கற்க, தமிழ் இலக்கணப் பாடங்கள் | Learn Tamil grammar online, Tamil grammar lessons | Tamil ilakkanam karka, Tamil grammar lessons |
| **எழுத்து, சொல், பொருள், யாப்பு, அணி (80 பாடங்கள்)** | வேற்றுமை இலக்கணம், வல்லினம் மிகும் இடங்கள், வெண்பா இலக்கணம் | Tamil cases, Tamil sandhi rules, Venba meter | vetrumai ilakkanam, vallinam migum idangal, alagiduthal |
| **இலக்கணப் பிழை திருத்தி (`/grammar-checker`)** | தமிழ் இலக்கணப் பிழை திருத்தி, ஒற்றுப் பிழை திருத்தி | Tamil grammar checker, Tamil sandhi checker | Tamil pizhai thiruthi, otru pizhai checker |
| **சந்தேகத் தீர்ப்பகம் (`/ask-doubt`)** | தமிழ் இலக்கணச் சந்தேகம், தொல்காப்பியம் நன்னூல் விளக்கம் | Tamil grammar doubts with proof, Tolkappiyam vs Nannool | Tamil ilakkanam doubt, nannool vs tolkappiyam |
| **இரண்டாம் மொழி (`/learn/second-language`)** | பேச்சுத் தமிழிலிருந்து எழுத்துத் தமிழ் | Spoken Tamil to written Tamil grammar | pechu tamil to ezhuthu tamil, learn Tamil grammar |
| **கலைச்சொல் அகராதி (`/glossary`)** | இலக்கணக் கலைச்சொற்கள் பொருள் | Tamil grammar glossary, Tamil literary terms | ilakkana kalaichorkal, yappu terms Tamil |

---

## 2. Title Tag & Meta Description வடிவமைப்பு விதிகள்
* **Title Tag நீளம்:** `50–60` எழுத்துகளுக்குள் (மொபைல் தேடலில் வெட்டுப்படாமல் இருக்க).
  * *பாடப் பக்க மாதிரி:* `[பாடத் தலைப்பு] | விதிவரு தமிழ் இலக்கணம் — பாடம் [எண்]`
  * *கருவிப் பக்க மாதிரி:* `தமிழ் இலக்கணப் பிழை திருத்தி | உடனடி விதி & பாட இணைப்பு`
* **Meta Description நீளம்:** `140–155` எழுத்துகளுக்குள் — பயனருக்குக் கிடைக்கும் நன்மை + மூல நூல் ஆதாரம் தெளிவாக இருக்க வேண்டும்.
  * *பாடப் பக்க மாதிரி:* `[தலைப்பு] விதியை 8-படி விதிவரு முறையில் கற்கவும். தொல்காப்பியம், நன்னூல், வீரமாமுனிவர் உரை ஒப்பீடு & பயிற்சிகளுடன்.`

---

## 3. URL கட்டமைப்பு, Canonical & Hreflang விதிகள்
* **URL Slug விதி:** அனைத்து 80 பாடங்களுக்கும் குறுகிய, நிலையான Romanized Slugs ([02_பாடத்திட்ட_அட்டவணை_50_பாடங்கள்.md](file:///c:/Users/edpac/OneDrive/Documents/antigravity/Tamil%20grammar/02_பாடத்திட்ட_அட்டவணை_50_பாடங்கள்.md) அட்டவணையில் வரையறுக்கப்பட்டுள்ளன).
* **Canonical URL:** ஒவ்வொரு பக்கமும் தன்னைத்தானே சுட்டும் Self-referencing Canonical கொண்டிருக்கும் (UTM இணைப்புகள் மற்றும் வடிகட்டி அளவுருக்கள் நகல் பக்கங்களாகக் கருதப்படாது).
* **மொழி & வட்டாரக் குறியீடு (`hreflang`):** முதன்மை மொழி `ta` (மற்றும் `ta-IN`); ஆங்கில விளக்கப் பகுதிகள் இருப்பின் `en` மற்றும் `x-default`.

---

## 4. Structured Data (Schema.org) வரைபடம்
தேடுபொறிகள் பாடங்களை Rich Results ஆகக் காட்ட:
1. **முகப்புப் பக்கம் (`/`):** `WebSite` (`SearchAction` — தளத் தேடல் பட்டை) + `EducationalOrganization`.
2. **கற்றல் நிலைப் பக்கங்கள் (`/learn/*`):** `Course` + `BreadcrumbList`.
3. **80 பாடப் பக்கங்கள்:** `LearningResource` (`educationalLevel`, `inLanguage: "ta"`, `teaches`, `isAccessibleForFree: true`) + `BreadcrumbList` + `FAQPage` (பாடத்தின் **"சந்தேகத்திற்கு நூல் & உரை ஒப்பீட்டுப் பார்வை"** பகுதி).
4. **கருவிகள் (`/grammar-checker`, `/ask-doubt`):** `WebApplication` + `FAQPage`.
5. **கலைச்சொல் அகராதி (`/glossary`):** `DefinedTermSet` மற்றும் ஒவ்வொரு சொல்லுக்கும் `DefinedTerm`.
6. **ஒப்பீட்டுப் பெட்டகம் (`/sources/comparisons`):** `Article` (ஆதார நூல்கள் மேற்கோளுடன்).

---

## 5. Index / Noindex, Robots & UGC பாதுகாப்புக் கொள்கை
* **தேடுபொறியில் வர வேண்டியவை (`Index, Follow`):**
  * முகப்பு (`/`), `/learn/*` (5 நிலைகள் + 80 பாடங்கள்), `/sources/*`, `/practice`, `/glossary`, `/grammar-checker`, `/ask-doubt`, `/tnpsc-tamil/*` (வினாத்தாள் தொகுப்புப் பக்கங்கள்), `/for-teachers`, `/about`, `/contact`, `/other-websites`.
* **தேடுபொறியில் வரக் கூடாதவை (`Noindex, Nofollow` — DPDP பாதுகாப்பு):**
  * `/dashboard/*` (மாணவர், ஆசிரியர், `my-progress`), `/classroom/*`, `/parent/*`, உள்நுழைவு/கடவுச்சொல் மீட்புப் பக்கங்கள், மற்றும் தேடல் முடிவுப் பக்கங்கள் (`/search?q=...`).
* **படிப்பவர் கருத்துப் பகிர்வு (UGC):**
  * ஒவ்வொரு பக்கத்திலும் வெளியிடப்படும் படிப்பவர் கருத்துகளில் இணைப்புகள் இருப்பின் அவை `ugc` மற்றும் `nofollow` பண்புகளுடன் மட்டுமே இருக்கும் (Spam தடுப்பு).

---

## 6. உள் இணைப்பு வலைப்பின்னல் (Internal Linking Architecture — Topic Clusters)
1. **5 தூண் பக்கங்கள் (Pillar Pages):** எழுத்திலக்கணம், சொல்லிலக்கணம், பொருளிலக்கணம், யாப்பும் அணியும், இரண்டாம் மொழி — இவற்றிலிருந்து தொடர்புடைய அனைத்து 80 பாடங்களுக்கும் இணைப்பு.
2. **பக்கவாட்டுச் சுழற்சி இணைப்புகள்:**
   * ஒவ்வொரு பாடத்திலும் **"முந்தைய பாடம் / அடுத்த பாடம்"** + **"தொடர்புடைய பாடங்கள்"** (எ.கா: பாடம் 29 ↔ பாடம் 47 ↔ பாடம் 73).
   * ஒவ்வொரு பாடத்திலிருந்தும் **`/grammar-checker`** மற்றும் **`/ask-doubt`** பக்கங்களுக்கு நேரடி இணைப்பு.
   * `/grammar-checker` & `/ask-doubt` பக்கங்களிலிருந்து மீண்டும் **சம்பந்தப்பட்ட பாடப் பக்கத்திற்கு (`/learn/...`)** நேரடி இணைப்பு (Bounce Rate குறைப்பு + கற்றல் ஓட்டம்).

---

## 7. Open Graph, Sitemap & Core Web Vitals (தொழில்நுட்ப SEO)
* **WhatsApp & Telegram முன்னோட்ட அட்டை (Open Graph):** ஆசிரியர்கள் பாட இணைப்பைப் பகிரும்போது `1200x630 px` தமிழ் முன்னோட்டப் படம், தெளிவான பாடத் தலைப்பு, மற்றும் 1-வரி விளக்கம் தோன்றும்.
* **XML Sitemap பிரிவுகள்:**
  * `sitemap-pages.xml` (முகப்பு, கருவிகள், தகவல் பக்கங்கள்)
  * `sitemap-lessons.xml` (80 பாடங்கள்)
  * `sitemap-glossary.xml` (கலைச்சொற்கள்)
* **Core Web Vitals (மொபைல் வேகம்):**
  * தமிழ் எழுத்துரு (`Noto Sans Tamil`, `Mukta Malar`) `font-display: swap` & தமிழ் ஒருங்குறிப் பகுதி (Unicode subsetting) மூலம் விரைந்து ஏற்றப்படும்.
  * `LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1` (பக்க அடுக்கு நகராமல் நிலையான வடிவமைப்பு).

---

## 8. வெளியீட்டிற்குப் பின் SEO சரிபார்ப்புப் பட்டியல்
1. Google Search Console & Bing Webmaster Tools-இல் தளத்தை இணைத்து `sitemap.xml` சமர்ப்பித்தல்.
2. `Noindex` பக்கங்கள் எவையும் தேடுபொறியில் வரவில்லை என்பதை உறுதி செய்தல்.
3. Rich Results Test வழியாக 80 பாடங்களின் `LearningResource`, `FAQPage`, மற்றும் `BreadcrumbList` சரிபார்த்தல்.
4. ஒவ்வொரு மாதமும் தமிழ், ஆங்கிலம், தங்கிலிஷ் தேடல் சொற்களின் கிளிக் (CTR) மற்றும் பயனர் சந்தேகங்களை ஆராய்ந்து புதிய FAQ-களைச் சேர்த்தல்.

# Google Analytics, Search Console & SEO இணைப்பு வழிகாட்டி

அனைத்து **92 HTML பக்கங்களிலும்** (`11` முதன்மைப் பக்கங்கள் + `81` பாடப் பக்கங்கள்) SEO meta tags, Open Graph, Twitter Card, Canonical URL, `sitemap.xml`, `robots.txt` மற்றும் **JSON-LD (Schema.org)** கட்டமைப்பு சேர்க்கப்பட்டு விட்டன.

---

## 1. Google Analytics 4 (GA4) இணைப்பது (2 நிமிடங்கள்)
1. [https://analytics.google.com](https://analytics.google.com) சென்று புதிய **Property** உருவாக்கி, **Web Data Stream**-இல் உங்கள் இணையதள முகவரியை (`https://edpackiaraj.github.io/Tamil-grammar/`) சேர்க்கவும்.
2. கிடைக்கும் **Measurement ID** (`G-XXXXXXXXXX`) என்பதை நகலெடுக்கவும்.
3. **`site-config.js`** கோப்பில்:
   ```js
   gaMeasurementId: 'G-XXXXXXXXXX',
   ```
   என ஒட்டிச் சேமித்து GitHub / Firebase-க்கு push செய்யவும்.  
   *(உடனே அனைத்து 92 பக்கங்களிலும் தனியுரிமைப் பாதுகாப்புடன் (`anonymize_ip: true`) GA4 தானாக இயங்கும்!)*

---

## 2. Google Search Console இணைப்பது (2 நிமிடங்கள்)
1. [https://search.google.com/search-console](https://search.google.com/search-console) திறந்து **URL prefix** பகுதியில் உங்கள் தள முகவரியை உள்ளிடவும்.
2. **HTML tag** சரிபார்ப்பு முறையைத் தேர்ந்தெடுத்து, கிடைக்கும் `content="..."` குறியீட்டை மட்டும் நகலெடுக்கவும்.
3. **`index.html`** கோப்பில் உள்ள:
   ```html
   <meta name="google-site-verification" content="GOOGLE_SEARCH_CONSOLE_CODE">
   ```
   என்ற இடத்தில் உங்கள் குறியீட்டை மாற்றி push செய்யவும்.
4. Search Console-இல் **Verify** கிளிக் செய்தவுடன், இடது மெனுவில் **Sitemaps** சென்று **`sitemap.xml`** என்பதைச் சமர்ப்பிக்கவும்!

---

## 3. Bing Webmaster Tools இணைப்பது (2 நிமிடங்கள்)
1. [https://www.bing.com/webmasters](https://www.bing.com/webmasters) திறந்து உங்கள் தள முகவரியை (`https://edpackiaraj.github.io/Tamil-grammar/`) சேர்க்கவும் *(அல்லது Google Search Console-இல் இருந்து ஒரே கிளிக்கில் Import செய்யலாம்!)*.
2. **HTML Meta Tag** முறையைத் தேர்ந்தெடுத்தால் கிடைக்கும் குறியீட்டை `index.html`-இல் உள்ள `BING_WEBMASTER_VERIFICATION_CODE` இடத்தில் மாற்றவும்.
3. Sitemap முகவரி: `https://edpackiaraj.github.io/Tamil-grammar/sitemap.xml`

---

## 4. Yandex Webmaster இணைப்பது (2 நிமிடங்கள்)
1. [https://webmaster.yandex.com](https://webmaster.yandex.com) திறந்து உங்கள் தள முகவரியைச் சேர்க்கவும்.
2. **Meta tag** சரிபார்ப்புக் குறியீட்டை `index.html`-இல் உள்ள `YANDEX_WEBMASTER_VERIFICATION_CODE` இடத்தில் மாற்றவும்.
3. Sitemap முகவரி: `https://edpackiaraj.github.io/Tamil-grammar/sitemap.xml`

---

## 5. IndexNow இணைப்பு (Bing / Yandex / Seznam உடனடி Indexing)
1. **Key கோப்பு:** `1aa839eb323b3e79d4a6594773300e96.txt` (root மற்றும் `netlify-deploy/` ஆகிய இரண்டிலும் சேர்க்கப்பட்டுள்ளது).
2. முதலில் உங்கள் தளத்தை Netlify-இல் deploy செய்து, `https://tamililakkanam.netlify.app/1aa839eb323b3e79d4a6594773300e96.txt` என்ற முகவரி திறக்கிறதா என்று உறுதி செய்யவும்.
3. அதன் பிறகு `sitemap.xml`-இல் உள்ள அனைத்து URL-களையும் IndexNow-க்கு அனுப்ப PowerShell-இல் இயக்கவும்:
   ```powershell
   .\submit-indexnow.ps1
   ```
   *(சோதனைக்கு மட்டும்: `.\submit-indexnow.ps1 -DryRun`)*
   *(குறிப்பிட்ட பக்கங்களை மட்டும் அனுப்ப: `.\submit-indexnow.ps1 -Urls "https://tamililakkanam.netlify.app/index.html"`)*

---

## 6. Firebase அல்லது தனிப்பயன் Domain-க்கு மாறும்போது
- `site-config.js`, `sitemap.xml`, `robots.txt` மற்றும் `<link rel="canonical">` ஆகியவற்றில் உள்ள `https://edpackiaraj.github.io/Tamil-grammar` முகவரியை உங்கள் புதிய முகவரிக்கு மாற்றினால் போதும்.

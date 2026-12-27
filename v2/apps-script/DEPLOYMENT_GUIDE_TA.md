# தமிழ் இலக்கண இணையதளம் — இலவச & பாதுகாப்பான வெளியீட்டு வழிகாட்டி

## 1. ஏன் Apps Script-இல் மட்டும் முழுத் தளத்தையும் வெளியிடக் கூடாது?
- **89+ HTML பக்கங்களை** Google Apps Script `HtmlService`-க்குள் வைத்தால்:
  - Google தேடுபொறியில் (SEO) பக்கங்கள் சரியாக இடம்பெறாது.
  - iframe கட்டுப்பாட்டால் கைபேசி வடிவமைப்பும் `localStorage` முன்னேற்றமும் பாதிக்கப்படும்.
  - தொடர்புடைய பாதைகள் (`lessons/01_sol_vagaigal.html`) எளிதாக இயங்காது.

## 2. சிறந்த இலவச & பாதுகாப்பான கட்டமைப்பு (பரிந்துரை)

| பகுதி | சிறந்த இலவசச் சேவை | பயன் |
| :--- | :--- | :--- |
| **இணையதள முகப்பு (89+ HTML பக்கங்கள்)** | **GitHub Pages / Cloudflare Pages / Netlify** | 100% இலவசம், HTTPS பாதுகாப்பு, வேகம், SEO ஆதரவு |
| **செய்யறிவு (AI) API பின்னணி** | **Google Apps Script Web App (`Code.gs`)** | Gemini API Key பாதுகாப்பாக `Script Properties`-இல் மறைத்து வைக்கப்படும் |
| **பயனர் முன்னேற்றம் & மதிப்பெண்** | **உலாவி `localStorage`** | DPDP 2023 இணக்கம்; சேவையகத்தில் தனிப்பட்ட தரவு சேமிக்கப்படாது |

---

## 3. இணையதளத்தை இலவசமாக வெளியிடுவது எப்படி? (Cloudflare Pages / GitHub Pages)

### வழி அ: Cloudflare Pages (மிக எளிது)
1. [https://pages.cloudflare.com](https://pages.cloudflare.com) சென்று இலவசக் கணக்கில் உள்நுழையவும்.
2. **Create a project → Direct Upload** என்பதைத் தேர்ந்தெடுக்கவும்.
3. இந்தக் கோப்புறையில் உள்ள HTML, CSS, JS, `lessons/`, `tnpsc/` கோப்புகளைப் பதிவேற்றவும் (`scratch/` மற்றும் `raw_pdfs/` தேவையில்லை).
4. சில நொடிகளில் உங்கள் தளம் `https://tamil-ilakkanam.pages.dev` போன்ற பாதுகாப்பான HTTPS முகவரியில் உலகம் முழுவதும் கிடைக்கும்!

### வழி ஆ: GitHub Pages
1. ஒரு புதிய பொது (Public) GitHub repository உருவாக்கவும்.
2. `index.html`, `style.css`, `app.js`, `*.js`, `*.html`, `lessons/`, `tnpsc/` கோப்புகளைப் பதிவேற்றவும்.
3. **Settings → Pages → Source: main branch / root** எனத் தேர்ந்தெடுத்துச் சேமிக்கவும்.

---

## 4. பாதுகாப்பான செய்யறிவு (AI) இணைப்பைச் சேர்ப்பது எப்படி? (Google Apps Script)

1. [https://aistudio.google.com](https://aistudio.google.com) சென்று **Gemini API Key** ஒன்றை உருவாக்கவும்.
2. [https://script.google.com](https://script.google.com) சென்று புதிய Project உருவாக்கவும்.
3. `apps-script/Code.gs` கோப்பில் உள்ள குறியீட்டை ஒட்டவும்.
4. **Project Settings → Script Properties → Add script property**:
   - Property: `GEMINI_API_KEY`
   - Value: உங்கள் API Key
5. **Deploy → New deployment → Select type: Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
6. கிடைக்கும் `https://script.google.com/macros/s/.../exec` முகவரியை **`site-config.js`** கோப்பில் `appsScriptUrl` இடத்தில் ஒட்டவும்.
7. உங்கள் **API Key ஒருபோதும்** HTML/JS கோப்புகளில் வெளிப்படாது!

---

## 5. வெளியிடும் முன் சரிபார்க்க வேண்டியவை
- `site-config.js` கோப்பில் உங்கள் உண்மையான **UPI ID / வங்கி விவரங்களைப்** புதுப்பிக்கவும்.
- `donate.html` பக்கத்தில் காட்டப்படும் விவரங்களை ஒருமுறை சரிபார்க்கவும்.
- `lessons/` பாடங்களில் உள்ள நூற்பா மற்றும் பக்க எண்களை `tamilvu.org` / சமச்சீர் கல்விப் பாடநூல்களுடன் சரிபார்க்கவும்.

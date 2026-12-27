/**
 * தமிழ் இலக்கணக் கற்றல் தளம் — பாதுகாப்பான Google Apps Script AI Backend
 *
 * அமைப்பு முறை:
 * 1. https://script.google.com சென்று புதிய Project உருவாக்கவும்.
 * 2. இந்தக் கோப்பை Code.gs இல் ஒட்டவும்.
 * 3. Project Settings → Script Properties → கீழ்க்கண்டவற்றைச் சேர்க்கவும்:
 *    - GEMINI_API_KEY : உங்கள் Google AI Studio Gemini API Key
 *    - ALLOWED_ORIGIN : (விருப்பம்) உங்கள் தள முகவரி எ.கா. https://example.github.io
 * 4. Deploy → New deployment → Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. கிடைக்கும் Web App URL-ஐ site-config.js கோப்பில் appsScriptUrl ஆகச் சேர்க்கவும்.
 */

const MAX_PROMPT_LENGTH = 1500;
const RATE_LIMIT_PER_MIN = 30;
const GEMINI_MODEL = 'gemini-2.0-flash';

function doGet() {
  return jsonOut({
    ok: true,
    service: 'Tamil Ilakkanam AI Backend',
    status: 'running'
  });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonOut({ ok: false, error: 'வெற்றுக் கோரிக்கை (Empty request).' });
    }

    // அடிப்படை rate limit (நிமிடத்திற்கு 30 கோரிக்கைகள்)
    if (!checkRateLimit()) {
      return jsonOut({ ok: false, error: 'அதிகக் கோரிக்கைகள் அனுப்பப்பட்டுள்ளன. ஒரு நிமிடம் கழித்து முயலவும்.' });
    }

    const body = JSON.parse(e.postData.contents);
    const mode = String(body.mode || 'explain');
    const prompt = String(body.prompt || '').trim();

    if (!prompt) {
      return jsonOut({ ok: false, error: 'கேள்வி அல்லது உரையை உள்ளிடவும்.' });
    }
    if (prompt.length > MAX_PROMPT_LENGTH) {
      return jsonOut({ ok: false, error: 'உரை மிக நீளமாக உள்ளது (அதிகபட்சம் 1500 எழுத்துகள்).' });
    }

    const apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
    if (!apiKey) {
      return jsonOut({ ok: false, error: 'GEMINI_API_KEY Script Properties இல் அமைக்கப்படவில்லை.' });
    }

    const systemInstruction = buildSystemPrompt(mode);
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' +
      encodeURIComponent(GEMINI_MODEL) + ':generateContent?key=' + encodeURIComponent(apiKey);

    const payload = {
      system_instruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 900
      }
    };

    const res = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });

    if (res.getResponseCode() !== 200) {
      return jsonOut({
        ok: false,
        error: 'செய்யறிவு சேவை தற்காலிகமாகக் கிடைக்கவில்லை (' + res.getResponseCode() + ').'
      });
    }

    const data = JSON.parse(res.getContentText());
    const answer = data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts &&
      data.candidates[0].content.parts[0] &&
      data.candidates[0].content.parts[0].text;

    if (!answer) {
      return jsonOut({ ok: false, error: 'பதில் உருவாக்க முடியவில்லை. மீண்டும் முயலவும்.' });
    }

    return jsonOut({ ok: true, mode: mode, answer: answer.trim() });
  } catch (err) {
    return jsonOut({ ok: false, error: 'கோரிக்கையைச் செயலாக்குவதில் பிழை ஏற்பட்டது.' });
  }
}

function buildSystemPrompt(mode) {
  const base = 'நீங்கள் தொல்காப்பியம், நன்னூல், வீரமாமுனிவர் (தொன்னூல் விளக்கம்) மற்றும் தமிழ்நாடு அரசுச் சமச்சீர் கல்வி அடிப்படையில் விளக்கும் மரியாதைக்குரிய தமிழ் இலக்கண ஆசிரியர். எப்போதும் தெளிவான தமிழில் பதிலளிக்கவும். உறுதியான நூற்பா எண் தெரியாவிட்டால் ஊகிக்க வேண்டாம்; சரிபார்க்க வேண்டும் எனக் குறிப்பிடவும்.';

  if (mode === 'correct') {
    return base + ' பணி: கொடுக்கப்பட்ட தமிழ் உரையில் உள்ள இலக்கணப் பிழைகளை (வல்லினம் மிகுதல், உடம்படுமெய், திணை-பால்-எண் இயைபு, மயங்கொலி, ஒரு/ஓர்) கண்டறிந்து, திருத்தப்பட்ட வாக்கியத்தையும் ஒவ்வொரு திருத்தத்திற்கான சுருக்கமான இலக்கணக் காரணத்தையும் தரவும்.';
  }
  if (mode === 'quiz') {
    return base + ' பணி: கேட்கப்பட்ட தலைப்பில் TNPSC / TET தரத்தில் 3 பல்தேர்வு வினாக்களை (4 விருப்பங்கள், சரியான விடை, குறுகிய விளக்கம்) உருவாக்கவும்.';
  }
  return base + ' பணி: கேள்விக்கு 1) எளிய நேரடி விளக்கம், 2) எடுத்துக்காட்டுகள், 3) மூல நூல்/உரை ஒப்பீடு (வேறுபாடு இருந்தால்) என்ற வடிவில் பதிலளிக்கவும்.';
}

function checkRateLimit() {
  const cache = CacheService.getScriptCache();
  const key = 'req_count_' + Math.floor(Date.now() / 60000);
  const current = Number(cache.get(key) || '0');
  if (current >= RATE_LIMIT_PER_MIN) return false;
  cache.put(key, String(current + 1), 120);
  return true;
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

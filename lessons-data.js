// தமிழ் இலக்கணக் கற்றல் தளம் — 80 பாடங்களின் முழுத் தரவு
// Source: lessons/01_*.md .. 80_*.md & 02_பாடத்திட்ட_அட்டவணை_50_பாடங்கள்.md
const lessons = [
  {
    "number": 1,
    "title": "சொல்லும் அதன் வகைகளும் (பெயர், வினை, இடை, உரி)",
    "desc": "எல்லாச் சொற்களும் ஏதோ ஒரு பொருளை உணர்த்துவன. அவற்றுள் பொருளைக் குறிப்பவை (பெயர்) மற்றும் செயலைக் குறிப்பவை (வினை) முதன்மையானவை;…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/01_sol_vagaigal.html"
  },
  {
    "number": 2,
    "title": "பெயர்ச்சொல்லும் அதன் வகைகளும்",
    "desc": "காலம் காட்டாமல் ஒன்றின் பெயரைக் குறிக்கும் சொல் பெயர்ச்சொல். அது பொருள், இடம், காலம், சினை, குணம் (பண்பு), தொழில் ஆகிய ஆறு அடிப…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/02_peyarchol_vagaigal.html"
  },
  {
    "number": 3,
    "title": "வினைச்சொல் — தெரிநிலை வினையும் குறிப்பு வினையும்",
    "desc": "வேற்றுமை உருபை ஏற்காமல் காலத்தை உணர்த்தும் சொல் வினைச்சொல். காலத்தை வெளிப்படையாகக் காட்டுவது தெரிநிலை வினை; குறிப்பால் உணர்த்து…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/03_vinaichol_therinilai_kurippu.html"
  },
  {
    "number": 4,
    "title": "எழுத்திலக்கணம் — முதலெழுத்துகள் (உயிரும் மெய்யும்)",
    "desc": "தனித்து இயங்கும் 12 உயிரெழுத்துகளும், அவற்றோடு சேர்ந்து இயங்கும் 18 மெய்யெழுத்துகளும் ஆகிய 30 எழுத்துகளே மற்ற எல்லா எழுத்துகளுக…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "second-language"
    ],
    "url": "lessons/04_muthalezhuthugal.html"
  },
  {
    "number": 5,
    "title": "மாத்திரை அளவும் குறில்–நெடில் எழுத்துகளும்",
    "desc": "எழுத்துகள் ஒலிக்கும் கால அளவு மாத்திரை. இயல்பாகக் கண் இமைக்கும்/கைநொடிக்கும் நேரம் 1 மாத்திரை. குறில் 1, நெடில் 2, மெய் & ஆய்தம…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "higher"
    ],
    "url": "lessons/05_maathirai_kuril_nedil.html"
  },
  {
    "number": 6,
    "title": "உவமவியல் — உவமைத் தோற்றத்தின் நால்வகை அடிப்படைகள்",
    "desc": "ஒரு பொருளை மற்றொரு பொருளோடு ஒப்பிட்டுக் கூறும் உவமை வினை (செயல்), பயன், மெய் (வடிவம்), உரு (நிறம்) ஆகிய நான்கு நிலைகளில் தோன்றும்.",
    "category": "porul",
    "categoryLabel": "பொருளிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/06_uvamai_naalvagai.html"
  },
  {
    "number": 7,
    "title": "அகத்திணையியல் — முதற்பொருள் (நிலமும் பொழுதும்)",
    "desc": "அகத்திணைப் பாடல்களில் முதற்பொருள், கருப்பொருள், உரிப்பொருள் என மூன்று பொருள்கள் உள்ளன. நிகழ்வுக்கு அடித்தளமான நிலமும் பொழுதும்…",
    "category": "porul",
    "categoryLabel": "பொருளிலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher",
      "research"
    ],
    "url": "lessons/07_agathinai_mutharporul.html"
  },
  {
    "number": 8,
    "title": "மெய்ப்பாட்டியல் — எண்வகை மெய்ப்பாடுகள்",
    "desc": "உள்ளத்து உணர்வுகள் உடல் வழியாக வெளிப்படுவதே மெய்ப்பாடு. அவை நகை, அழுகை, இளிவரல், மருட்கை, அச்சம், பெருமிதம், வெகுளி, உவகை என எட…",
    "category": "porul",
    "categoryLabel": "பொருளிலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher",
      "research"
    ],
    "url": "lessons/08_meippaattiyal_ettu.html"
  },
  {
    "number": 9,
    "title": "புணரியல் — புணர்ச்சி இலக்கணம் (இயல்பும் விகாரமும்)",
    "desc": "இரு சொற்கள் சேர்வது புணர்ச்சி. மாற்றமின்றிச் சேர்வது இயல்பு. மாற்றத்தோடு சேர்வது விகாரம் — அது தோன்றல் (மிகுதல்), திரிதல் (மெய்…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/09_punarchi_iyalbu_vigaaram.html"
  },
  {
    "number": 10,
    "title": "யாப்பிலக்கணம் — அசை (நேர், நிரை; நேர்பு, நிரைபு)",
    "desc": "செய்யுளுக்கு இசை தரும் துண்டு அசை. தனிக்குறில், தனிநெடில் (+ஒற்று) = நேரசை. குறிலிணை, குறில்நெடில் (+ஒற்று) = நிரையசை.",
    "category": "yappu-ani",
    "categoryLabel": "யாப்பும் அணியும்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/10_yappu_asai.html"
  },
  {
    "number": 11,
    "title": "பேச்சுத் தமிழும் எழுத்துத் தமிழும் (நிகழ்கால வினைமுற்றுப் பாலம்)",
    "desc": "பேச்சில் சொற்கள் சுருங்கி ஒலிக்கும் (கொடுந்தமிழ்); எழுதும்போது (செந்தமிழ்) நிகழ்காலத்தைக் காட்ட கிறு / கின்று ஆகியவற்றை முழுமைய…",
    "category": "second-language",
    "categoryLabel": "இரண்டாம் மொழி & தொகுப்பு",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "second-language"
    ],
    "url": "lessons/11_spoken_to_written_present.html"
  },
  {
    "number": 12,
    "title": "திணை (உயர்திணையும் அஃறிணையும்)",
    "desc": "மக்களைக் குறிப்பது உயர்திணை. மக்கள் அல்லாத பிற உயிருள்ள விலங்கு–பறவை–மரம் மற்றும் உயிரற்ற பொருள்களைக் குறிப்பது அஃறிணை.",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "second-language"
    ],
    "url": "lessons/12_thinai_uyarthinai_ahrinai.html"
  },
  {
    "number": 13,
    "title": "ஐம்பால் (பால் வகைகள்)",
    "desc": "திணையின் உட்பிரிவே பால். உயர்திணையில் ஆண்பால், பெண்பால், பலர்பால் (3), அஃறிணையில் ஒன்றன்பால், பலவின்பால் (2) என ஐம்பால் ஆகும்.",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "second-language"
    ],
    "url": "lessons/13_aimpaal_paal_vagaigal.html"
  },
  {
    "number": 14,
    "title": "மூவிடம் (தன்மை, முன்னிலை, படர்க்கை)",
    "desc": "பேசுபவர் இடம் தன்மை; கேட்பவர் இடம் முன்னிலை; பேசப்படும் மற்றவர் இடம் படர்க்கை என இடம் மூன்று வகைப்படும்.",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "second-language"
    ],
    "url": "lessons/14_moovidam_thanmai_munnilai_padarkkai.html"
  },
  {
    "number": 15,
    "title": "எச்சம் (பெயரெச்சமும் வினையெச்சமும்)",
    "desc": "பொருள் முற்றுப்பெறாமல் எஞ்சி நிற்கும் வினைச்சொல் எச்சம். பெயர்ச்சொல்லைக் கொண்டு முடிந்தால் பெயரெச்சம் (செய்த, செய்கின்ற, செய்யு…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/15_echam_peyarecham_vinaiecham.html"
  },
  {
    "number": 16,
    "title": "தொகைநிலைத் தொடர் (அறுவகைத் தொகைகள்)",
    "desc": "சொற்களுக்கு இடையில் உருபுகள் மறைந்து ஒரு சொல் போல நடப்பது தொகைநிலைத் தொடர். இது வேற்றுமை, வினை, பண்பு, உவமை, உம்மை, அன்மொழி என…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/16_thogainilai_thodar_aru_vagai.html"
  },
  {
    "number": 17,
    "title": "தொகாநிலைத் தொடர் (ஒன்பது வகைகள்)",
    "desc": "சொற்கள் தொடர்ந்து நிற்கும்போது இடையில் உருபோ சொல்லோ மறையாமல் வெளிப்படையாகப் பொருள் தருவது தொகாநிலைத் தொடர்; இது 9 வகைப்படும்.",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/17_thogaanilai_thodar_onbathu.html"
  },
  {
    "number": 18,
    "title": "வழுவும் வழுவமைதியும்",
    "desc": "திணை, பால், இடம், காலம், வினா, விடை, மரபு ஆகிய ஏழும் விதிப்படி அமைவது வழாநிலை; தவறி அமைவது வழு; உவப்பு–உயர்வு–சிறப்பு–செறல்–இழி…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/18_vazhu_vazhuvamaidhi.html"
  },
  {
    "number": 19,
    "title": "ஆகுபெயர்",
    "desc": "ஒன்றின் பெயர் தன்னைக் குறிக்காமல், தன்னோடு தொடர்புடைய மற்றொரு பொருளுக்குத் தொன்றுதொட்டு ஆகி வருவது ஆகுபெயர் எனப்படும்.",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/19_aagupeyar.html"
  },
  {
    "number": 20,
    "title": "அணியிலக்கணம் — தற்குறிப்பேற்றவணியும் உருவகமும்",
    "desc": "உவமைக்கும் உவமேயத்திற்கும் வேறுபாடு இன்றி இரண்டும் ஒன்றே எனக் கூறுவது உருவக அணி. இயல்பாக நிகழும் செயலின் மீது கவிஞர் தன் கற்பனை…",
    "category": "yappu-ani",
    "categoryLabel": "யாப்பும் அணியும்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/20_ani_tharkuripetram_uruvagam.html"
  },
  {
    "number": 21,
    "title": "குற்றியலுகரம் (அறுவகைக் குற்றியலுகரங்கள்)",
    "desc": "வல்லின மெய்களின் மேல் ஏறிய உகரம் (கு, சு, டு, து, பு, று) தனிக்குறில் அல்லாத பிற எழுத்துகளை அடுத்துச் சொல்லின் இறுதியில் வரும்ப…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/21_kutriyalugaram_aru_vagai.html"
  },
  {
    "number": 22,
    "title": "யாப்பிலக்கணம் — வெண்பாவின் பொது இலக்கணம்",
    "desc": "செப்பலோசை பெற்று, ஈற்றடி 3 சீரும் ஏனைய அடிகள் 4 சீரும் கொண்டு, வெண்டளை பயின்று, ஈற்றுச் சீர் நாள், மலர், காசு, பிறப்பு ஆகியவற்ற…",
    "category": "yappu-ani",
    "categoryLabel": "யாப்பும் அணியும்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/22_yappu_venba_ilakkanam.html"
  },
  {
    "number": 23,
    "title": "புறத்திணையியல் — ஏழு புறத்திணைகள்",
    "desc": "அகத்திணை ஏழுக்கும் புறனாக அமைந்து வீரம், வெற்றி, கொடை, நிலையாமை, புகழ் ஆகிய புற ஒழுக்கங்களைக் கூறுவது புறத்திணை. தொல்காப்பியத்த…",
    "category": "porul",
    "categoryLabel": "பொருளிலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher",
      "research"
    ],
    "url": "lessons/23_purathinai_ezhu.html"
  },
  {
    "number": 24,
    "title": "இடைச்சொல்லும் உரிச்சொல்லும்",
    "desc": "தமக்கெனத் தனி இயல்பு இன்றிப் பெயரோடும் வினையோடும் சேர்ந்து இயங்குவன இடைச்சொல். இசை–குறிப்பு–பண்பு ஆகியவற்றால் தோன்றி ஒரு சொல் ப…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/24_idaichol_urichol.html"
  },
  {
    "number": 25,
    "title": "குறுக்கங்கள் (ஐகாரம், ஔகாரம், மகரம், ஆய்தம்)",
    "desc": "எழுத்துகள் தம் இயல்பான மாத்திரையிலிருந்து குறைந்து ஒலிப்பது குறுக்கம் — ஐகாரக் குறுக்கம், ஔகாரக் குறுக்கம், மகரக் குறுக்கம், ஆய…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/25_kurukkangal_naalvagai.html"
  },
  {
    "number": 26,
    "title": "பகுபதமும் பகாப்பதமும் (பகுபத உறுப்புகள்)",
    "desc": "பிரித்தால் பொருள் தராத அடிப்படைச் சொல் பகாப்பதம். பொருள் தரும் உறுப்புகளாகப் பிரிக்கக் கூடிய சொல் பகுபதம். இதன் உறுப்புகள் பகுத…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/26_pagupatham_pagaappatham.html"
  },
  {
    "number": 27,
    "title": "எழுத்துகளின் பிறப்பு (இடப்பிறப்பும் முயற்சிப் பிறப்பும்)",
    "desc": "உந்தியிலிருந்து எழும் காற்று, மார்பு, கழுத்து, தலை, மூக்கு ஆகிய இடங்களைப் பொருந்தி (இடப்பிறப்பு), இதழ், நா, பல், மேல்வாய் ஆகியவ…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "second-language"
    ],
    "url": "lessons/27_ezhuthugalin_pirappu.html"
  },
  {
    "number": 28,
    "title": "அளபெடை (உயிரளபெடையும் ஒற்றளபெடையும்)",
    "desc": "செய்யுளில் ஓசை குறையும்போது உயிர் நெட்டெழுத்துகள் 7-ம் நீண்டு ஒலித்து இனக்குறில் பெறுவது உயிரளபெடை. மெல்லின–இடையின மெய்களும் ஆய…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/28_alapedai_uyir_otru.html"
  },
  {
    "number": 29,
    "title": "வல்லினம் மிகும் இடங்களும் மிகா இடங்களும் (அடிப்படை)",
    "desc": "அ, இ, உ, அந்த, இந்த, எந்த, ஐ, கு ஆகியவற்றின் பின் வல்லினம் (க், ச், த், ப்) மிகும். அது, இது, எழுவாய், விளி, வினைத்தொகை ஆகியவற்…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "second-language"
    ],
    "url": "lessons/29_vallinam_migum_miga_idangal.html"
  },
  {
    "number": 30,
    "title": "சுட்டெழுத்தும் வினாவெழுத்தும்",
    "desc": "அ, இ, உ சுட்டெழுத்துகள்; எ, யா, ஆ, ஓ, ஏ வினாவெழுத்துகள். பிரித்தால் பொருள் தராதவை அகச்சுட்டு / அகவினா; பொருள் தருபவை புறச்சுட்ட…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "second-language"
    ],
    "url": "lessons/30_suttu_vina_ezhuthugal.html"
  },
  {
    "number": 31,
    "title": "எண் (ஒருமையும் பன்மையும்)",
    "desc": "ஒன்றைக் குறிப்பது ஒருமை; பலவற்றைக் குறிப்பது பன்மை. பொதுவாகப் பெயர்ச்சொல்லின் பின் கள் விகுதி சேர்த்துப் பன்மை உருவாக்கப்படுகிறது.",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "research"
    ],
    "url": "lessons/31_en_orumai_panmai.html"
  },
  {
    "number": 32,
    "title": "காலம் (முக்காலமும் கால இடைநிலைகளும்)",
    "desc": "காலம் மூன்று; வினைச்சொல்லில் பகுதிக்கும் விகுதிக்கும் இடையில் நின்று காலத்தைக் காட்டுபவை கால இடைநிலைகள்: இறந்த காலம் (த், ட், ற…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "higher"
    ],
    "url": "lessons/32_kaalam_idainilaigal.html"
  },
  {
    "number": 33,
    "title": "தொழிற்பெயரும் வினையாலணையும் பெயரும்",
    "desc": "காலமும் பாலும் காட்டாமல் செயலின் பெயரை மட்டும் உணர்த்துவது தொழிற்பெயர்; காலம்–பால் காட்டி, வேற்றுமை ஏற்று, செய்த கருத்தாவைக் கு…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/33_thozhirpeyar_vinaiyalanaiyum_peyar.html"
  },
  {
    "number": 34,
    "title": "எட்டு வேற்றுமைகள் — விரிவான பார்வையும் சொல்லுருபுகளும்",
    "desc": "பெயர்ச்சொல்லின் பொருளை வேறுபடுத்தும் வேற்றுமைகள் எட்டு; 2–7 வேற்றுமைகளில் தனி உருபுகளுடன் கொண்டு, உடன், பொருட்டு, இருந்து, உடைய…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/34_ettu_vetrumaigal_virivu.html"
  },
  {
    "number": 35,
    "title": "வினா–விடை வகைகள் (அறுவகை வினாவும் எண்வகை விடையும்)",
    "desc": "வினா 6 வகை (அறிவு, அறியாமை, ஐயம், கொளல், கொடை, ஏவல்); விடை 8 வகை (வெளிப்படை 3 + குறிப்பு 5).",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/35_vina_vidai_vagaigal.html"
  },
  {
    "number": 36,
    "title": "பொருள்கோள் (செய்யுளில் பொருள் கொள்ளும் முறைகள்)",
    "desc": "செய்யுளில் சொற்களைப் பொருளுக்கு ஏற்பப் பொருத்திப் பொருள் கொள்ளும் முறை பொருள்கோள். நன்னூலின்படி இது யாற்றுநீர், மொழிமாற்று, நிர…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/36_porulkol_vagaigal.html"
  },
  {
    "number": 37,
    "title": "மரபியல் (மரபுப் பெயர்களும் இளமைப் பெயர்களும்)",
    "desc": "முன்னோர் தொன்றுதொட்டு ஒரு பொருளுக்கு வழங்கிய பெயரால் அதனை வழங்குவதே மரபு. தொல்காப்பியர் உயிரினங்களின் இளமைப் பெயர்களாக பார்ப்பு…",
    "category": "porul",
    "categoryLabel": "பொருளிலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "higher"
    ],
    "url": "lessons/37_marabiyal_ilamai_peyargal.html"
  },
  {
    "number": 38,
    "title": "உள்ளுறை உவமமும் இறைச்சியும்",
    "desc": "கருப்பொருள்களின் செயலைக் கூறி உள்ளே உவமையாகப் பிறிதொரு பொருளைப் பொருத்தி உணர்த்துவது உள்ளுறை உவமம்; கூறப்படும் பொருளுக்குப் புற…",
    "category": "porul",
    "categoryLabel": "பொருளிலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher",
      "research"
    ],
    "url": "lessons/38_ullurai_iraichi.html"
  },
  {
    "number": 39,
    "title": "மொழிமுதல், மொழியிறுதி எழுத்துகள்",
    "desc": "12 உயிர் + 10 உயிர்மெய் = 22 எழுத்துகள் மொழிமுதலாகும். 12 உயிர் + 11 மெய் + குற்றியலுகரம் = 24 எழுத்துகள் மொழியிறுதியாகும்.",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "second-language"
    ],
    "url": "lessons/39_mozhi_muthal_irudhi_ezhuthugal.html"
  },
  {
    "number": 40,
    "title": "ஓரெழுத்து ஒருமொழி",
    "desc": "ஒரே எழுத்து தனித்து நின்று முழுப் பொருள் தருவது ஓரெழுத்து ஒருமொழி. நன்னூலின்படி 40 நெட்டெழுத்துகளும், நொ–து ஆகிய 2 குற்றெழுத்து…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "higher"
    ],
    "url": "lessons/40_orezhuthu_orumozhi.html"
  },
  {
    "number": 41,
    "title": "செய்யுள் வழக்குச் சொற்கள் (இயற்சொல், திரிசொல், திசைச்சொல், வடசொல்)",
    "desc": "செய்யுளில் வழங்கும் சொற்கள் இயற்சொல், திரிசொல், திசைச்சொல், வடசொல் என நான்கு வகைப்படும்.",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/41_iyarchol_thirichol_thisaichol_vadachol.html"
  },
  {
    "number": 42,
    "title": "செய்வினையும் செயப்பாட்டுவினையும் (மற்றும் தன்வினை–பிறவினை)",
    "desc": "எழுவாய் முன்னின்று செயலைச் செய்வது செய்வினை (ஐ வரும்); செயப்படுபொருள் எழுவாயாகி ஆல் + படு சேர்ந்து வருவது செயப்பாட்டுவினை.",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "second-language"
    ],
    "url": "lessons/42_seivinai_seyappaattuvinai.html"
  },
  {
    "number": 43,
    "title": "களவியலும் கற்பியலும் (அகப்பொருள் ஒழுக்கம்)",
    "desc": "ஒத்த அன்புடைய தலைவனும் தலைவியும் பிறர் அறியாமல் தம்மியல்பாகக் கூடும் ஒழுக்கம் களவு; பெற்றோர் சடங்குகளோடு (கரணம்) மணம் முடித்து…",
    "category": "porul",
    "categoryLabel": "பொருளிலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher",
      "research"
    ],
    "url": "lessons/43_kalaviyal_karpiyal.html"
  },
  {
    "number": 44,
    "title": "உவமையின் சிறப்பு வகைகளும் இரட்டுற மொழிதலும்",
    "desc": "உவம உருபு வெளிப்பட வருவது உவமையணி; மறைந்து வருவது எடுத்துக்காட்டு உவமையணி; இல்லாத ஒன்றை உவமையாக்குவது இல்பொருள் உவமையணி; இரு பொ…",
    "category": "yappu-ani",
    "categoryLabel": "யாப்பும் அணியும்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/44_uvamai_vagaigal_irattura_mozhithal.html"
  },
  {
    "number": 45,
    "title": "நால்வகைப் பாக்களும் ஓசைகளும்",
    "desc": "தமிழ்ப் பாக்கள் வெண்பா (செப்பலோசை), ஆசிரியப்பா (அகவலோசை), கலிப்பா (துள்ளலோசை), வஞ்சிப்பா (தூங்கலோசை) என நான்கு வகைப்படும்.",
    "category": "yappu-ani",
    "categoryLabel": "யாப்பும் அணியும்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/45_naalvagai_paakkal_osaigal.html"
  },
  {
    "number": 46,
    "title": "தொடை நயம் (மோனை, எதுகை, முரண், இயைபு, அளபெடை)",
    "desc": "செய்யுளில் சீரும் அடியும் நயம்படத் தொடுக்கப்படுவது தொடை. தொல்காப்பியம் மோனை, எதுகை, முரண், இயைபு, அளபெடை என 5 அடிப்படைத் தொடைகள…",
    "category": "yappu-ani",
    "categoryLabel": "யாப்பும் அணியும்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "higher"
    ],
    "url": "lessons/46_thodai_nayam_monai_edhugai.html"
  },
  {
    "number": 47,
    "title": "எச்சம் மற்றும் தொகைநிலைகளில் வல்லினம்",
    "desc": "பெயரெச்சம், வினைத்தொகை, உம்மைத்தொகை, மென்தொடர் வினையெச்சம் பின் வல்லினம் மிகாது; இ, அ, வன்தொடர் வினையெச்சம், உவமைத்தொகை, இருபெய…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/47_echam_thogai_vallinam.html"
  },
  {
    "number": 48,
    "title": "வாக்கிய உறுப்புகள் — எழுவாய், செயப்படுபொருள், பயனிலை",
    "desc": "யார்/எது எனத் தொடங்கும் சொல் எழுவாய்; வாக்கியத்தை முடித்து வைக்கும் சொல் பயனிலை; செயலுக்கு உள்ளாகும் பொருள் செயப்படுபொருள். தமி…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "second-language"
    ],
    "url": "lessons/48_vaakkiya_uruppugal_ezhuvaai_payanilai.html"
  },
  {
    "number": 49,
    "title": "இடுகுறிப்பெயரும் காரணப்பெயரும்",
    "desc": "காரணம் இன்றி இட்டு வழங்கும் பெயர் இடுகுறிப்பெயர் (பொது, சிறப்பு); காரணம் கருதி இடப்படும் பெயர் காரணப்பெயர் (பொது, சிறப்பு).",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "higher"
    ],
    "url": "lessons/49_iduguri_kaaranap_peyar.html"
  },
  {
    "number": 50,
    "title": "பிழை நீக்கித் தூய தமிழ் எழுதுதல் (முழுத் தொகுப்பு)",
    "desc": "பிழையின்றி எழுத 1) திணை–பால்–எண்–இட இயைபு, 2) காலப் பொருத்தம், 3) வல்லினம் மிகும்–மிகா இடங்கள், 4) மரபுச் சொற்கள், 5) தகுந்த வே…",
    "category": "second-language",
    "categoryLabel": "இரண்டாம் மொழி & தொகுப்பு",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher",
      "second-language"
    ],
    "url": "lessons/50_pizhai_neekki_ezhuthuthal.html"
  },
  {
    "number": 51,
    "title": "யாப்பிலக்கணம் — சீரும் அதன் வகைகளும்",
    "desc": "அசைகள் சேர்ந்து ஓசை பொருந்தி முடிவது சீர். ஈரசை 4, மூவசை 8, நாலசை 16 ஆகும்.",
    "category": "yappu-ani",
    "categoryLabel": "யாப்பும் அணியும்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/51_yappu_seer_vagaigal.html"
  },
  {
    "number": 52,
    "title": "யாப்பிலக்கணம் — தளை (எழுவகைத் தளைகள்)",
    "desc": "நின்ற சீரின் ஈற்றசையும் வரும் சீரின் முதலசையும் பொருந்துவது தளை. இது 7 வகைப்படும்.",
    "category": "yappu-ani",
    "categoryLabel": "யாப்பும் அணியும்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/52_yappu_thalai_ezhu.html"
  },
  {
    "number": 53,
    "title": "வேற்றுமையணி, பின்வருநிலையணி, வஞ்சப்புகழ்ச்சி அணி",
    "desc": "ஒற்றுமை கூறிப் பின் வேறுபாடு காட்டுவது வேற்றுமையணி; சொல்லோ பொருளோ இரண்டும் சேர்ந்து மீண்டும் வருவது பின்வருநிலையணி; புகழ்வது போ…",
    "category": "yappu-ani",
    "categoryLabel": "யாப்பும் அணியும்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/53_ani_vetrumai_pinvarunilai_vanjappugazhchi.html"
  },
  {
    "number": 54,
    "title": "பேச்சுத் தமிழும் எழுத்துத் தமிழும் — இறந்த காலமும் எதிர்காலமும்",
    "desc": "இறந்த காலத்திற்கு த், ட், ற், இன் மற்றும் எதிர்காலத்திற்கு ப், வ் இடைநிலைகளோடு முழு விகுதிகளையும் (ஏன், ஆன், ஆள், ஆர்கள்) எழுத்…",
    "category": "second-language",
    "categoryLabel": "இரண்டாம் மொழி & தொகுப்பு",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "second-language"
    ],
    "url": "lessons/54_spoken_to_written_past_future.html"
  },
  {
    "number": 55,
    "title": "குற்றியலிகரமும் முற்றியலுகரமும்",
    "desc": "குற்றியலுகரத்தின் முன் யகரம் வர உகரம் இகரமாகி ½ மாத்திரை ஒலிப்பதும், மியா என்பதன் மி ½ மாத்திரை ஒலிப்பதும் குற்றியலிகரம். தனிக்…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/55_kutriyaligaram_mutriyalugaram.html"
  },
  {
    "number": 56,
    "title": "மயங்கொலி எழுத்துகள் (ண–ந–ன, ல–ள–ழ, ர–ற)",
    "desc": "உச்சரிப்பில் சிறிதளவு வேறுபாடு உடைய ண–ந–ன, ல–ள–ழ, ர–ற ஆகிய 8 எழுத்துகளும் மயங்கொலிகள்; இவற்றைப் பிறப்பிடத்திற்கேற்ப உச்சரித்து…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "higher",
      "second-language"
    ],
    "url": "lessons/56_mayangoli_ezhuthugal.html"
  },
  {
    "number": 57,
    "title": "உடன்பாட்டு வினையும் எதிர்மறை வினையும்",
    "desc": "செயல் நிகழ்வதை உணர்த்துவது உடன்பாட்டு வினை; செயல் நிகழாமையை உணர்த்துவது எதிர்மறை வினை.",
    "category": "second-language",
    "categoryLabel": "இரண்டாம் மொழி & தொகுப்பு",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "second-language"
    ],
    "url": "lessons/57_udanpaadu_ethirmarai_vinai.html"
  },
  {
    "number": 58,
    "title": "மூவகை மொழிகள் (தனிமொழி, தொடர்மொழி, பொதுமொழி)",
    "desc": "தனித்துப் பொருள் தரின் தனிமொழி; தொடர்ந்து பொருள் தரின் தொடர்மொழி; சேர்ந்து ஒரு பொருளும் பிரிந்து வேறு பொருளும் தரின் பொதுமொழி.",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/58_moovagai_mozhigal.html"
  },
  {
    "number": 59,
    "title": "உடம்படுமெய் (`ய்`, `வ்` புணர்ச்சி)",
    "desc": "உயிர் முன் உயிர் வரும்போது இடையில் தோன்றும் மெய் உடம்படுமெய். இ, ஈ, ஐ முன் ய்; ஏனைய உயிர் முன் வ்; ஏ முன் ய், வ் இரண்டும் வரும்.",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/59_udambadumei_punarchi.html"
  },
  {
    "number": 60,
    "title": "யாப்பிலக்கணம் — அலகிடுதல் (வெண்பா அலகிடுதல் பயிற்சி)",
    "desc": "பாடலின் சீர்களை அசை பிரித்து, வாய்ப்பாடு கூறி, தளை பார்த்து, ஈற்றுச்சீரின் வாய்ப்பாட்டைக் கண்டறியும் முழுச் செயல்முறையே அலகிடுதல்.",
    "category": "yappu-ani",
    "categoryLabel": "யாப்பும் அணியும்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher"
    ],
    "url": "lessons/60_yappu_alagiduthal.html"
  },
  {
    "number": 61,
    "title": "மெய் வகைகளும் இனவெழுத்துகளும்",
    "desc": "மெய்யெழுத்துகள் வல்லினம் (6), மெல்லினம் (6), இடையினம் (6) என 3 வகைப்படும். வல்லினமும் மெல்லினமும் பிறப்பிடத்தால் ஒத்து ங்–க், ஞ…",
    "category": "second-language",
    "categoryLabel": "இரண்டாம் மொழி & தொகுப்பு",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "second-language"
    ],
    "url": "lessons/61_mei_vagaigal_inavezhuthugal.html"
  },
  {
    "number": 62,
    "title": "நிறுத்தற்குறிகள் (Punctuation Marks)",
    "desc": "வாக்கியங்களின் பொருள் மயக்கம் நீங்கித் தெளிவாகப் புரிய, இடத்திற்கேற்பப் பயன்படுத்தப்படும் குறியீடுகளே நிறுத்தற்குறிகள்.",
    "category": "second-language",
    "categoryLabel": "இரண்டாம் மொழி & தொகுப்பு",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "second-language"
    ],
    "url": "lessons/62_nirutharkurigal.html"
  },
  {
    "number": 63,
    "title": "மெய்யீற்றுப் புணர்ச்சியும் குற்றியலுகரப் புணர்ச்சியும்",
    "desc": "குற்றியலுகரத்தின் முன் உயிர் வந்தால் உகரம் கெடும்; நெடில்–உயிர்த்தொடர் குற்றியலுகரங்கள் வேற்றுமையில் புணரும்போது இறுதி ஒற்று இர…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/63_meiyeetru_kutriyalugara_punarchi.html"
  },
  {
    "number": 64,
    "title": "போலி எழுத்துகள் (முதல், இடை, கடை, முற்றுப்போலி)",
    "desc": "சொல்லின் முதலிலோ, இடையிலோ, கடையிலோ, அல்லது முற்றுமோ ஓர் எழுத்திற்குப் பதிலாக மற்றோர் எழுத்து வந்தாலும் பொருள் மாறாமல் இருப்பது…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/64_poli_ezhuthugal.html"
  },
  {
    "number": 65,
    "title": "மெய்ம்மயக்கமும் சாரியைகளும்",
    "desc": "சொல்லின் இடையில் மெய்கள் சேர்ந்து வருவது மெய்ம்மயக்கம் (உடனிலை, வேற்றுநிலை). புணர்ச்சியில் நிலைமொழிக்கும் வருமொழிக்கும் இடையில்…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher",
      "research"
    ],
    "url": "lessons/65_meimmayakkam_saariyaigal.html"
  },
  {
    "number": 66,
    "title": "வாக்கிய வகைகள் (அமைப்பு மற்றும் பொருள் அடிப்படையில்)",
    "desc": "அமைப்பால் தனி, தொடர், கலவை என 3 ஆகவும், பொருளால் செய்தி, வினா, விழைவு, உணர்ச்சி என 4 ஆகவும் வாக்கியங்கள் வகைப்படும்.",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/66_vaakkiya_vagaigal.html"
  },
  {
    "number": 67,
    "title": "வேற்றுமை மயக்கம் (தொல்காப்பியம் வேற்றுமை மயங்கியல்)",
    "desc": "ஒரு வேற்றுமைக்குரிய உருபு தன் பொருளை விட்டு, மற்றொரு வேற்றுமையின் பொருளில் மயங்கி வருவது வேற்றுமை மயக்கம் (உருபு மயக்கம்).",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher",
      "research"
    ],
    "url": "lessons/67_vetrumai_mayakkam.html"
  },
  {
    "number": 68,
    "title": "அகத்திணை — கருப்பொருளும் உரிப்பொருளும்",
    "desc": "நிலத்திற்குரிய தெய்வம், உணவு, விலங்கு, மரம், பறவை, பறை, தொழில், யாழ், பண் முதலியன கருப்பொருள். ஐந்திணைக்கும் உரிய அக உணர்வுகள்…",
    "category": "porul",
    "categoryLabel": "பொருளிலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher",
      "research"
    ],
    "url": "lessons/68_agathinai_karupporul_uripporul.html"
  },
  {
    "number": 69,
    "title": "மரபியல் — ஓரறிவு முதல் ஆறறிவு உயிர்கள்",
    "desc": "உலக உயிர்கள் புலன் வளர்ச்சியின் அடிப்படையில் ஓரறிவு (மெய்), ஈரறிவு (+நா), மூவறிவு (+மூக்கு), நான்கறிவு (+கண்), ஐந்தறிவு (+செவி)…",
    "category": "porul",
    "categoryLabel": "பொருளிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/69_marabiyal_aararivu_uyirgal.html"
  },
  {
    "number": 70,
    "title": "புறப்பொருள் 12 திணைகள் (தொல்காப்பியம் vs புறப்பொருள் வெண்பாமாலை மரபு)",
    "desc": "பிற்காலப் புறப்பொருள் மரபில் வெட்சி, கரந்தை, வஞ்சி, காஞ்சி, நொச்சி, உழிஞை, தும்பை, வாகை, பாடாண், பொதுவியல், கைக்கிளை, பெருந்திண…",
    "category": "porul",
    "categoryLabel": "பொருளிலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher"
    ],
    "url": "lessons/70_purapporul_pannirandu_thinaigal.html"
  },
  {
    "number": 71,
    "title": "யாப்பிலக்கணம் — அடியும் பாவினங்களும்",
    "desc": "சீர்களின் எண்ணிக்கையால் அடி குறளடி (2), சிந்தடி (3), அளவடி (4), நெடிலடி (5), கழிநெடிலடி (6+) என 5 வகைப்படும். பாவினங்கள் தாழிசை…",
    "category": "yappu-ani",
    "categoryLabel": "யாப்பும் அணியும்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher",
      "research"
    ],
    "url": "lessons/71_yappu_adi_paavinam.html"
  },
  {
    "number": 72,
    "title": "பிற முக்கிய அணிகள் (தன்மை, உயர்வு நவிற்சி, தீவகம், பிறிது மொழிதல், நிரல்நிறை)",
    "desc": "உள்ளதை உள்ளபடி கூறுவது தன்மை நவிற்சி; மிகைப்படுத்துவது உயர்வு நவிற்சி; ஒரு சொல் பல இடத்தில் பொருள் தருவது தீவகம்; உவமை மட்டும்…",
    "category": "yappu-ani",
    "categoryLabel": "யாப்பும் அணியும்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/72_ani_thanmai_uyarvu_theevagam_pirithumozhithal.html"
  },
  {
    "number": 73,
    "title": "ஈறுகெட்ட எதிர்மறைப் பெயரெச்சம்",
    "desc": "எதிர்மறைப் பெயரெச்சத்தின் இறுதி எழுத்து (த) கெட்டு, எதிர்மறைப் பொருள் தந்து பெயரைக் கொண்டு முடிவது ஈறுகெட்ட எதிர்மறைப் பெயரெச்ச…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/73_eeruketta_ethirmarai_peyarecham.html"
  },
  {
    "number": 74,
    "title": "இரட்டைக்கிளவியும் அடுக்குத்தொடரும் (விரிவான ஒப்பீடு)",
    "desc": "பிரித்தால் பொருள் தராமல் இரண்டாகவே இணைந்து ஒலி–குறிப்பு உணர்த்துவது இரட்டைக்கிளவி (சேர்த்து எழுத வேண்டும்). பிரித்தாலும் பொருள்…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "primary",
    "levelLabel": "வகுப்பு 3–5",
    "tags": [
      "primary",
      "school",
      "higher"
    ],
    "url": "lessons/74_irattaikkilavi_adukkuthodar.html"
  },
  {
    "number": 75,
    "title": "வேர்ச்சொல்லிலிருந்து சொற்கள் உருவாக்குதல்",
    "desc": "பகுபதத்தின் முதலில் நிற்கும் ஏவல் ஒருமை வடிவமே வேர்ச்சொல் (பகுதி). அதோடு தகுந்த இடைநிலைகளையும் விகுதிகளையும் இணைத்து வினைமுற்று…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "school",
    "levelLabel": "வகுப்பு 6–10",
    "tags": [
      "school",
      "higher"
    ],
    "url": "lessons/75_verchol_sollaakkam.html"
  },
  {
    "number": 76,
    "title": "தொல்காப்பிய உவம உருபுகள் (உவமவியல் — பேராசிரியர் உரை)",
    "desc": "உவமையையும் உவமேயத்தையும் இணைக்கும் சொற்கள் உவம உருபுகள். தொல்காப்பியர் அன்ன, ஏய்ப்ப, உறழ, ஒப்ப, என்ன, மான, போல, புரைய முதலிய 36…",
    "category": "porul",
    "categoryLabel": "பொருளிலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher",
      "research"
    ],
    "url": "lessons/76_tolkappiyam_uvama_urupugal.html"
  },
  {
    "number": 77,
    "title": "பிறமொழிச் சொற்களுக்கு இணையான தூய தமிழ் சொற்களும் கலைச்சொல்லாக்கமும்",
    "desc": "அன்றாடப் பேச்சிலும் எழுத்திலும் பிறமொழிச் சொற்களைத் தவிர்த்து, காரணப்பெயர் அடிப்படையில் அமைந்த தூய தமிழ் சொற்களையும் கலைச்சொற்க…",
    "category": "second-language",
    "categoryLabel": "இரண்டாம் மொழி & தொகுப்பு",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher",
      "second-language"
    ],
    "url": "lessons/77_thuya_tamil_kalaisollakkam.html"
  },
  {
    "number": 78,
    "title": "உயிரீற்றுப் புணர்ச்சியும் பண்புப்பெயர்ப் புணர்ச்சியும் (Uyireetru & Panbu-peyar Punarchi)",
    "desc": "நன்னூல் (ஆறுமுக நாவலர் உரை): பண்புப்பெயர்ப் புணர்ச்சியின் எட்டு மாற்றங்களையும் ஒரே நூற்பாவில் தொகுத்து எளிமைப்படுத்துகிறது (சரி…",
    "category": "ezhuthu",
    "categoryLabel": "எழுத்திலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher"
    ],
    "url": "lessons/78_uyireetru_panbupeyar_punarchi.html"
  },
  {
    "number": 79,
    "title": "தன்வினை – பிறவினை (மற்றும் காரண வினை) (Thanvinai & Piravinai)",
    "desc": "சேனாவரையர் உரை (தொல்காப்பியம்) & ஆறுமுக நாவலர் உரை (நன்னூல்): பிறவினை விகுதிகளான வி, பி ஆகியவை ஏவல்/காரணப் பொருளில் (Causative)…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher"
    ],
    "url": "lessons/79_thanvinai_piravinai.html"
  },
  {
    "number": 80,
    "title": "மரபுத்தொடர், இணைமொழி & உவமைத்தொடர் (Marabuthodar, Inaimozhi & Uvamaithodar)",
    "desc": "தொல்காப்பியம் (பொருளதிகாரம் — மரபியல் & உவமவியல், பேராசிரியர் உரை): முன்னோர் வழங்கிய மரபைப் போற்றிச் சொல்லாடல் அமைக்க வேண்டும்…",
    "category": "sol",
    "categoryLabel": "சொல்லிலக்கணம்",
    "level": "higher",
    "levelLabel": "வகுப்பு 11–12 & போட்டித் தேர்வு",
    "tags": [
      "higher",
      "second-language"
    ],
    "url": "lessons/80_marabuthodar_inaimozhi_uvamaithodar.html"
  }
];
if (typeof window !== 'undefined') window.TAMIL_LESSONS = lessons;

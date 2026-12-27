// தமிழ் இலக்கணக் கற்றல் தளம் — பொதுத் தள அமைப்புகள் (site-config.js)
// Google Apps Script Web App URL-ஐப் பதிவேற்றிய பிறகு கீழே ஒட்டவும்.
// எச்சரிக்கை: API Key-ஐ ஒருபோதும் இந்தக் கோப்பில் வைக்க வேண்டாம்!
// API Key-ஐ Google Apps Script → Project Settings → Script Properties-இல் மட்டும் சேமிக்கவும்.

window.SITE_CONFIG = {
  // இணையதளத்தின் முதன்மை முகவரி (Firebase / Custom domain அமைத்தால் இங்கே மாற்றவும்)
  siteUrl: 'https://edpackiaraj.github.io/Tamil-grammar',

  // Google Analytics 4 Measurement ID (எ.கா: 'G-XXXXXXXXXX')
  // GA4 கணக்கில் இருந்து கிடைக்கும் ID-ஐ இங்கே ஒட்டினால் அனைத்துப் பக்கங்களிலும் தானாக இயங்கும்.
  gaMeasurementId: 'G-X5YDNFLXLV',

  // எ.கா: 'https://script.google.com/macros/s/AKfycb.../exec'
  appsScriptUrl: '',

  // நன்கொடை விவரங்கள்
  donate: {
    upiId: 'edpackiaraj@oksbi',
    upiName: 'EDWARD PACKIARAJ S',
    phone: '+91 9786424927',
    bankHolder: 'EDWARD PACKIARAJ S',
    bankName: 'State Bank of India (SBI)',
    accountNo: '30279514357',
    ifsc: 'SBIN0000985',
    micr: '620002018'
  }
};

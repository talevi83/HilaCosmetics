export const BUSINESS_INFO = {
  hebrewName: 'הילה לוי קוסמטיקה מתקדמת',
  hebrewShortName: 'הילה לוי | קוסמטיקה מתקדמת',
  brandWordmark: 'HÌLA LEVÌ',
  brandSubtitle: 'COSMETOLOGY & CARE',
  ownerName: 'הילה לוי',
  tagline:
    'מומחית לפתרון בעיות עור | מתמחה בטיפולי אקנה ופוסט-אקנה | קליניקה פרטית ברמת גן | תוצאות כבר מהטיפול הראשון',
  address: {
    street: 'אצ"ל 2',
    neighborhood: 'שכונת שיכון המזרחי',
    city: 'רמת גן',
    postalCode: '5227401',
    full: 'אצ"ל 2, רמת גן (שכונת שיכון המזרחי, מיקוד 5227401)',
    short: 'אצ"ל 2, רמת גן',
  },
  parkingNote: 'חניה חינם בצמוד לקליניקה',
  workingHours: 'קבלה בתיאום מראש בלבד',
  phoneDisplay: '054-555-2231',
  phoneHref: 'tel:+972545552231',
  email: 'hilla273@gmail.com',
  emailHref: 'mailto:hilla273@gmail.com',
  whatsappNumber: '972545552231',
  defaultWhatsappGreeting:
    'היי הילה, הגעתי מהאתר ואשמח להתייעץ ולתאם תור בקליניקה ברמת גן.',
  social: {
    instagram: 'https://www.instagram.com/hila_levi_cosmetics/',
    instagramHandle: '@hila_levi_cosmetics',
    instagramFollowers: '4,390+',
    instagramPosts: '325',
    facebook:
      'https://www.facebook.com/p/%D7%94%D7%99%D7%9C%D7%94-%D7%9C%D7%95%D7%99-%D7%A7%D7%95%D7%A1%D7%9E%D7%98%D7%99%D7%A7%D7%94-%D7%9E%D7%AA%D7%A7%D7%93%D7%9E%D7%AA-100076754124665/',
    easy: 'https://easy.co.il/page/10101618',
    googleRating: '4.4',
    googleReviewsCount: '13',
    easyRating: '8.1',
    easyReviewsCount: '28',
  },
  navigation: {
    wazeUrl:
      'https://waze.com/ul?q=%D7%90%D7%A6%22%D7%9C%202%20%D7%A8%D7%9E%D7%AA%20%D7%92%D7%9F&navigate=yes',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=%D7%90%D7%A6%22%D7%9C+2+%D7%A8%D7%9E%D7%AA+%D7%92%D7%9F+5227401',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=%D7%90%D7%A6%22%D7%9C%202,%20%D7%A8%D7%9E%D7%AA%20%D7%92%D7%9F&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

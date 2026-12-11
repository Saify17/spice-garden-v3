// ── Spice Garden — site config ──────────────────────────────────────────
// WhatsApp number for orders (country code + number, digits only).
export const WHATSAPP_NUMBER = '923047437115' // Saify's WhatsApp — orders go here
export const PHONE_DISPLAY = '+92 300 1234567' // PLACEHOLDER
export const PHONE_TEL = 'tel:+923001234567'

export const RESTAURANT = {
  name: 'Spice Garden',
  nameUr: 'اسپائس گارڈن',
  tagline: 'Desi BBQ & Karahi in Multan',
  taglineUr: 'ملتان میں دیسی باربی کیو اور کڑاہی',
  address: 'Bosan Road, Gulgasht Colony, Multan, Punjab',
  addressUr: 'بوسن روڈ، گلگشت کالونی، ملتان، پنجاب',
  rating: 4.8,
  reviewCount: 2300,
  hoursShort: '12 PM – 12 AM',
  hoursShortUr: 'دوپہر 12 – رات 12',
  minOrder: 500,
  deliveryFee: 100,
  freeDeliveryAbove: 1500,
  deliveryTime: '30–45 min',
  deliveryAreas: [
    'Gulgasht',
    'Bosan Road',
    'Cantt',
    'Gulshan Market',
    'Wapda Town',
    'Shah Rukn-e-Alam Colony',
  ],
}

export function formatRs(n) {
  return `Rs ${n.toLocaleString('en-US')}`
}

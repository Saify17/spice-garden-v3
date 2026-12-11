import heroImg from '../assets/hero.jpg'
import chickenTikkaImg from '../assets/chicken-tikka.jpg'
import seekhKababImg from '../assets/seekh-kabab.jpg'
import malaiBotiImg from '../assets/malai-boti.jpg'
import beefBotiImg from '../assets/beef-boti.jpg'
import chickenKarahiImg from '../assets/chicken-karahi.jpg'
import muttonKarahiImg from '../assets/mutton-karahi.jpg'
import whiteKarahiImg from '../assets/white-karahi.jpg'
import chickenBiryaniImg from '../assets/chicken-biryani.jpg'
import beefBiryaniImg from '../assets/beef-biryani.jpg'
import sindhiBiryaniImg from '../assets/sindhi-biryani.jpg'
import roghniNaanImg from '../assets/roghni-naan.jpg'
import garlicNaanImg from '../assets/garlic-naan.jpg'
import rotiImg from '../assets/roti.jpg'
import sweetLassiImg from '../assets/sweet-lassi.jpg'
import saltedLassiImg from '../assets/salted-lassi.jpg'
import mintMargaritaImg from '../assets/mint-margarita.jpg'
import gulabJamunImg from '../assets/gulab-jamun.jpg'
import kheerImg from '../assets/kheer.jpg'
import rasmalaiImg from '../assets/rasmalai.jpg'

export const HERO_IMG = heroImg

// spice: 0 = no spice, 1 = mild, 2 = medium, 3 = hot
export const MENU = [
  {
    id: 'chicken-tikka',
    category: 'bbq',
    price: 320,
    photo: chickenTikkaImg,
    badge: 'bestseller',
    spice: 2,
    name: { en: 'Chicken Tikka', ur: 'چکن ٹکا' },
    desc: {
      en: 'Charcoal-grilled leg piece, marinated overnight in yogurt and spices.',
      ur: 'کوئلے پر بھنا ہوا لیگ پیس، دہی اور مصالحوں میں رات بھر میرینیٹ کیا ہوا۔',
    },
  },
  {
    id: 'seekh-kabab',
    category: 'bbq',
    price: 450,
    photo: seekhKababImg,
    badge: 'chef',
    spice: 2,
    name: { en: 'Seekh Kabab (4 pcs)', ur: 'سیخ کباب (4 پیس)' },
    desc: {
      en: 'Smoky minced-beef kebabs, grilled on skewers over charcoal.',
      ur: 'کوئلے پر بھنے ہوئے دھواں دار بیف کباب۔',
    },
  },
  {
    id: 'malai-boti',
    category: 'bbq',
    price: 550,
    photo: malaiBotiImg,
    badge: null,
    spice: 1,
    name: { en: 'Malai Boti', ur: 'ملائی بوٹی' },
    desc: {
      en: 'Creamy, mild chicken cubes — soft, juicy, grilled to order.',
      ur: 'ملائی دار، ہلکے مصالحے والے نرم چکن کے ٹکڑے۔',
    },
  },
  {
    id: 'beef-boti',
    category: 'bbq',
    price: 650,
    photo: beefBotiImg,
    badge: null,
    spice: 3,
    name: { en: 'Beef Behari Boti', ur: 'بیف بہاری بوٹی' },
    desc: {
      en: 'Fiery beef boti with green chillies and raw papaya tenderiser.',
      ur: 'ہری مرچوں کے ساتھ تیز بیف بوٹی۔',
    },
  },
  {
    id: 'chicken-karahi',
    category: 'karahi',
    price: 750,
    photo: chickenKarahiImg,
    badge: 'bestseller',
    spice: 2,
    name: { en: 'Chicken Karahi (Half)', ur: 'چکن کڑاہی (آدھی)' },
    desc: {
      en: 'Our signature karahi — desi ghee, tomatoes, ginger and green chillies.',
      ur: 'ہماری خاص کڑاہی — دیسی گھی، ٹماٹر، ادرک اور ہری مرچیں۔',
    },
  },
  {
    id: 'mutton-karahi',
    category: 'karahi',
    price: 1450,
    photo: muttonKarahiImg,
    badge: 'chef',
    spice: 2,
    name: { en: 'Mutton Karahi (Half)', ur: 'مٹن کڑاہی (آدھی)' },
    desc: {
      en: 'Slow-cooked mutton in a rich tomato and ghee gravy.',
      ur: 'ٹماٹر اور گھی کی گاڑھی گریوی میں دھیمی آنچ پر پکا مٹن۔',
    },
  },
  {
    id: 'white-karahi',
    category: 'karahi',
    price: 850,
    photo: whiteKarahiImg,
    badge: null,
    spice: 1,
    name: { en: 'Chicken White Karahi', ur: 'چکن وائٹ کڑاہی' },
    desc: {
      en: 'Creamy white karahi with black pepper, butter and fresh cream.',
      ur: 'کالی مرچ، مکھن اور تازہ کریم والی کریمی وائٹ کڑاہی۔',
    },
  },
  {
    id: 'chicken-biryani',
    category: 'biryani',
    price: 320,
    photo: chickenBiryaniImg,
    badge: 'bestseller',
    spice: 2,
    name: { en: 'Chicken Biryani', ur: 'چکن بریانی' },
    desc: {
      en: 'Fragrant basmati, chicken, saffron and fried onions. Served with raita.',
      ur: 'خوشبودار باسمتی، چکن، زعفران اور تلی ہوئی پیاز۔ رائتے کے ساتھ۔',
    },
  },
  {
    id: 'beef-biryani',
    category: 'biryani',
    price: 380,
    photo: beefBiryaniImg,
    badge: null,
    spice: 2,
    name: { en: 'Beef Biryani', ur: 'بیف بریانی' },
    desc: {
      en: 'Slow-cooked beef layered with spiced basmati rice.',
      ur: 'مصالحہ دار باسمتی چاول کے ساتھ دھیمی آنچ پر پکا بیف۔',
    },
  },
  {
    id: 'sindhi-biryani',
    category: 'biryani',
    price: 350,
    photo: sindhiBiryaniImg,
    badge: null,
    spice: 3,
    name: { en: 'Sindhi Biryani', ur: 'سندھی بریانی' },
    desc: {
      en: 'Extra spicy, with potatoes, green chillies and dried plums.',
      ur: 'اضافی مصالحہ دار، آلو، ہری مرچیں اور آلو بخارا کے ساتھ۔',
    },
  },
  {
    id: 'roghni-naan',
    category: 'breads',
    price: 60,
    photo: roghniNaanImg,
    badge: null,
    spice: 0,
    name: { en: 'Roghni Naan', ur: 'روغنی نان' },
    desc: {
      en: 'Soft tandoor naan brushed with butter and sesame.',
      ur: 'مکھن اور تل کے ساتھ نرم تندوری نان۔',
    },
  },
  {
    id: 'garlic-naan',
    category: 'breads',
    price: 90,
    photo: garlicNaanImg,
    badge: null,
    spice: 0,
    name: { en: 'Garlic Naan', ur: 'گارلک نان' },
    desc: {
      en: 'Tandoor naan with garlic butter and coriander.',
      ur: 'لہسن کے مکھن اور دھنیے والا تندوری نان۔',
    },
  },
  {
    id: 'roti',
    category: 'breads',
    price: 30,
    photo: rotiImg,
    badge: null,
    spice: 0,
    name: { en: 'Tandoori Roti', ur: 'تندوری روٹی' },
    desc: {
      en: 'Whole-wheat roti, baked fresh in the tandoor.',
      ur: 'تندور میں تازہ پکی ہوئی گندم کی روٹی۔',
    },
  },
  {
    id: 'sweet-lassi',
    category: 'drinks',
    price: 120,
    photo: sweetLassiImg,
    badge: null,
    spice: 0,
    name: { en: 'Sweet Lassi', ur: 'میٹھی لسی' },
    desc: {
      en: 'Thick, sweet yogurt lassi, churned fresh every morning.',
      ur: 'گاڑھی میٹھی دہی کی لسی، ہر صبح تازہ بنتی ہے۔',
    },
  },
  {
    id: 'salted-lassi',
    category: 'drinks',
    price: 100,
    photo: saltedLassiImg,
    badge: null,
    spice: 0,
    name: { en: 'Salted Lassi', ur: 'نمکین لسی' },
    desc: {
      en: 'Classic salted lassi with a pinch of roasted cumin.',
      ur: 'بھنے ہوئے زیرے کے ساتھ کلاسک نمکین لسی۔',
    },
  },
  {
    id: 'mint-margarita',
    category: 'drinks',
    price: 180,
    photo: mintMargaritaImg,
    badge: null,
    spice: 0,
    name: { en: 'Mint Margarita', ur: 'منٹ مارگریٹا' },
    desc: {
      en: 'Fresh mint, lemon and soda over crushed ice.',
      ur: 'تازہ پودینہ، لیموں اور سوڈا، کٹی ہوئی برف کے ساتھ۔',
    },
  },
  {
    id: 'gulab-jamun',
    category: 'desserts',
    price: 150,
    photo: gulabJamunImg,
    badge: null,
    spice: 0,
    name: { en: 'Gulab Jamun (2 pcs)', ur: 'گلاب جامن (2 پیس)' },
    desc: {
      en: 'Warm, syrup-soaked jamuns, made in-house daily.',
      ur: 'گرم، شیرے میں بھیگے ہوئے جامن، روزانہ گھر پر بنتے ہیں۔',
    },
  },
  {
    id: 'kheer',
    category: 'desserts',
    price: 180,
    photo: kheerImg,
    badge: null,
    spice: 0,
    name: { en: 'Kheer', ur: 'کھیر' },
    desc: {
      en: 'Slow-cooked rice pudding with pistachio and cardamom.',
      ur: 'پستہ اور الائچی کے ساتھ دھیمی آنچ پر پکی کھیر۔',
    },
  },
  {
    id: 'rasmalai',
    category: 'desserts',
    price: 220,
    photo: rasmalaiImg,
    badge: null,
    spice: 0,
    name: { en: 'Rasmalai', ur: 'رس ملائی' },
    desc: {
      en: 'Soft chenna discs in chilled saffron milk.',
      ur: 'زعفران والے ٹھنڈے دودھ میں نرم رس ملائی۔',
    },
  },
]

export const DEALS = [
  {
    id: 'deal-bbq',
    price: 2499,
    wasPrice: 2870,
    photo: beefBotiImg,
    serves: { en: '4–5', ur: '4–5' },
    name: { en: 'Family BBQ Platter', ur: 'فیملی باربی کیو پلیٹر' },
    desc: {
      en: '2 Chicken Tikka, 4 Seekh Kabab, 4 Malai Boti, 4 Roghni Naan, 1.5L drink.',
      ur: '2 چکن ٹکا، 4 سیخ کباب، 4 ملائی بوٹی، 4 روغنی نان، 1.5 لیٹر ڈرنک۔',
    },
  },
  {
    id: 'deal-karahi',
    price: 1199,
    wasPrice: 1390,
    photo: chickenKarahiImg,
    serves: { en: '2–3', ur: '2–3' },
    name: { en: 'Karahi Night Deal', ur: 'کڑاہی نائٹ ڈیل' },
    desc: {
      en: 'Chicken Karahi (Half), 2 Roghni Naan, 2 Tandoori Roti, 1 Sweet Lassi.',
      ur: 'چکن کڑاہی (آدھی)، 2 روغنی نان، 2 تندوری روٹی، 1 میٹھی لسی۔',
    },
  },
  {
    id: 'deal-biryani',
    price: 999,
    wasPrice: 1160,
    photo: chickenBiryaniImg,
    serves: { en: '3–4', ur: '3–4' },
    name: { en: 'Biryani Feast', ur: 'بریانی فیسٹ' },
    desc: {
      en: '2 Chicken Biryani, 1 Beef Biryani, 3 Raita, 1 Mint Margarita.',
      ur: '2 چکن بریانی، 1 بیف بریانی، 3 رائتہ، 1 منٹ مارگریٹا۔',
    },
  },
]

export const REVIEWS = [
  {
    name: 'Ahmed Raza',
    stars: 5,
    text: {
      en: 'Best karahi in Multan, no doubt. The chicken karahi tastes like home, and ordering on WhatsApp is so easy.',
      ur: 'ملتان میں بلا شبہ بہترین کڑاہی۔ چکن کڑاہی کا ذائقہ گھر جیسا ہے، اور واٹس ایپ پر آرڈر کرنا بہت آسان ہے۔',
    },
  },
  {
    name: 'Fatima Khan',
    stars: 5,
    text: {
      en: 'Ordered the family BBQ platter for a dawat. Everything arrived hot in 40 minutes. The seekh kabab is a must-try.',
      ur: 'دعوت کے لیے فیملی باربی کیو پلیٹر آرڈر کیا۔ سب کچھ 40 منٹ میں گرم گرم پہنچا۔ سیخ کباب ضرور آزمائیں۔',
    },
  },
  {
    name: 'Bilal Hussain',
    stars: 4,
    text: {
      en: 'Good biryani, proper spicy Sindhi style. Delivery was quick and the naan was still soft.',
      ur: 'اچھی بریانی، صحیح مصالحہ دار سندھی انداز۔ ڈیلیوری تیز تھی اور نان ابھی تک نرم تھا۔',
    },
  },
  {
    name: 'Ayesha Malik',
    stars: 5,
    text: {
      en: 'My kids love the malai boti — mild and juicy. We order every Friday now.',
      ur: 'میرے بچوں کو ملائی بوٹی بہت پسند ہے — ہلکی اور رس دار۔ اب ہم ہر جمعے آرڈر کرتے ہیں۔',
    },
  },
  {
    name: 'Usman Tariq',
    stars: 5,
    text: {
      en: 'Clean taste, fair prices, and they actually answer on WhatsApp. The white karahi is excellent.',
      ur: 'صاف ذائقہ، مناسب قیمتیں، اور واٹس ایپ پر واقعی جواب دیتے ہیں۔ وائٹ کڑاہی بہترین ہے۔',
    },
  },
]

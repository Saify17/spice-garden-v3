import { RESTAURANT, PHONE_DISPLAY, PHONE_TEL } from '../lib/config.js'

export default function Footer({ t, lang, onOrderWhatsApp }) {
  return (
    <footer className="text-white">
      <div className="grid md:grid-cols-[1fr_1.2fr]">
        {/* Gold brand panel */}
        <div className="bg-saffron-500 px-3 py-9 text-leaf-800">
          <div className="mx-auto max-w-[560px] md:ms-auto md:me-0">
            <p className="font-display text-[30px] font-bold">
              {lang === 'ur' ? RESTAURANT.nameUr : RESTAURANT.name}
            </p>
            <p className="mt-1.5 text-sm font-semibold">
              {lang === 'ur' ? RESTAURANT.taglineUr : RESTAURANT.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              {lang === 'ur' ? RESTAURANT.addressUr : RESTAURANT.address}
            </p>
            <p className="mt-2.5 text-base font-extrabold">
              <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            </p>
            <p className="mt-1 text-sm">{t.openToday}</p>
            <button
              onClick={onOrderWhatsApp}
              className="mt-4 rounded-full bg-leaf-800 px-[22px] py-2.5 text-sm font-extrabold text-white hover:bg-leaf-700"
            >
              {t.orderWhatsApp}
            </button>
          </div>
        </div>

        {/* Green links panel */}
        <div className="bg-leaf-800 px-3 py-9">
          <div className="mx-auto grid max-w-[560px] gap-6 sm:grid-cols-2 md:ms-0 md:me-auto">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-saffron-400">
                {lang === 'en' ? 'Explore' : 'دیکھیں'}
              </p>
              <nav className="mt-2.5 flex flex-col">
                <a href="#menu" className="py-1 text-sm font-semibold text-white/85 hover:text-saffron-400">
                  {t.navMenu}
                </a>
                <a href="#deals" className="py-1 text-sm font-semibold text-white/85 hover:text-saffron-400">
                  {t.navDeals}
                </a>
                <a href="#reviews" className="py-1 text-sm font-semibold text-white/85 hover:text-saffron-400">
                  {t.navReviews}
                </a>
                <a href="#visit" className="py-1 text-sm font-semibold text-white/85 hover:text-saffron-400">
                  {t.navVisit}
                </a>
              </nav>
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-saffron-400">
                {t.hoursTitle}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                {t.hoursDaily} · {t.hoursDailyTime}
                <br />
                {t.hoursFriday} {t.hoursFridayTime}
                <br />
                {t.deliveryFeeLine}
                <br />
                {t.deliveryTimeLine} · {t.minOrder}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#04220f] px-3 py-4 text-xs leading-relaxed text-white/60">
        <div className="mx-auto max-w-6xl">{t.footerNote}</div>
      </div>
    </footer>
  )
}

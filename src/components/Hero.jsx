import { HERO_IMG, MENU } from '../data/menu.js'
import { RESTAURANT, PHONE_TEL, PHONE_DISPLAY, formatRs } from '../lib/config.js'

export default function Hero({ t, lang, onOrderWhatsApp }) {
  const tikka = MENU.find((d) => d.id === 'chicken-tikka')
  const jamun = MENU.find((d) => d.id === 'gulab-jamun')
  const karahi = MENU.find((d) => d.id === 'chicken-karahi')

  return (
    <section id="top" className="overflow-hidden bg-cream text-ink">
      <div className="mx-auto grid max-w-6xl gap-8 px-3 pb-12 pt-12 md:grid-cols-[1.05fr_1fr] md:items-center md:pb-[72px] md:pt-[72px]">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-700">
            {lang === 'ur'
              ? `${RESTAURANT.nameUr} · بوسن روڈ، ملتان`
              : `${RESTAURANT.name} · Bosan Road, Multan`}
          </span>
          <h1 className="mt-3.5 font-display text-[40px] font-bold leading-[1.08] md:text-[54px]">
            {lang === 'en' ? (
              <>
                Desi BBQ &amp; Karahi{' '}
                <span className="text-chilli-600">in Multan</span>
              </>
            ) : (
              t.heroTitle
            )}
          </h1>
          <p className="mt-4 max-w-[520px] text-base leading-relaxed text-stone-600">
            {t.heroSub}
          </p>

          <div className="mt-[26px] flex flex-wrap gap-3">
            <button
              onClick={onOrderWhatsApp}
              className="rounded-full bg-leaf-700 px-6 py-3 text-[15px] font-bold text-white hover:bg-leaf-600"
            >
              {t.orderWhatsApp}
            </button>
            <a
              href="#menu"
              className="rounded-full border-2 border-leaf-700 px-6 py-3 text-[15px] font-bold text-leaf-700 hover:bg-leaf-50"
            >
              {t.viewMenu}
            </a>
          </div>

          <div className="mt-[30px] flex flex-wrap gap-7">
            <div>
              <b className="block font-display text-[26px] text-leaf-700">
                {RESTAURANT.rating} ★
              </b>
              <span className="text-[13px] text-stone-500">
                {RESTAURANT.reviewCount.toLocaleString('en-US')}{' '}
                {t.reviewsLabel}
              </span>
            </div>
            <div>
              <b className="block font-display text-[26px] text-leaf-700">
                {RESTAURANT.deliveryTime}
              </b>
              <span className="text-[13px] text-stone-500">
                {lang === 'en' ? 'delivery' : 'ڈیلیوری'}
              </span>
            </div>
            <div>
              <b className="block font-display text-[26px] text-leaf-700">
                {formatRs(RESTAURANT.deliveryFee)}
              </b>
              <span className="text-[13px] text-stone-500">
                {t.freeDelivery}
              </span>
            </div>
          </div>

          <p className="mt-6 text-sm font-bold text-stone-600">
            {t.openToday} ·{' '}
            <a href={PHONE_TEL} className="text-leaf-700 hover:underline">
              {t.callNow}: {PHONE_DISPLAY}
            </a>
          </p>
        </div>

        <div className="relative">
          <img
            src={HERO_IMG}
            alt={lang === 'ur' ? 'اسپائس گارڈن کا کھانا' : 'Spice Garden food'}
            className="h-[340px] w-full rounded-3xl object-cover md:h-[420px]"
            loading="eager"
          />
          {tikka && (
            <img
              src={tikka.photo}
              alt={tikka.name[lang]}
              className="absolute -left-3.5 bottom-6 h-[110px] w-[150px] rounded-2xl border-4 border-cream object-cover shadow-[0_10px_24px_rgba(0,0,0,0.25)]"
              loading="lazy"
            />
          )}
          {jamun && (
            <img
              src={jamun.photo}
              alt={jamun.name[lang]}
              className="absolute -right-2.5 -top-3.5 h-[100px] w-[130px] rounded-2xl border-4 border-cream object-cover shadow-[0_10px_24px_rgba(0,0,0,0.25)]"
              loading="lazy"
            />
          )}
          {karahi && (
            <span className="absolute bottom-4 right-4 rounded-full bg-leaf-800 px-4 py-2 text-[13px] font-extrabold text-white">
              {t.chefSpecial} · {karahi.name[lang]} {formatRs(karahi.price)}
            </span>
          )}
        </div>
      </div>
    </section>
  )
}

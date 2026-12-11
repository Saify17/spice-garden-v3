import { RESTAURANT, PHONE_DISPLAY, PHONE_TEL } from '../lib/config.js'

export default function InfoSection({ t, lang, onOrderWhatsApp }) {
  return (
    <section id="visit" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-3 py-12">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-700">
          {t.visitTitle}
        </p>
        <h2 className="mt-2 font-display text-[32px] font-bold">
          {t.visitTitle}
        </h2>

        {/* Horizontal band — four facts (I3) */}
        <div className="mt-6 grid rounded-[22px] border border-stone-200 bg-white px-2 py-2 md:grid-cols-4 md:px-6">
          <div className="border-b border-stone-200 px-2 py-[18px] md:border-b-0 md:border-e md:px-5 md:py-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-700">
              {t.infoHours}
            </p>
            <p className="mt-2 font-extrabold">
              {lang === 'ur' ? RESTAURANT.hoursShortUr : RESTAURANT.hoursShort}
            </p>
            <p className="mt-1 text-[13px] text-stone-600">
              {lang === 'en' ? 'Mon – Sun' : 'پیر – اتوار'} · {t.hoursFriday}{' '}
              {t.hoursFridayTime}
            </p>
          </div>
          <div className="border-b border-stone-200 px-2 py-[18px] md:border-b-0 md:border-e md:px-5 md:py-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-700">
              {t.infoCall}
            </p>
            <p className="mt-2 font-extrabold">
              <a href={PHONE_TEL} className="hover:text-leaf-700">
                {PHONE_DISPLAY}
              </a>
            </p>
            <p className="mt-1 text-[13px] text-stone-600">{t.openToday}</p>
          </div>
          <div className="border-b border-stone-200 px-2 py-[18px] md:border-b-0 md:border-e md:px-5 md:py-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-700">
              {t.infoDelivery}
            </p>
            <p className="mt-2 font-extrabold">{t.deliveryFeeLine}</p>
            <p className="mt-1 text-[13px] text-stone-600">
              {t.deliveryTimeLine} · {t.minOrder} · {t.paymentLine}
            </p>
          </div>
          <div className="px-2 py-[18px] md:px-5 md:py-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-700">
              {t.infoFind}
            </p>
            <p className="mt-2 font-extrabold">
              {lang === 'ur' ? RESTAURANT.addressUr : RESTAURANT.address}
            </p>
            <p className="mt-1 text-[13px] text-stone-600">
              {lang === 'en'
                ? 'Gulgasht Colony, Multan'
                : 'گلگشت کالونی، ملتان'}
            </p>
          </div>
        </div>

        <div className="mt-[18px] flex flex-wrap items-center gap-2">
          <b className="text-sm">{t.areasLabel}:</b>
          {RESTAURANT.deliveryAreas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-[13px] font-bold text-stone-600"
            >
              {area}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Bosan+Road+Gulgasht+Colony+Multan"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-leaf-700 px-6 py-3 text-[15px] font-bold text-white hover:bg-leaf-600"
          >
            {lang === 'en' ? 'Get Directions →' : 'راستہ دیکھیں →'}
          </a>
          <button
            onClick={onOrderWhatsApp}
            className="rounded-full bg-saffron-500 px-6 py-3 text-[15px] font-bold text-leaf-800 hover:bg-saffron-400"
          >
            {t.orderWhatsApp}
          </button>
        </div>
      </div>
    </section>
  )
}

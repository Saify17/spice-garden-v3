import { DEALS } from '../data/menu.js'
import { formatRs } from '../lib/config.js'

function AddOrStepper({ qty, id, label, onAdd, onSetQty }) {
  if (qty === 0) {
    return (
      <button
        onClick={() => onAdd(id)}
        className="whitespace-nowrap rounded-full bg-saffron-500 px-[18px] py-2 text-sm font-bold text-leaf-800 hover:bg-saffron-400"
      >
        + {label}
      </button>
    )
  }
  return (
    <span className="inline-flex items-center rounded-full bg-leaf-700 text-white">
      <button
        onClick={() => onSetQty(id, qty - 1)}
        className="px-3 py-2 text-lg font-bold"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="min-w-6 text-center text-sm font-bold">{qty}</span>
      <button
        onClick={() => onSetQty(id, qty + 1)}
        className="px-3 py-2 text-lg font-bold"
        aria-label="Increase quantity"
      >
        +
      </button>
    </span>
  )
}

export default function Deals({ t, lang, cart, onAdd, onSetQty }) {
  return (
    <section id="deals" className="scroll-mt-20 bg-leaf-800 text-white">
      <div className="mx-auto max-w-6xl px-3 py-12">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-saffron-400">
          {t.dealsTitle}
        </p>
        <h2 className="mt-2 font-display text-[32px] font-bold">
          {t.dealsTitle}
        </h2>
        <p className="mt-1.5 text-white/70">{t.dealsSub}</p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {DEALS.map((deal) => {
            const save = deal.wasPrice - deal.price
            return (
              <article
                key={deal.id}
                className="flex flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#0b3d20] shadow-sm"
              >
                <div className="relative">
                  <img
                    src={deal.photo}
                    alt={deal.name[lang]}
                    className="h-44 w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute end-3 top-3 rounded-full bg-saffron-500 px-3 py-1 text-xs font-extrabold text-leaf-800">
                    SAVE {formatRs(save)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-[21px] font-bold">
                    {deal.name[lang]}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-white/70">
                    {deal.desc[lang]}
                  </p>
                  <p className="mt-2.5 text-[13px] font-bold text-white/70">
                    {t.serves} {deal.serves[lang]}{' '}
                    {lang === 'en' ? 'people' : 'افراد'}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <p>
                      <span className="text-xl font-extrabold text-saffron-400">
                        {formatRs(deal.price)}
                      </span>{' '}
                      <span className="text-[13px] text-white/70 line-through">
                        {t.was} {formatRs(deal.wasPrice)}
                      </span>
                    </p>
                    <AddOrStepper
                      qty={cart[deal.id] || 0}
                      id={deal.id}
                      label={t.addDeal}
                      onAdd={onAdd}
                      onSetQty={onSetQty}
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

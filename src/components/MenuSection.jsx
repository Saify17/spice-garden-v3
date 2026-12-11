import { useMemo, useState } from 'react'
import { MENU } from '../data/menu.js'
import { CATEGORIES } from '../lib/i18n.js'
import { formatRs } from '../lib/config.js'

function Spice({ level, t }) {
  if (level === 0) return null
  const label =
    level === 1 ? t.spiceMild : level === 2 ? t.spiceMedium : t.spiceHot
  return <p className="mt-1 text-xs text-stone-500">Spice: {label}</p>
}

function AddOrStepper({ qty, id, label, onAdd, onSetQty }) {
  if (qty === 0) {
    return (
      <button
        onClick={() => onAdd(id)}
        className="rounded-full bg-saffron-500 px-[18px] py-2 text-sm font-bold text-leaf-800 hover:bg-saffron-400"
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

function FeatureCard({ dish, lang, t, qty, onAdd, onSetQty }) {
  const badge =
    dish.badge === 'chef'
      ? t.chefSpecial
      : dish.badge === 'bestseller'
        ? t.bestseller
        : null
  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] border border-stone-200 bg-white shadow-sm">
      <div className="relative">
        <img
          src={dish.photo}
          alt={dish.name[lang]}
          className="h-[280px] w-full object-cover md:h-[340px]"
          loading="lazy"
        />
        {badge && (
          <span className="absolute start-3 top-3 rounded-full bg-saffron-500 px-3 py-1 text-xs font-extrabold text-leaf-800">
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-[18px]">
        <h3 className="font-display text-2xl font-bold">{dish.name[lang]}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-stone-600">
          {dish.desc[lang]}
        </p>
        <Spice level={dish.spice} t={t} />
        <div className="mt-3.5 flex items-center justify-between gap-2">
          <span className="text-[22px] font-extrabold text-leaf-700">
            {formatRs(dish.price)}
          </span>
          <AddOrStepper
            qty={qty}
            id={dish.id}
            label={t.add}
            onAdd={onAdd}
            onSetQty={onSetQty}
          />
        </div>
      </div>
    </article>
  )
}

function SmallRow({ dish, lang, t, qty, onAdd, onSetQty }) {
  return (
    <article className="flex items-center gap-3.5 rounded-[18px] border border-stone-200 bg-white p-3">
      <img
        src={dish.photo}
        alt={dish.name[lang]}
        className="h-[84px] w-24 shrink-0 rounded-xl object-cover"
        loading="lazy"
      />
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-[17px] font-bold leading-snug">
          {dish.name[lang]}
        </h3>
        <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-stone-600">
          {dish.desc[lang]}
        </p>
        <Spice level={dish.spice} t={t} />
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1.5 text-end">
        <span className="font-extrabold text-leaf-700">
          {formatRs(dish.price)}
        </span>
        <AddOrStepper
          qty={qty}
          id={dish.id}
          label={t.add}
          onAdd={onAdd}
          onSetQty={onSetQty}
        />
      </div>
    </article>
  )
}

export default function MenuSection({ t, lang, cart, onAdd, onSetQty }) {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [bestOnly, setBestOnly] = useState(false)

  const dishes = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MENU.filter((d) => {
      if (category !== 'all' && d.category !== category) return false
      if (bestOnly && d.badge !== 'bestseller') return false
      if (!q) return true
      return (
        d.name.en.toLowerCase().includes(q) ||
        d.name.ur.includes(query.trim()) ||
        d.desc.en.toLowerCase().includes(q)
      )
    })
  }, [category, query, bestOnly])

  const [feature, ...rest] = useMemo(() => {
    // Default view: the signature Chicken Karahi leads, as in the M4 sample.
    // Any filter/search keeps the first match as the feature.
    const isDefault =
      category === 'all' && !query.trim() && !bestOnly
    if (!isDefault) return dishes
    const fi = dishes.findIndex((d) => d.id === 'chicken-karahi')
    if (fi <= 0) return dishes
    return [dishes[fi], ...dishes.slice(0, fi), ...dishes.slice(fi + 1)]
  }, [dishes, category, query, bestOnly])
  const smalls = rest.slice(0, 4)
  const more = rest.slice(4)

  return (
    <section id="menu" className="mx-auto max-w-6xl scroll-mt-20 px-3 py-12">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-700">
        {t.menuTitle}
      </p>
      <h2 className="mt-2 font-display text-[32px] font-bold">{t.menuTitle}</h2>
      <p className="mt-1.5 text-stone-600">{t.menuSub}</p>

      <div className="sticky top-[60px] z-30 -mx-3 mt-6 bg-cream px-3 py-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="w-full rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-leaf-600"
        />
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
                category === c.id
                  ? 'bg-leaf-700 text-white'
                  : 'bg-white text-stone-700 ring-1 ring-stone-300 hover:ring-leaf-600'
              }`}
            >
              {c[lang]}
            </button>
          ))}
          <button
            onClick={() => setBestOnly((v) => !v)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
              bestOnly
                ? 'bg-saffron-500 text-leaf-800'
                : 'bg-white text-stone-700 ring-1 ring-stone-300'
            }`}
          >
            ★ {t.bestsellers}
          </button>
        </div>
      </div>

      {dishes.length === 0 ? (
        <p className="py-10 text-center text-stone-500">
          {lang === 'en'
            ? 'No dishes match your search. Try another word.'
            : 'آپ کی تلاش سے کوئی کھانا نہیں ملا۔ کوئی اور لفظ آزمائیں۔'}
        </p>
      ) : (
        <>
          {/* Feature dish + small cards (M4 editorial layout) */}
          <div className="mt-4 grid gap-5 md:grid-cols-[1.15fr_1fr]">
            <FeatureCard
              dish={feature}
              lang={lang}
              t={t}
              qty={cart[feature.id] || 0}
              onAdd={onAdd}
              onSetQty={onSetQty}
            />
            <div className="flex flex-col gap-5">
              {smalls.map((d) => (
                <SmallRow
                  key={d.id}
                  dish={d}
                  lang={lang}
                  t={t}
                  qty={cart[d.id] || 0}
                  onAdd={onAdd}
                  onSetQty={onSetQty}
                />
              ))}
            </div>
          </div>
          {more.length > 0 && (
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {more.map((d) => (
                <SmallRow
                  key={d.id}
                  dish={d}
                  lang={lang}
                  t={t}
                  qty={cart[d.id] || 0}
                  onAdd={onAdd}
                  onSetQty={onSetQty}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}

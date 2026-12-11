import { REVIEWS } from '../data/menu.js'
import { RESTAURANT } from '../lib/config.js'

function Stars({ n, className }) {
  return (
    <div className={className} aria-label={`${n} stars`}>
      {'★'.repeat(n)}
      {'☆'.repeat(5 - n)}
    </div>
  )
}

function initials(name) {
  return name
    .split(' ')
    .map((w) => w.charAt(0))
    .join('')
    .toUpperCase()
}

export default function Reviews({ t, lang }) {
  return (
    <section id="reviews" className="scroll-mt-20 bg-leaf-800 text-white">
      <div className="mx-auto max-w-6xl px-3 py-12">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-saffron-400">
          {t.navReviews}
        </p>
        <div className="mt-2 flex flex-wrap items-end gap-6">
          <h2 className="font-display text-[32px] font-bold">
            {t.reviewsTitle}
          </h2>
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-[56px] font-bold leading-none text-saffron-400">
              {RESTAURANT.rating}
            </span>
            <span className="text-xl tracking-wide text-saffron-500">
              ★★★★★
            </span>
            <span className="text-sm text-white/75">
              {RESTAURANT.reviewCount.toLocaleString('en-US')}{' '}
              {t.reviewsLabel}
            </span>
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure
              key={r.name}
              className="rounded-[20px] border border-white/10 bg-[#0b3d20] p-5 shadow-sm"
            >
              <Stars
                n={r.stars}
                className="text-[17px] tracking-wide text-saffron-500"
              />
              <blockquote className="mt-2.5 text-sm leading-relaxed text-white/80">
                “{r.text[lang]}”
              </blockquote>
              <figcaption className="mt-3 flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron-500 text-[13px] font-extrabold text-leaf-800">
                  {initials(r.name)}
                </span>
                <span className="text-sm font-extrabold text-saffron-400">
                  — {r.name}
                </span>
              </figcaption>
            </figure>
          ))}

          {/* Gold CTA card */}
          <div className="flex flex-col items-start justify-center rounded-[20px] bg-saffron-500 p-5 text-leaf-800">
            <p className="font-display text-2xl font-bold">{t.ctaHungry}</p>
            <p className="mt-1.5 text-sm leading-relaxed">{t.ctaHungrySub}</p>
            <a
              href="#menu"
              className="mt-4 rounded-full bg-leaf-800 px-5 py-2.5 text-sm font-extrabold text-white hover:bg-leaf-700"
            >
              {t.viewMenu}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

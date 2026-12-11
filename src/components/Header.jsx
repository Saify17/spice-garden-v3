import { RESTAURANT } from '../lib/config.js'

export default function Header({ t, lang, onToggleLang, cartCount, onOpenCart }) {
  return (
    <header className="sticky top-0 z-40 bg-leaf-800 text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-saffron-500 text-xl font-bold text-leaf-800">
            {RESTAURANT.name.charAt(0)}
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold tracking-wide">
              {lang === 'ur' ? RESTAURANT.nameUr : RESTAURANT.name}
            </span>
            <span className="hidden text-[11px] text-saffron-400 sm:block">
              {lang === 'ur' ? RESTAURANT.taglineUr : RESTAURANT.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 text-sm font-medium md:flex">
          <a href="#menu" className="hover:text-saffron-400">
            {t.navMenu}
          </a>
          <a href="#deals" className="hover:text-saffron-400">
            {t.navDeals}
          </a>
          <a href="#reviews" className="hover:text-saffron-400">
            {t.navReviews}
          </a>
          <a href="#visit" className="hover:text-saffron-400">
            {t.navVisit}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleLang}
            className="rounded-full border border-white/40 px-3 py-1.5 text-sm font-semibold hover:bg-white/10"
            aria-label="Switch language"
          >
            {lang === 'en' ? 'اردو' : 'EN'}
          </button>
          <button
            onClick={onOpenCart}
            className="relative rounded-full bg-saffron-500 px-4 py-2 text-sm font-bold text-leaf-800 hover:bg-saffron-400"
          >
            {t.viewCart}
            {cartCount > 0 && (
              <span className="absolute -top-2 -end-2 flex h-6 w-6 items-center justify-center rounded-full bg-chilli-600 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

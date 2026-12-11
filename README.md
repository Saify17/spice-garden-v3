# Spice Garden V3 — Restaurant Website with WhatsApp Ordering (TOP #2 sections)

Fictional Pakistani restaurant (Multan) built as a **Fiverr portfolio sample**:
React 19 + Vite 8 + Tailwind CSS v4. No backend — orders go to WhatsApp.

## Features

- **Menu as real text** (never a PDF): 19 dishes in 6 categories — BBQ, Karahi,
  Biryani, Breads, Drinks, Desserts — with Rs prices, photos, spice levels and
  Chef's Special / Bestseller badges
- **Search + sticky category tabs + Bestsellers filter**
- **Cart** (add / quantity stepper / remove, saved in localStorage) with
  subtotal, delivery fee (Rs 100, free over Rs 1,500) and total
- **WhatsApp checkout**: builds the full order message (items, totals, name,
  phone, address, delivery/pickup) and opens `wa.me` — no commission
- **3 family deals** with struck-through "was" prices
- **EN / اردو language toggle** — the whole UI translates and switches to RTL
- **Opening hours, location, delivery areas, payment info** on the first screen
  and in a Visit Us section; **reviews** (4.8★, 2,300+)
- **Sticky mobile bottom bar** (View Cart + Order on WhatsApp) and tap-to-call
- Responsive, fast: ~1.9 MB of photos total, no external fonts or videos

## Competitor patterns applied (research, Dec 2026)

From Routeless (15 best restaurant sites), Whitepeak (Sweetgreen, Shake Shack)
and WhatsApp-ordering guides (SkillMaking, DeskBees, Ashvara): hero names the
food style + city with the order button right under it; hours and rating on the
first screen; menu as searchable text with prices; one big order action; a
pinned order/call bar on phones; real food photos; delivery areas, minimum
order and payment stated plainly; no autoplay video heroes.

## Run / deploy

```bash
npm install
npm run build        # → dist/
npm run preview      # serve locally to check
```

Deploy the `dist/` folder with Netlify Drop (drag-and-drop) or any static host.

## Swap the WhatsApp number (one line)

`src/lib/config.js` → `WHATSAPP_NUMBER` (digits only, with country code).
It is currently a **PLACEHOLDER** (`923001234567`, not a real number), and the
display phone `+92 300 1234567` is a placeholder too. Swap both before
presenting the site as a real client's work.

## Photos

Real food photos, free to use (CC licences), fetched via Openverse from Flickr
and Wikimedia Commons and verified one by one before use. Photos showing
people, the wrong dish, or a logo badge were rejected and replaced. Originals
in `photo-sources/`; optimised copies in `src/assets/`. Full per-photo notes in
the build report. Note: the "Zarda" dessert could not be sourced reliably
(Openverse results were a building photo series), so the menu serves
**Rasmalai** instead.

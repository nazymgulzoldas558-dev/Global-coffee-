import { useMemo, useState } from 'react';
import { Gift, Instagram, Search, SlidersHorizontal, Smartphone, X } from 'lucide-react';
import {
  ADDONS_DATA,
  AddonItem,
  CartItem,
  CategoryId,
  DECAF_PRICE,
  DrinkItem,
  formatPrice,
  getAddonTitle,
  getCategorySub,
  getCategoryTitle,
  getDrinkSub,
  getDrinkTitle,
  GOOGLE_PLAY_URL,
  INSTAGRAM_URL,
  Lang,
  MENU_CATEGORIES,
  UI_DICT,
} from '../data/coffeeData';

interface MenuViewProps {
  lang: Lang;
  cart: CartItem[];
  onQuickAddDrink: (drink: DrinkItem, volume: string, price: number) => void;
  onQuickAddAddon: (addon: AddonItem) => void;
  onOpenDrink: (drink: DrinkItem) => void;
}

export function MenuView({
  lang,
  cart,
  onQuickAddDrink,
  onQuickAddAddon,
  onOpenDrink,
}: MenuViewProps) {
  const [activeCat, setActiveCat] = useState<'all' | CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const t = UI_DICT[lang];

  const getQtyForSize = (drink: DrinkItem, volume: string): number => {
    const key = `${drink.id}__${volume}`;
    return cart.find((c) => c.key === key)?.qty || 0;
  };

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const cats =
      activeCat === 'all'
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((c) => c.id === activeCat);

    return cats
      .map((cat) => {
        const items = q
          ? cat.items.filter((it) =>
              `${it.kz} ${it.ru} ${it.en}`.toLowerCase().includes(q)
            )
          : cat.items;
        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [activeCat, searchQuery]);

  return (
    <main className="mx-auto max-w-[1200px] px-5 pb-28 pt-8 md:px-8 md:pt-10">
      {/* Top Heading & Search */}
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(32px,4vw,46px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-[#F7EFE4]">
            {t.menu_page_title}
          </h1>
          <p className="mt-2 max-w-[54ch] text-[15px] text-[#C4B3A0]">{t.menu_page_sub}</p>
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#F0CA86]">
            <Gift className="h-4 w-4 shrink-0 text-[#DFB471]" />
            <span>{t.gift_note}</span>
          </div>
        </div>

        <label className="relative flex w-full items-center md:w-[320px]">
          <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#DFB471]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.search_ph}
            aria-label={t.search_ph}
            className="min-h-[46px] w-full rounded-full border border-[#DFB471]/30 bg-[#19120D] pl-11 pr-10 text-sm font-medium text-[#F7EFE4] placeholder:text-[#C4B3A0]/60 transition-colors focus:border-[#DFB471] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#C4B3A0] hover:bg-[#DFB471]/15 hover:text-[#F7EFE4] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      {/* Desktop Categories Grid (matches MenuCategoriesGrid.html) */}
      <section className="mb-7 hidden sm:block" aria-label={t.cats_kicker}>
        <div className="mb-3 text-xs font-bold tracking-[0.06em] text-[#DFB471]">
          {t.cats_kicker}
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          {MENU_CATEGORIES.map((cat) => {
            const minPrice = Math.min(...cat.items.flatMap((it) => it.sizes.map((s) => s[1])));
            const active = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat((prev) => (prev === cat.id ? 'all' : cat.id))}
                className={`flex min-h-[112px] flex-col justify-between rounded-[16px] border p-4 text-left transition-all duration-150 cursor-pointer ${
                  active
                    ? 'border-[#DFB471] bg-gradient-to-br from-[#2B1F16] to-[#19120D] shadow-[0_12px_28px_rgba(223,180,113,0.14)]'
                    : 'border-[#DFB471]/25 bg-[#19120D] hover:border-[#DFB471]/70 hover:bg-[#221811]'
                }`}
              >
                <div>
                  <div className="font-[family-name:var(--font-display)] text-[17px] font-bold leading-tight text-[#F7EFE4]">
                    {getCategoryTitle(cat, lang)}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#C4B3A0]">
                    {getCategorySub(cat, lang)}
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 text-[11.5px] font-semibold text-[#C4B3A0] tabular-nums">
                  <span>
                    {cat.items.length} {t.pos_unit}
                  </span>
                  <span className="text-[#DFB471]">
                    {t.from_price} {formatPrice(minPrice)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Scrollable Category Tabs (matches both Desktop & MobileMenu.html) */}
      <div className="mb-8 overflow-x-auto pb-1 scrollbar-none">
        <div className="inline-flex min-w-full items-center gap-2 sm:min-w-0">
          <button
            type="button"
            onClick={() => setActiveCat('all')}
            className={`min-h-[40px] shrink-0 rounded-full border px-4 text-[13px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
              activeCat === 'all'
                ? 'border-[#DFB471] bg-[#DFB471] text-[#140E0A]'
                : 'border-[#DFB471]/25 bg-[#19120D] text-[#C4B3A0] hover:border-[#DFB471] hover:text-[#F7EFE4]'
            }`}
          >
            {t.all_cats}
          </button>
          {MENU_CATEGORIES.map((cat) => {
            const active = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`min-h-[40px] shrink-0 rounded-full border px-4 text-[13px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'border-[#DFB471] bg-[#DFB471] text-[#140E0A]'
                    : 'border-[#DFB471]/25 bg-[#19120D] text-[#C4B3A0] hover:border-[#DFB471] hover:text-[#F7EFE4]'
                }`}
              >
                {getCategoryTitle(cat, lang)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Drinks Catalog */}
      <section aria-label="Drinks list" className="space-y-10">
        {filteredCategories.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-[20px] border border-[#DFB471]/25 bg-[#19120D] px-6 py-16 text-center">
            <p className="text-sm font-medium text-[#C4B3A0]">{t.no_results}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCat('all');
              }}
              className="min-h-[42px] rounded-full bg-[#DFB471] px-5 text-sm font-bold text-[#140E0A] hover:brightness-105 cursor-pointer"
            >
              {t.reset_filters}
            </button>
          </div>
        ) : (
          filteredCategories.map((cat) => (
            <div key={cat.id} id={cat.id}>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DFB471]/20 pb-3">
                <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-[28px] font-bold text-[#F7EFE4]">
                  {getCategoryTitle(cat, lang)}
                </h2>
                <span className="text-xs font-semibold text-[#C4B3A0] tabular-nums">
                  {getCategorySub(cat, lang)} · {cat.items.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((drink) => {
                  const title = getDrinkTitle(drink, lang);
                  const sub = getDrinkSub(drink, lang);
                  return (
                    <article
                      key={drink.id}
                      className="flex flex-col justify-between gap-4 rounded-[16px] border border-[#DFB471]/22 bg-[#19120D] p-4 sm:p-5 transition-colors hover:border-[#DFB471]/60 hover:bg-[#201711]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenDrink(drink)}
                          className="text-left group cursor-pointer"
                        >
                          <div className="text-[16px] font-bold leading-snug text-[#F7EFE4] transition-colors group-hover:text-[#F0CA86]">
                            {title}
                          </div>
                          {sub && sub !== title && (
                            <div className="mt-0.5 text-xs font-medium text-[#C4B3A0]">{sub}</div>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenDrink(drink)}
                          aria-label={`${t.customize_hint} ${title}`}
                          title={t.customize_hint}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DFB471]/25 bg-[#130E0A] text-[#DFB471] transition-colors hover:border-[#DFB471] hover:bg-[#DFB471]/15 cursor-pointer"
                        >
                          <SlidersHorizontal className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {drink.sizes.map(([vol, price]) => {
                          const qty = getQtyForSize(drink, vol);
                          return (
                            <button
                              key={vol}
                              type="button"
                              onClick={() => onQuickAddDrink(drink, vol, price)}
                              className={`relative flex min-h-[44px] min-w-[82px] flex-col items-start justify-center rounded-[12px] border px-3 py-1.5 text-left transition-all duration-150 cursor-pointer ${
                                qty > 0
                                  ? 'border-[#DFB471] bg-[#DFB471] text-[#140E0A]'
                                  : 'border-[#DFB471]/25 bg-[#130E0A] text-[#F7EFE4] hover:border-[#DFB471] hover:bg-[#DFB471]/10'
                              }`}
                            >
                              <span className="text-[13px] font-extrabold tabular-nums">
                                {formatPrice(price)}
                              </span>
                              <span
                                className={`text-[10.5px] font-semibold leading-tight ${
                                  qty > 0 ? 'text-[#140E0A]/80' : 'text-[#C4B3A0]'
                                }`}
                              >
                                {vol}
                              </span>
                              {qty > 0 && (
                                <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#140E0A] px-1 text-[10px] font-extrabold text-[#F0CA86] ring-1 ring-[#DFB471] tabular-nums">
                                  ×{qty}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </section>

      {/* Add-ons & DECAF Section */}
      <section className="mt-12 rounded-[20px] border border-[#DFB471]/28 bg-[#19120D] p-6">
        <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F7EFE4]">
          {t.addons_title}
        </h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {ADDONS_DATA.map((addon) => (
            <button
              key={addon.id}
              type="button"
              onClick={() => onQuickAddAddon(addon)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#DFB471]/30 bg-[#130E0A] px-4 text-[13px] font-semibold text-[#F7EFE4] transition-colors hover:border-[#DFB471] hover:bg-[#DFB471]/12 cursor-pointer"
            >
              <span>{getAddonTitle(addon, lang)}</span>
              <span className="font-extrabold text-[#DFB471] tabular-nums">
                {formatPrice(addon.price)}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 border-t border-[#DFB471]/15 pt-4 text-sm text-[#C4B3A0]">
          <strong className="font-extrabold text-[#F0CA86] tabular-nums">
            DECAF — {formatPrice(DECAF_PRICE)}
          </strong>
          <span className="mx-2 text-[#DFB471]/60" aria-hidden="true">·</span>
          <span>{t.decaf_desc}</span>
        </div>
      </section>

      {/* App Links Block */}
      <div className="mt-10 flex flex-col items-center gap-4 rounded-[20px] border border-[#DFB471]/22 bg-[#130E0A] px-6 py-8 text-center">
        <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F7EFE4]">
          {t.footer_app_title}
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#DFB471]/30 bg-[#19120D] px-5 text-sm font-semibold text-[#F7EFE4] transition-colors hover:border-[#DFB471] hover:text-[#F0CA86]"
          >
            <Instagram className="h-4 w-4 text-[#DFB471]" />
            <span>@global_coffee_kz</span>
          </a>
          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#DFB471]/30 bg-[#19120D] px-5 text-sm font-semibold text-[#F7EFE4] transition-colors hover:border-[#DFB471] hover:text-[#F0CA86]"
          >
            <Smartphone className="h-4 w-4 text-[#DFB471]" />
            <span>
              {t.store_available} · Google Play
            </span>
          </a>
        </div>
      </div>
    </main>
  );
}

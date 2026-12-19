import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Gift, Minus, Plus, X } from 'lucide-react';
import {
  ADDONS_DATA,
  ALL_DRINKS,
  DECAF_PRICE,
  DrinkItem,
  FEATURED_MODAL_IDS,
  formatPrice,
  getAddonTitle,
  getCategoryTitle,
  getDrinkSub,
  getDrinkTitle,
  Lang,
  MENU_CATEGORIES,
  UI_DICT,
} from '../data/coffeeData';
import { CoffeeCupIllustration } from './BrandMark';

interface ProductDetailModalProps {
  drink: DrinkItem | null;
  lang: Lang;
  onClose: () => void;
  onSelectDrink: (drink: DrinkItem) => void;
  onAddToCart: (item: {
    drinkId: string;
    kz: string;
    ru: string;
    en: string;
    volume: string;
    meta: string;
    price: number;
    qty: number;
  }) => void;
  onOpenCart: () => void;
}

export function ProductDetailModal({
  drink,
  lang,
  onClose,
  onSelectDrink,
  onAddToCart,
  onOpenCart,
}: ProductDetailModalProps) {
  const [sizeIdx, setSizeIdx] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [isDecaf, setIsDecaf] = useState(false);
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const t = UI_DICT[lang];

  useEffect(() => {
    setSizeIdx(0);
    setSelectedAddons([]);
    setIsDecaf(false);
    setQty(1);
    setAddedFeedback(null);
    setImgError(false);
  }, [drink?.id]);

  useEffect(() => {
    if (!drink) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drink, onClose]);

  const featuredDrinks = useMemo(
    () =>
      FEATURED_MODAL_IDS.map((id) => ALL_DRINKS.find((d) => d.id === id)).filter(
        (d): d is DrinkItem => Boolean(d)
      ),
    []
  );

  if (!drink) return null;

  const category = MENU_CATEGORIES.find((c) => c.id === drink.categoryId);
  const activeSize = drink.sizes[sizeIdx] || drink.sizes[0];
  const [volume, basePrice] = activeSize;

  const addonsSum = selectedAddons.reduce((sum, id) => {
    const found = ADDONS_DATA.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const unitPrice = basePrice + addonsSum + (isDecaf ? DECAF_PRICE : 0);
  const totalPrice = unitPrice * qty;

  const title = getDrinkTitle(drink, lang);
  const sub = getDrinkSub(drink, lang);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    const addonLabels = selectedAddons
      .map((id) => ADDONS_DATA.find((a) => a.id === id))
      .filter((a): a is NonNullable<typeof a> => Boolean(a))
      .map((a) => `${getAddonTitle(a, lang)} (+${formatPrice(a.price)})`);
    if (isDecaf) {
      addonLabels.push(`DECAF (+${formatPrice(DECAF_PRICE)})`);
    }
    const meta = `${volume} · ${addonLabels.length ? addonLabels.join(', ') : t.modal_no_addons}`;

    onAddToCart({
      drinkId: drink.id,
      kz: drink.kz,
      ru: drink.ru,
      en: drink.en,
      volume,
      meta,
      price: unitPrice,
      qty,
    });

    setAddedFeedback(`${t.modal_added} ${title} (${volume}) × ${qty}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060402]/80 p-3 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-drink-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-[920px] max-h-[92vh] overflow-y-auto rounded-[24px] border border-[#DFB471]/30 bg-[#19120D] shadow-[0_28px_80px_rgba(0,0,0,0.68)] md:grid-cols-[360px_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFB471]/30 bg-[#0B0806]/85 text-[#DFB471] transition-colors hover:border-[#DFB471] hover:bg-[#221811] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Visual Column */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#DFB471]/20 bg-[#130E0A] p-6 md:border-b-0 md:border-r">
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-[20px] border border-[#DFB471]/25 bg-gradient-to-br from-[#231710] to-[#0D0906] aspect-[4/3] flex items-center justify-center">
              {drink.image && !imgError ? (
                <img
                  src={drink.image}
                  alt={title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <CoffeeCupIllustration />
              )}
            </div>

            {drink.gift && (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F0CA86]">
                <Gift className="h-4 w-4 shrink-0 text-[#DFB471]" />
                <span>{t.modal_gift}</span>
              </div>
            )}
          </div>

          <div>
            <div className="mb-2.5 text-[11px] font-bold tracking-[0.08em] text-[#C4B3A0]">
              {t.modal_quick_view}
            </div>
            <div className="flex flex-wrap gap-2">
              {featuredDrinks.map((item) => {
                const active = item.id === drink.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectDrink(item)}
                    className={`min-h-[34px] rounded-full px-3 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#DFB471] text-[#140E0A]'
                        : 'border border-[#DFB471]/25 bg-[#19120D] text-[#C4B3A0] hover:border-[#DFB471] hover:text-[#F7EFE4]'
                    }`}
                  >
                    {getDrinkTitle(item, lang)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Controls Column */}
        <div className="flex flex-col gap-5 p-6 md:p-7">
          <div className="pr-10">
            {category && (
              <div className="mb-2 text-xs font-semibold text-[#DFB471]">
                {getCategoryTitle(category, lang)}
              </div>
            )}
            <h2
              id="modal-drink-title"
              className="font-[family-name:var(--font-display)] text-2xl sm:text-[30px] font-extrabold leading-[1.1] text-[#F7EFE4]"
            >
              {title}
            </h2>
            {sub && sub !== title && (
              <div className="mt-1 text-sm font-medium text-[#C4B3A0]">{sub}</div>
            )}
            {drink.desc && (
              <p className="mt-3 text-sm leading-relaxed text-[#C4B3A0]">{drink.desc[lang]}</p>
            )}
          </div>

          {/* Sizes */}
          <div>
            <div className="mb-2.5 text-xs font-bold text-[#DFB471]">{t.modal_size}</div>
            <div className="flex flex-wrap gap-2.5">
              {drink.sizes.map(([vol, price], idx) => {
                const active = idx === sizeIdx;
                return (
                  <button
                    key={vol}
                    type="button"
                    onClick={() => setSizeIdx(idx)}
                    className={`flex min-h-[48px] flex-col items-start justify-center rounded-[14px] border px-4 py-2 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#DFB471] bg-[#DFB471] text-[#140E0A]'
                        : 'border-[#DFB471]/25 bg-[#130E0A] text-[#F7EFE4] hover:border-[#DFB471]'
                    }`}
                  >
                    <span className="text-sm font-extrabold tabular-nums">{formatPrice(price)}</span>
                    <span className={`text-[11px] font-semibold ${active ? 'text-[#140E0A]/80' : 'text-[#C4B3A0]'}`}>
                      {vol}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add-ons */}
          <div>
            <div className="mb-2.5 text-xs font-bold text-[#DFB471]">{t.modal_addons}</div>
            <div className="flex flex-wrap gap-2">
              {ADDONS_DATA.map((addon) => {
                const active = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`min-h-[38px] rounded-full border px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#DFB471] bg-[#DFB471]/20 text-[#F0CA86]'
                        : 'border-[#DFB471]/25 bg-[#130E0A] text-[#C4B3A0] hover:border-[#DFB471] hover:text-[#F7EFE4]'
                    }`}
                  >
                    {getAddonTitle(addon, lang)}{' '}
                    <span className="tabular-nums text-[#DFB471]">+{formatPrice(addon.price)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* DECAF toggle */}
          <button
            type="button"
            role="checkbox"
            aria-checked={isDecaf}
            onClick={() => setIsDecaf((v) => !v)}
            className={`flex w-full items-center justify-between gap-4 rounded-[16px] border p-4 text-left transition-colors cursor-pointer ${
              isDecaf
                ? 'border-[#DFB471] bg-[#DFB471]/12'
                : 'border-[#DFB471]/25 bg-[#130E0A] hover:border-[#DFB471]/60'
            }`}
          >
            <div>
              <div className="text-sm font-extrabold text-[#F7EFE4] tabular-nums">
                DECAF · +{formatPrice(DECAF_PRICE)}
              </div>
              <div className="mt-0.5 text-xs text-[#C4B3A0]">{t.decaf_desc}</div>
            </div>
            <span
              className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                isDecaf
                  ? 'border-[#DFB471] bg-[#DFB471] text-[#140E0A]'
                  : 'border-[#DFB471]/40 bg-transparent'
              }`}
            >
              {isDecaf && <Check className="h-4 w-4 stroke-[3]" />}
            </span>
          </button>

          {/* Quantity + Add CTA */}
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="inline-flex h-[48px] items-center justify-between gap-4 rounded-full border border-[#DFB471]/30 bg-[#130E0A] px-2 sm:w-auto">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#DFB471] transition-colors hover:bg-[#DFB471]/15 cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[24px] text-center text-sm font-extrabold text-[#F7EFE4] tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#DFB471] transition-colors hover:bg-[#DFB471]/15 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-gradient-to-br from-[#F0CA86] to-[#DFB471] px-6 text-sm font-extrabold text-[#140E0A] tabular-nums shadow-[0_10px_24px_rgba(223,180,113,0.22)] transition-transform duration-150 hover:-translate-y-px hover:brightness-105 cursor-pointer"
              >
                {t.modal_add} · {formatPrice(totalPrice)}
              </button>
            </div>

            {addedFeedback && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[#DFB471]/30 bg-[#DFB471]/10 px-4 py-2.5 text-xs font-semibold text-[#F0CA86]">
                <span>{addedFeedback}</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCart();
                  }}
                  className="inline-flex items-center gap-1 font-extrabold text-[#F7EFE4] underline underline-offset-2 hover:text-[#F0CA86] cursor-pointer"
                >
                  <span>{t.modal_to_checkout}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

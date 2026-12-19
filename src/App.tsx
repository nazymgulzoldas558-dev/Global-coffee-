import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import {
  AddonItem,
  CartItem,
  DEFAULT_REVIEWS,
  DrinkItem,
  formatPrice,
  Lang,
  PageView,
  ReviewItem,
  STORAGE_KEYS,
  UI_DICT,
} from './data/coffeeData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingView } from './components/LandingView';
import { MenuView } from './components/MenuView';
import { ReviewsView } from './components/ReviewsView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';

const VALID_LANGS: readonly Lang[] = ['kk', 'ru', 'en'];

function loadStoredLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.lang);
    if (saved && (VALID_LANGS as readonly string[]).includes(saved)) {
      return saved as Lang;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'kk';
}

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.cart);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as CartItem).key === 'string' &&
        typeof (item as CartItem).kz === 'string' &&
        typeof (item as CartItem).ru === 'string' &&
        typeof (item as CartItem).en === 'string' &&
        typeof (item as CartItem).volume === 'string' &&
        typeof (item as CartItem).meta === 'string' &&
        typeof (item as CartItem).price === 'number' &&
        typeof (item as CartItem).qty === 'number' &&
        (item as CartItem).qty > 0
    );
  } catch {
    return [];
  }
}

function loadStoredReviews(): ReviewItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.reviews);
    if (!raw) return DEFAULT_REVIEWS;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_REVIEWS;
    const valid = parsed.filter(
      (item): item is ReviewItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as ReviewItem).id === 'string' &&
        typeof (item as ReviewItem).author === 'string' &&
        ((item as ReviewItem).branch === 'dine' || (item as ReviewItem).branch === 'takeaway') &&
        typeof (item as ReviewItem).drink === 'string' &&
        typeof (item as ReviewItem).rating === 'number' &&
        Array.isArray((item as ReviewItem).tags) &&
        typeof (item as ReviewItem).text === 'string' &&
        typeof (item as ReviewItem).date === 'string'
    );
    return valid.length > 0 ? valid : DEFAULT_REVIEWS;
  } catch {
    return DEFAULT_REVIEWS;
  }
}

export default function App() {
  const [page, setPage] = useState<PageView>('home');
  const [lang, setLang] = useState<Lang>(loadStoredLang);
  const [cart, setCart] = useState<CartItem[]>(loadStoredCart);
  const [reviews, setReviews] = useState<ReviewItem[]>(loadStoredReviews);
  const [activeDrink, setActiveDrink] = useState<DrinkItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  const t = UI_DICT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage access errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {
      // Ignore storage access errors
    }
  }, [reviews]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const totalAmount = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const handleNavigate = useCallback((target: PageView, sectionId?: string) => {
    setPage(target);
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleQuickAddDrink = useCallback(
    (drink: DrinkItem, volume: string, price: number) => {
      const key = `${drink.id}__${volume}`;
      setCart((prev) => {
        const idx = prev.findIndex((item) => item.key === key);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
          return next;
        }
        return [
          ...prev,
          {
            key,
            drinkId: drink.id,
            kz: drink.kz,
            ru: drink.ru,
            en: drink.en,
            volume,
            meta: volume,
            price,
            qty: 1,
          },
        ];
      });
    },
    []
  );

  const handleQuickAddAddon = useCallback(
    (addon: AddonItem) => {
      const key = `addon__${addon.id}`;
      const addonMeta = UI_DICT[lang].addon_meta;
      setCart((prev) => {
        const idx = prev.findIndex((item) => item.key === key);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
          return next;
        }
        return [
          ...prev,
          {
            key,
            kz: addon.kz,
            ru: addon.ru,
            en: addon.en,
            volume: '',
            meta: addonMeta,
            price: addon.price,
            qty: 1,
            isAddon: true,
          },
        ];
      });
    },
    [lang]
  );

  const handleAddCustomDrink = useCallback(
    (item: {
      drinkId: string;
      kz: string;
      ru: string;
      en: string;
      volume: string;
      meta: string;
      price: number;
      qty: number;
    }) => {
      const isPlain = item.meta === item.volume;
      const key = isPlain
        ? `${item.drinkId}__${item.volume}`
        : `${item.drinkId}__${item.volume}__${item.meta}`;
      setCart((prev) => {
        const idx = prev.findIndex((entry) => entry.key === key);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + item.qty };
          return next;
        }
        return [
          ...prev,
          {
            key,
            drinkId: item.drinkId,
            kz: item.kz,
            ru: item.ru,
            en: item.en,
            volume: item.volume,
            meta: item.meta,
            price: item.price,
            qty: item.qty,
          },
        ];
      });
    },
    []
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleAddReview = useCallback((review: Omit<ReviewItem, 'id'>) => {
    const newReview: ReviewItem = {
      ...review,
      id: `rev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    };
    setReviews((prev) => [newReview, ...prev]);
  }, []);

  const showFloatingBar = page === 'menu' && totalAmount > 0 && !cartOpen;

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0806] text-[#F7EFE4]">
      <Header
        page={page}
        lang={lang}
        cartCount={cartCount}
        onNavigate={handleNavigate}
        onLangChange={setLang}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className={`flex-1 ${showFloatingBar ? 'pb-20 md:pb-0' : ''}`}>
        {page === 'home' && (
          <LandingView
            lang={lang}
            onNavigateMenu={() => handleNavigate('menu')}
            onNavigateReviews={() => handleNavigate('reviews')}
            onOpenDrink={(drink) => setActiveDrink(drink)}
          />
        )}
        {page === 'menu' && (
          <MenuView
            lang={lang}
            cart={cart}
            onQuickAddDrink={handleQuickAddDrink}
            onQuickAddAddon={handleQuickAddAddon}
            onOpenDrink={(drink) => setActiveDrink(drink)}
          />
        )}
        {page === 'reviews' && (
          <ReviewsView
            lang={lang}
            reviews={reviews}
            onAddReview={handleAddReview}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onOrderClick={() => {
          if (cartCount > 0) {
            setCartOpen(true);
          } else {
            handleNavigate('menu');
          }
        }}
      />

      {showFloatingBar && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DFB471]/30 bg-[#140E0A]/95 px-4 py-2.5 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFB471]/40 bg-[#221811] text-[#DFB471]">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-[#C4B3A0]">
                {t.bar_prefix}{' '}
                <strong className="font-bold text-[#F7EFE4] tabular-nums">
                  {formatPrice(totalAmount)}
                </strong>
              </span>
              <span className="hidden text-xs text-[#C4B3A0]/80 tabular-nums sm:inline">
                · {cartCount}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-br from-[#F0CA86] to-[#C89448] px-5 text-sm font-bold text-[#140E0A] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{t.bar_view}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <ProductDetailModal
        drink={activeDrink}
        lang={lang}
        onClose={() => setActiveDrink(null)}
        onSelectDrink={(drink) => setActiveDrink(drink)}
        onAddToCart={handleAddCustomDrink}
        onOpenCart={() => {
          setActiveDrink(null);
          setCartOpen(true);
        }}
      />

      <CartDrawer
        open={cartOpen}
        lang={lang}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onNavigateMenu={() => {
          setCartOpen(false);
          handleNavigate('menu');
        }}
      />
    </div>
  );
}
